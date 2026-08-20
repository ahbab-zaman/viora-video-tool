
Everything related to one feature belongs together. Never scatter one feature's components across unrelated folders, and never create a "misc" or catch-all "helpers" folder.

---

# Component Rules

Components must be reusable, composable, accessible, responsive, and small.

- Never fetch data inside a presentational component — fetch in Server Components or via TanStack Query in a container.
- Never put pipeline/business logic (job status transitions, script parsing) inside a UI component — that belongs in a Server Action, API route, or worker service.
- Container components coordinate state and data; presentation components render.

---

# State Management Priority

When a piece of state is needed, reach for the first option that fits — don't default to Redux:

1. Local component state (`useState`)
2. React Context (for state shared within one feature subtree, e.g. the Create Video workspace)
3. A Redux Toolkit slice (only for truly cross-cutting state — see the six slices in `architecture.md`)
4. Server state via TanStack Query (anything that originates from the database or an API)

Never put server-fetched data into a Redux slice — that's what `generationSlice` tracking *pipeline status* is for, not a cache of DB records.

---

# Validation Layering

Validation happens in three places for every mutation — never only one:

1. **Client** — Zod schema in the form (React Hook Form + Zod resolver)
2. **API route / Server Action** — re-validate the same Zod schema server-side, never trust the client payload
3. **Worker callback routes** — validate the payload shape (status enum, job ownership) before writing to Postgres, per `code-structure.md` → Worker ↔ Database

---

# Logging

Every significant action gets a structured log line, not a bare `console.log`:

- Project created
- Script generated / edited
- Scene breakdown generated
- Generation job created / each status transition / completed / failed
- Voice generated (Piper)
- Avatar video generated (Replicate)
- Video uploaded to Cloudinary
- Worker → web callback sent / failed / retried

Log format: timestamp, user ID, action, duration (where relevant), status, and the context prefix defined in `code-structure.md` (e.g. `[generation/start]`, `[job:generate_voice]`).

---

# Reliability

- **Retry transient failures** — network blips, Redis unavailability, worker callback failures. Never retry validation errors, auth failures, or permission failures.
- **Idempotency** — the worker callback routes (`/api/internal/jobs/[jobId]/status`, `/complete`, `/fail`) must be safe to call more than once with the same payload, since the worker retries on network failure. A duplicate "mark this job `generating_avatar`" call must not corrupt state.
- **Queue jobs** — BullMQ jobs must retry with backoff, log every failed attempt, and move permanently-failed jobs to a dead-letter state rather than disappearing silently.
- **Graceful degradation** — if Groq, Piper, or Replicate is temporarily unavailable, the rest of the app (browsing projects, watching existing videos, editing scripts) must keep working. Only the specific pipeline step in progress should fail, with a retryable `GenerationJob` state — not the whole app.

---

# Observability

- **Health checks:** `/api/health`, and checks for database, Redis, and queue connectivity. Health endpoints require no authentication.
- **Metrics to track:** per-step generation duration (script, voice, avatar, render, upload), queue depth, worker callback latency/failure rate, Cloudinary upload duration, failed-generation rate — feeding into the `Usage`/`GenerationLog` tables described in `project-overview.md`.
- **Error tracking:** every server-side error includes a request context (route/job step, user ID if authenticated, timestamp) in the log — never in the response sent to the browser.

---

# UX Standards

- Every async action shows a loading state — never a blank screen. See `ui-rules.md` → Loading States and Generation Pipeline UI for the specific treatment.
- Every empty page/section has a helpful message, an icon, and a primary action where one makes sense (e.g. empty Video Library → "Create your first video").
- Every error state explains what happened, what the user can do next, and offers a retry — never a raw error string (`architecture.md` → Error Handling has the canonical message pattern).
- Every successful action gives feedback — toast, inline confirmation, or a state transition on the button itself (`Save → Saved`, `Generate → Generating`).
- Use optimistic UI where it's safe to roll back (e.g. renaming a project) — never for the generation pipeline itself, where real backend state must drive the UI.
- Motion must communicate a state change or guide attention — never purely decorative. See `ui-rules.md` → Animation.

---

# Security Standards

Enforced on top of what's already specified in `architecture.md` → Security and `code-structure.md`:

- Validate, sanitize, and escape everything — never trust headers, cookies, body, query params, or uploaded files.
- Auth sessions are handled entirely by Auth.js — never hand-roll JWT/session logic.
- Internal worker-facing routes are never reachable without the shared `WORKER_CALLBACK_SECRET` header, and are never called from the browser.
- Rate-limit: login, AI chat/script generation, generation-job creation, and any public-facing route.
- Cloudinary uploads use signed URLs; never accept an unsigned direct upload from the browser for user-generated content.

---

# Accessibility (WCAG)

Every feature must be usable without a mouse. Required for every shipped screen:

- Full keyboard navigation, logical tab order, visible focus states
- Proper `<label>` on every form input, with description/error text where relevant
- Semantic HTML and ARIA only where semantic HTML isn't enough
- Screen-reader support for dynamic content — especially the generation pipeline's step-by-step status, which must be announced, not just visually updated
- Reduced-motion support — respect `prefers-reduced-motion` for all Motion for React animations
- Never rely on color alone (e.g. job status must have text/icon, not just a colored dot)
- Icons that act as buttons require an accessible label

---

# Performance Standards

- Prefer Server Components; add `"use client"` only at the smallest component that actually needs interactivity (per `code-structure.md`).
- Fetch independent resources in parallel (`Promise.all`), never sequentially, when loading dashboard/project data.
- Use `dynamic()` imports for heavy, non-critical-path UI: the Scene Editor's richer controls, chart libraries, anything not needed on first paint.
- Use `next/image` for all images, including presenter-photo previews and video thumbnails; never ship an unoptimized upload straight to the DOM.
- Video Library and any long list must paginate — never render an unbounded list of video cards.
- Debounce script-editing autosave and any AI-chat-triggered rewrite requests to avoid firing on every keystroke.
- Disable submit/generate buttons while their request is in flight — never allow duplicate `GenerationJob` creation from a double click.

---

# Documentation Rules

Documentation is part of the feature, not an afterthought. Whenever code changes, update the relevant context file in the same pass:

- `progress-tracker.md` — after every completed feature
- `ui-registry.md` — after every new component
- `architecture.md` — after any change to the pipeline, callback contract, or system boundaries
- `library-docs.md` — before installing anything new

Never let documentation drift from the implementation.

---

# AI Agent Workflow

Every implementation follows this sequence:

Read documentation → Understand architecture → Review existing implementation → Plan changes → Implement → Test → Review → Refactor → Update documentation → Update progress tracker → Mark feature complete

Never skip the documentation or progress-tracker update.

---

# Code Review Checklist

Before considering work complete, verify:

- Naming matches `code-structure.md`
- Types are complete, no `any`
- No duplicated logic between web and worker
- No dead code, no leftover TODOs
- Accessible and responsive
- Error, loading, and empty states all exist
- Ownership/auth checks present
- Logging exists for significant actions
- Performance reviewed (no obvious waterfall fetches, no unpaginated lists)
- `ui-registry.md` / `library-docs.md` / `progress-tracker.md` updated as needed
- No ESLint or TypeScript errors
- No `console.log` left in committed code

---

# Context File Maintenance

The following files must remain synchronized:

- `AGENTS.md`
- `project-overview.md`
- `architecture.md`
- `build-plan.md`
- `progress-tracker.md`
- `code-structure.md`
- `library-docs.md`
- `ui-rules.md`
- `ui-tokens.md`
- `ui-registry.md`

If one changes in a way that affects another (e.g. a new pipeline step in `architecture.md` should show up in `build-plan.md`), review and update the others in the same pass — don't leave them inconsistent.

---

# Phase 1 Objective

Phase 1 is Foundation — see `build-plan.md`. It does not introduce any user-facing product feature. It establishes the monorepo, the database schema, auth, the design tokens, and the protected-route shell that every later phase depends on.

Phase 1 is complete when:

- The pnpm workspace (`apps/web`, `apps/worker`, `packages/shared-types`) builds and runs
- The Prisma schema for all core models exists and migrates cleanly
- Google OAuth login works end-to-end and protects the app shell
- `globals.css` defines the full token set from `ui-tokens.md`
- The sidebar shell renders and every route in `project-overview.md` → Pages is reachable (even as placeholders)

At the end of Phase 1, later phases should be able to build real features on top without touching the foundation again.

---
END OF AGENTS.md
