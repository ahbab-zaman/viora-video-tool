<!-- library-docs.md -->
# Library & Dependency Documentation

Living document. Every library used in the project must be listed here with its purpose and, where relevant, integration notes. Update this file before installing anything new — see `code-structure.md` → Dependencies.

---

## apps/web (Next.js / TypeScript)

| Library | Purpose |
| --- | --- |
| `next` | App framework (App Router, React 19) |
| `react`, `react-dom` | UI runtime |
| `typescript` | Language / type safety |
| `tailwindcss` (v4) | Styling — tokens defined in `ui-tokens.md` |
| `shadcn/ui` | UI primitives |
| `@reduxjs/toolkit`, `react-redux` | Client state (`authSlice`, `projectSlice`, `chatSlice`, `scriptSlice`, `generationSlice`, `uiSlice`) |
| `react-hook-form` | Forms |
| `zod` | Schema validation (shared between forms and server actions, and validating worker callback payloads on internal routes) |
| `@tanstack/react-query` | Server-state fetching/caching on the client |
| `next-auth` (Auth.js) | Google OAuth |
| `@prisma/client`, `prisma` | Database ORM — used exclusively by `apps/web`; `apps/worker` never imports this |
| `bullmq` | Enqueue jobs to Redis |
| `ioredis` | Redis client |
| `cloudinary` | Signed upload URLs / asset management from the web app |
| `motion` (Motion for React) | Page transitions, card animations, scroll reveals, micro-interactions |
| `lucide-react` | Icons |

**GSAP** — only added if a specific scroll-based storytelling section on the landing page genuinely needs a timeline Motion for React can't express. Confirm before installing.

---

## apps/worker (FastAPI / Python)

`apps/worker` has no database library at all — it never connects to Postgres. All persistence happens through callbacks to `apps/web` (see `architecture.md` → "Worker ↔ Database: Callback Pattern").

| Library | Purpose |
| --- | --- |
| `fastapi` | Internal service framework (health checks only) |
| `bullmq` (Python-compatible Redis consumer) | Consume jobs enqueued by the web app — **confirm exact Python BullMQ-compatible client before use**, since BullMQ is primarily a Node.js library; a Python-side consumer needs a package that speaks the same Redis protocol/format |
| `httpx` | Used by `callback_service.py` to report job status/results/failures back to `apps/web`'s internal API routes |
| `cloudinary` (Python SDK) | Upload final rendered video |
| `replicate` | Calls the Replicate-hosted avatar model (SadTalker) — send a photo + audio, receive back a generated video URL. No local model weights, no GPU on the worker machine. |
| `ffmpeg-python` or direct `subprocess` calls to the `ffmpeg` binary | Final video assembly — **confirm approach** |

### AI Vendor Integrations — confirm before use

- **Groq Compound** — confirm official SDK (`groq` Python package vs. raw HTTP calls) and whether "Compound" refers to a specific model/endpoint name on Groq's API.
- **Piper** — typically run as a local CLI/binary (`piper` executable) or via a Python wrapper, not a pip-installable TTS engine in the traditional sense. Confirm whether it's invoked via `subprocess` or a maintained Python binding.
- **Replicate (SadTalker)** — confirm the exact Replicate model identifier/version being called (Replicate model names/versions can change), and confirm expected input format (photo URL vs. base64, audio format) against Replicate's docs for that model before writing `replicate_service.py`.

---

## Shared

| Location | Purpose |
| --- | --- |
| `packages/shared-types` | TypeScript types shared between `apps/web` and any TS tooling; job payload shapes, `GenerationJob` status enum, worker callback payload shapes |

---

## Do Not Install

Do not add any package not listed above without updating this file first. If a task seems to need something new, stop and add it here with a one-line justification before running the install command.
