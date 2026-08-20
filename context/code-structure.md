<!-- code-structure.md -->
# Code Standards

Implementation rules and conventions for the entire Viora monorepo. The AI agent must follow these in every session without exception. These rules prevent pattern drift across sessions.

---

## Engineering Mindset

- **Think before implementing** — understand what is being built and why before writing a single line.
- **Read context files first** — never assume, always verify against `architecture.md` and `project-overview.md`.
- **Scope is sacred** — only build what the current feature requires. Never go beyond scope even if it seems helpful.
- **Every feature must be testable** — if it cannot be verified immediately after implementation, it is incomplete.
- **Clean over clever** — simple readable code a junior developer can understand beats a clever abstraction.
- **One thing at a time** — complete one feature fully before touching the next.
- **Failures are expected** — wrap every agent/worker operation in try/catch, log failures, never let one failure crash the pipeline.
- **Keep the AI/video layer replaceable** — no code outside `apps/worker/src/services/` should assume a specific AI vendor.

---

## Monorepo

- Package manager: **pnpm**, workspaces defined in `pnpm-workspace.yaml`.
- `apps/web` — Next.js app. `apps/worker` — FastAPI/Python AI service. `packages/shared-types` — types shared across both.
- Both apps use a `/src` root — no top-level source files outside `src/`.
- Never duplicate a type that exists in `packages/shared-types` — import it.
- `prisma/schema.prisma` lives at the repo root and is owned and accessed **only** by `apps/web` — `apps/worker` never imports Prisma or connects to Postgres directly (see "Worker ↔ Database" below).

---

## TypeScript (apps/web)

- Strict mode enabled in `tsconfig.json` — no exceptions.
- Never use `any` — use `unknown` and narrow the type.
- Never use type assertions (`as SomeType`) unless absolutely necessary and commented why.
- All function parameters and return types must be explicitly typed.
- Use `type` for object shapes and unions — use `interface` only for extendable component props.
- All async functions must have proper error handling — never let promises float unhandled.
- Use `const` by default — only use `let` when reassignment is necessary.

---

## Next.js 16 Conventions

- App Router only — no Pages Router.
- React 19 — use React 19 APIs throughout.
- All components are Server Components by default.
- Only add `"use client"` when the component requires:
  - `useState` / `useReducer`
  - `useEffect`
  - Browser APIs
  - Event listeners
  - Third-party client-only libraries (e.g. Redux Provider, Motion for React animations)
- Never add `"use client"` to layout files unless absolutely required.
- Data fetching happens in Server Components — never fetch in Client Components directly.
- Public route handlers live in `apps/web/src/app/api/` — never put business logic directly in route handlers.
- Internal (worker-facing) route handlers live in `apps/web/src/app/api/internal/` — see "Worker ↔ Database" below.
- Server Actions live in `apps/web/src/actions/` — never define Server Actions inline in components.
- Caching is uncached by default — all dynamic code runs at request time (generation status must never be cached).
- Always check Next.js docs before implementing a Next.js-specific feature — APIs may differ from training data.

---

## Worker ↔ Database: Callback Pattern

`apps/worker` never talks to Postgres and never imports Prisma or a Python ORM. All database writes happen in `apps/web`, via Prisma. The worker reports progress and results by calling internal API routes:

apps/web/src/app/api/internal/jobs/[jobId]/status/route.ts
apps/web/src/app/api/internal/jobs/[jobId]/complete/route.ts
apps/web/src/app/api/internal/jobs/[jobId]/fail/route.ts


Rules:

- Every internal route under `/api/internal/*` checks a shared secret header (`WORKER_CALLBACK_SECRET`) before doing anything — never trust a request there just because it hit the route.
- Internal routes are never called from the browser and are never linked from client code.
- The worker's `services/callback_service.py` is the **only** place in `apps/worker` allowed to call these routes — job handlers call `callback_service`, never `httpx`/`requests` directly against `apps/web`.
- The worker retries a callback a small, fixed number of times on network failure before marking the job `failed` locally in its own logs (it still can't write to Postgres — it just stops retrying and surfaces the failure through its own logging/monitoring).

---

## File and Folder Naming

- Folders: kebab-case — `create-video`, `generation-screen`.
- Component files: PascalCase — `ScriptEditor.tsx`, `SceneCard.tsx`.
- Utility files: camelCase — `cloudinary-client.ts`, `format-duration.ts`.
- Type files: camelCase — `index.ts`.
- API route files: always `route.ts`.
- Server Action files: camelCase — `projects.ts`, `generation.ts`.
- Redux slice files: camelCase — `generationSlice.ts`.
- One component per file — never export multiple components from one file.
- Index files only in `components/ui/` — never barrel export from other folders.

---

## Component Structure

```typescript
"use client"; // only if needed

// 1. External imports
import { useState } from "react";
import { motion } from "motion/react";

// 2. Internal imports
import { SceneCard } from "@/components/create/SceneCard";

// 3. Type definitions
type Props = {
  projectId: string;
  sceneCount: number;
};

// 4. Component
export function ComponentName({ projectId, sceneCount }: Props) {
  // state
  // derived values
  // handlers
  // return JSX
}
```

- Never use default exports for components — always named exports.
- Props type defined directly above the component — not in a separate types file unless shared.
- No inline styles — all styling via Tailwind classes using CSS variables from `ui-tokens.md`.

---

## API Route Handlers

**Public route (user-facing):**

```typescript
// app/api/generation/start/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    // validate body
    // enqueue job
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error("[generation/start]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
```

**Internal route (worker-facing callback):**

```typescript
// app/api/internal/jobs/[jobId]/status/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: { jobId: string } }) {
  try {
    const secret = req.headers.get("x-worker-secret");
    if (secret !== process.env.WORKER_CALLBACK_SECRET) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    // validate body (status must be a known GenerationJob status)
    await prisma.generationJob.update({
      where: { id: params.jobId },
      data: { status: body.status },
    });
    // push update over SSE/WebSocket to the client
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[internal/jobs/status]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
```

- Every route handler has a try/catch.
- Every route handler validates the request body before processing.
- Every public route handler that touches user data checks auth and ownership first.
- Every internal route handler checks `WORKER_CALLBACK_SECRET` first, before anything else.
- Errors are logged with the route path as prefix: `[generation/start]`, `[internal/jobs/status]`.
- Always return `{ success: boolean, data?: T, error?: string }`.
- Never return raw data without the success wrapper.

---

## Server Actions

```typescript
// actions/projects.ts

"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function createProject(name: string) {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: "Unauthorized" };
    const project = await prisma.project.create({ data: { name, userId: user.id } });
    revalidatePath("/projects");
    return { success: true, data: project };
  } catch (error) {
    console.error("[actions/projects]", error);
    return { success: false, error: "Failed to create project" };
  }
}
```

- Every Server Action has a try/catch.
- Every Server Action returns `{ success: boolean, data?: T, error?: string }`.
- Always call `revalidatePath` after mutations that affect page data.
- Never throw from Server Actions — always return the error.
- Every Server Action re-checks auth and ownership — never trust the client.

---

## Worker Service (apps/worker, FastAPI/Python)

- Every job handler function returns a structured result — `{ "success": bool, "data": ..., "error": str | None }`, mirroring the TypeScript convention.
- Every job handler wraps its work in try/except — one failed job step must never crash the worker process.
- Every failure is reported to `apps/web` via `callback_service` (which writes the `GenerationLog` row on the web side) before the job handler returns.
- Job handlers never talk to the frontend directly and never talk to Postgres directly — they call `callback_service` to report status/results, and `apps/web` owns the actual database write.
- Each external call (Groq, Piper, Replicate, FFmpeg, Cloudinary, and the callback to `apps/web`) lives in its own file under `src/services/` — job handlers call these services, never the vendor SDK/CLI or `apps/web` directly.
- Folder convention:

src/
api/ # internal FastAPI routes (health checks only — worker never receives DB writes)
jobs/ # one file per pipeline step: generate_script.py, generate_voice.py, generate_avatar.py, render_video.py, upload_video.py
services/ # groq_service.py, piper_service.py, replicate_service.py, ffmpeg_service.py, cloudinary_service.py, callback_service.py
core/ # config.py, logging.py

- Type hints required on all function signatures.

---

## Job Queue (Redis + BullMQ)

- Job names are explicit and versioned where useful, e.g. `generate-video-v1`.
- Job payloads are typed via `packages/shared-types` — the web app and worker must agree on the exact shape.
- Every state transition (`queued → processing_script → …`) is reported by the worker to `apps/web` via the callback routes, and written to `GenerationJob.status` in Postgres by `apps/web` — Redis is only the queue, Postgres (via `apps/web`) is the source of truth for status.
- Retries: configure BullMQ retry/backoff, but always confirm the job left the system in a consistent state before retrying (no partial Cloudinary uploads left dangling).

---

## Database (Prisma)

- Only `apps/web` touches Prisma or Postgres — `apps/worker` never does.
- Always scope queries to the authenticated `user_id` — never query `Project`, `Script`, `Scene`, `GenerationJob`, or `Video` without a user filter.
- Migrations are the only way schema changes reach the database — never hand-edit the database.
- `GenerationLog` is append-only — never update or delete rows in it.

---

## Error Handling

- Never use empty catch blocks — always log or handle.
- Console/log errors always include a context prefix: `[component/function name]` (web) or `[job:step_name]` (worker).
- User-facing errors must be human-readable — never expose raw error messages or stack traces.
- API route and Server Action errors return a generic message — never expose internals.
- Worker job failures are always reported to `apps/web` (via `callback_service`) before the job is marked `failed`.

---

## Environment Variables

All environment variables defined in `.env.local` (web) and `.env` (worker) for development. Never hardcode any key, URL, or secret anywhere in the codebase.

| Variable                      | Used In                                     |
| ------------------------------ | --------------------------------------------- |
| `DATABASE_URL`                 | `prisma/schema.prisma`, `apps/web` only       |
| `REDIS_URL`                    | apps/web (enqueue), apps/worker (consume)     |
| `NEXTAUTH_SECRET`              | apps/web auth config                          |
| `GOOGLE_CLIENT_ID`             | apps/web auth config                          |
| `GOOGLE_CLIENT_SECRET`         | apps/web auth config                          |
| `CLOUDINARY_CLOUD_NAME`        | both apps                                     |
| `CLOUDINARY_API_KEY`           | both apps                                     |
| `CLOUDINARY_API_SECRET`        | apps/worker (server-side only, never web client) |
| `GROQ_API_KEY`                 | apps/worker (script/scene generation)         |
| `REPLICATE_API_TOKEN`          | apps/worker (avatar video generation via Replicate) |
| `WORKER_CALLBACK_SECRET`       | both apps — worker sends it, web verifies it on every `/api/internal/*` route |
| `WEB_INTERNAL_URL`             | apps/worker — base URL of `apps/web`, used by `callback_service` to reach the internal routes |

`NEXT_PUBLIC_` prefix means the variable is exposed to the browser — never prefix a secret with it. Add any new variable to this table before using it.

---

## Import Aliases

Always use the `@/` alias in `apps/web` — never use relative imports that go up more than one level.

```typescript
// Correct
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

// Never
import { Button } from "../../../components/ui/button";
```

---

## Comments

- No comments explaining what the code does — code must be self-explanatory.
- Comments only for why — explaining a non-obvious decision.
- Worker service functions may have a brief comment explaining a Groq/Piper/Replicate/FFmpeg integration quirk.
- Never leave TODO comments in committed code.

---

## Dependencies

Never install a new package without a clear reason. Before installing anything check:

1. Does shadcn/ui already have this component?
2. Does Next.js already provide this functionality?
3. Is there a simpler native solution?

The full approved list lives in `library-docs.md` — do not install anything not listed there without updating it first.
