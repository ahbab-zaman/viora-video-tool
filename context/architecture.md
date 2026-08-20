<!-- architecture.md -->
# Architecture

## High-Level System Diagram
             USER
               │
               ▼
          Next.js App (apps/web)
               │
         Redux Toolkit (client state)
               │
               ▼
        Next.js API Routes / Server Actions
         /            \
        /              \
 PostgreSQL           Redis
   (Prisma)           (BullMQ)
        ▲                 │
        │                 ▼
        │          AI Worker Service
        │           (apps/worker,
        │            FastAPI/Python)
        │                 │
        │  status/progress│
        │  callbacks      │
        └─────────────────┤
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
         Groq            Piper         Replicate
      (script/scenes)     (TTS)      (SadTalker-hosted,
                                       avatar video)
           │               │               │
           └───────────────┼───────────────┘
                           ▼
                        FFmpeg
                           │
                           ▼
                      Cloudinary
                           │
                           ▼
                     Final Video
                           │
                           ▼
                         User

---

## Repo Structure (pnpm workspaces monorepo)

viora/
├── apps/
│ ├── web/ # Next.js 16 app (frontend + API routes/server actions)
│ │ ├── src/
│ │ │ ├── app/ # App Router
│ │ │ ├── components/
│ │ │ ├── actions/
│ │ │ ├── lib/
│ │ │ ├── store/ # Redux Toolkit slices
│ │ │ └── types/
│ │ └── package.json
│ └── worker/ # FastAPI/Python AI + video processing service
│ ├── src/
│ │ ├── api/ # FastAPI routers (internal, not public-facing)
│ │ ├── jobs/ # BullMQ job handlers (one per pipeline step)
│ │ ├── services/ # groq_service, piper_service, replicate_service, ffmpeg_service, cloudinary_service, callback_service
│ │ └── core/ # config, logging
│ └── pyproject.toml
├── packages/
│ └── shared-types/ # Types shared between web and worker (job payloads, statuses, enums)
├── prisma/
│ └── schema.prisma # Single source of truth for DB models — owned and accessed only by apps/web
├── pnpm-workspace.yaml
└── package.json


Both `apps/web` and `apps/worker` use a `/src` folder.

---

## Backend Architecture

- **Next.js + TypeScript** — main application: auth, UI, project/script/scene CRUD, enqueueing generation jobs, real-time progress delivery to the client, and the **only** thing that ever writes to Postgres.
- **FastAPI/Python** — AI/video processing service: consumes jobs from the queue, calls Groq/Piper/Replicate/FFmpeg, uploads results to Cloudinary, and reports progress/status back to `apps/web` — it never touches the database directly.
- **PostgreSQL + Prisma** — application data. Owned exclusively by `apps/web`.
- **Redis + BullMQ** — job queue between the Next.js app and the worker service.
- **Cloudinary** — image/video storage.
- **FFmpeg** — final video assembly/processing, runs inside the worker service.
- **Replicate** — hosts the avatar-generation model (SadTalker) as an API; the worker calls it instead of running the model locally.

The AI/video-generation layer must stay replaceable — nothing outside `apps/worker/src/services/` should assume a specific vendor (Groq, Piper, or the Replicate-hosted avatar model). Swapping a service implementation should never require changes to the job queue contract, the callback contract, or the Next.js app.

---

## Worker ↔ Database: Callback Pattern

`apps/worker` never connects to Postgres and never uses Prisma or any Python ORM. Prisma in `apps/web` remains the single source of truth for all data.

Instead, the worker reports progress and results by calling a small set of internal API routes on `apps/web`:

apps/web/src/app/api/internal/jobs/[jobId]/status/route.ts
apps/web/src/app/api/internal/jobs/[jobId]/complete/route.ts
apps/web/src/app/api/internal/jobs/[jobId]/fail/route.ts


Flow for a single pipeline step:

1. Worker picks up a job from BullMQ.
2. Worker does the actual work (call Groq, call Piper, call Replicate, run FFmpeg, upload to Cloudinary).
3. Worker calls the relevant internal `apps/web` route (e.g. `POST /api/internal/jobs/:jobId/status` with `{ status: "generating_avatar" }`).
4. `apps/web` writes the change to Postgres via Prisma, and pushes the update to the client over SSE/WebSocket.

These internal routes are **not** part of the public API surface — they must be protected by a shared secret (see Environment Variables below), not by the normal Auth.js session, since the caller is a server-to-server request from `apps/worker`, not a logged-in browser.

`GenerationLog` writes follow the same pattern — the worker sends the log entry to `apps/web`, `apps/web` writes it.

---

## AI Layer

- **Groq Compound** — prompt understanding, script generation, script rewriting (via chat), scene planning. Produces structured scene instructions (text, duration, emotion, speaking style, gesture, pose) — never generates video itself.
- **Piper** — free/local text-to-speech, run inside the worker. Converts final script (per scene or full script) into audio.
- **Replicate (hosting SadTalker)** — photo + generated audio → talking-avatar video, via a hosted API call rather than a locally-run model. No GPU or model weights on the worker machine. Portrait/talking-head only for v1.
- **FFmpeg** — combines/processes audio + avatar video segments into the final rendered video, run inside the worker.

---

## Generation Job System

- User action never blocks on a single HTTP request while a video generates.
- A `GenerationJob` row is created by `apps/web`, then queued via Redis/BullMQ.
- The worker service processes the job through defined states, reporting each transition back to `apps/web` via the callback routes:
  `queued → processing_script → generating_voice → generating_avatar → rendering → uploading → completed` (or `failed`).
- Failed jobs support retries without losing project data.
- Every step's outcome is sent to `apps/web`, which writes a `GenerationLog` entry (used for debugging/usage stats, never shown raw to the user).

## Real-Time Progress

- Frontend shows: *Preparing script… → Generating voice… → Creating presenter… → Rendering video… → Uploading video… → Video ready.*
- Delivered via SSE or WebSocket, driven by the status updates `apps/web` receives from the worker's callbacks — no polling/refresh loop.
- The Generation Screen must allow the user to navigate away ("Continue Working") while the job keeps running in the background.

---

## Image Handling

- User uploads presenter photo → validated (file type, size, dimensions, portrait format) → resized/optimized with Sharp if needed → uploaded to Cloudinary.
- Only the Cloudinary URL/reference is stored in Postgres — never the raw file.

---

## Security

- Google OAuth via Auth.js — every route under `/dashboard`, `/create`, `/projects`, `/videos`, `/settings` is protected.
- Internal `apps/web` routes under `/api/internal/*` are protected by a shared worker secret (`WORKER_CALLBACK_SECRET`), never by end-user session auth.
- All uploads validated before processing.
- Script length limits enforced server-side.
- Expensive operations (script generation, generation jobs) are rate-limited per user.
- Ownership of every `Project`/`Script`/`GenerationJob`/`Video` verified against the authenticated user on every request.
- No private API keys (Groq, Cloudinary, Replicate, etc.) ever exposed to the frontend — all calls to those services happen server-side (Next.js server actions/API routes or the worker service).
- Cloudinary uploads use signed URLs where appropriate.

---

## Error Handling

Real-world failures the system must handle gracefully, without ever surfacing a raw server error:

- Invalid image
- AI generation API/model failure or timeout
- Audio generation failure
- Avatar/video generation failure (including Replicate API errors/timeouts)
- Cloudinary upload failure
- Worker crash
- Redis failure
- Worker → web callback failure (network issue reaching `apps/web`) — worker retries the callback before giving up
- User closes browser mid-generation (job keeps running; user can return and see status)

User-facing message pattern:

> "Video generation failed. Your project is safe. You can retry the job."

Never a raw stack trace or internal error string.

---

## State Management (Frontend)

Redux Toolkit slices:

- `authSlice`
- `projectSlice`
- `chatSlice`
- `scriptSlice`
- `generationSlice` — tracks the video-generation lifecycle (most important slice; drives the Generation Screen)
- `uiSlice`
