<!-- build-plan.md -->
# Build Plan

Phased build order for Viora. Each phase should be fully working and testable before moving to the next — see `code-structure.md` → Engineering Mindset ("one thing at a time").

---

## Phase 1 — Foundation

- Monorepo setup (`pnpm` workspaces, `apps/web`, `apps/worker`, `packages/shared-types`)
- Prisma schema for core models (`User`, `Project`, `Conversation`, `Message`, `Script`, `Scene`, `GenerationJob`, `Video`, `Voice`, `Usage`, `GenerationLog`)
- Google OAuth via Auth.js
- Base layout, design tokens (`ui-tokens.md`), Inter font
- Sidebar shell + protected route wrapper

## Phase 2 — Landing Page

- Navbar (Product, How it works, Examples, Pricing, Login, Start Creating)
- Hero (headline, interactive prompt demo, generated-video visual)
- Interactive Demo section (static preview of prompt → script → voice → presenter → video flow)
- How It Works (Upload photo → Write/generate script → AI creates video)
- AI Capabilities section
- Use Cases section
- Example Videos section
- Why This Product section
- Final CTA + Footer

## Phase 3 — Dashboard Shell

- Sidebar navigation (Home, Create Video, Projects, Videos, Templates, Settings, Help, avatar)
- Dashboard home: welcome message, "what do you want to create today" prompt box, recent projects, recent videos, generation status, usage summary

## Phase 4 — Projects

- Create/list/view projects
- Project detail page groups conversations, scripts, jobs, videos for that project

## Phase 5 — AI Chat & Script Generation

- Chat UI tied to a project (`Conversation`/`Message`)
- Groq Compound integration for prompt understanding + script generation
- Conversational script editing ("make it shorter", "more professional", "for LinkedIn", etc.)

## Phase 6 — Scene Generation

- Break approved script into `Scene` rows: text, duration, emotion, speaking style, gesture, pose
- Scene editor UI (tabs per scene, add scene)

## Phase 7 — Presenter Photo Upload

- Upload UI with validation (type, size, dimensions, portrait format)
- Sharp resize/optimize
- Cloudinary upload, URL-only persistence

## Phase 8 — Create Video Workspace

- Three-panel layout: AI Assistant (chat) / Video Canvas (presenter preview) / Settings (presenter, voice, style, duration)
- Script/Scene panel underneath with per-scene emotion/gesture/duration display
- Generate Video action → creates `GenerationJob`

## Phase 9 — Generation Pipeline (Worker Service)

- BullMQ queue wiring between `apps/web` and `apps/worker`
- Job handlers: `generate_script` (if not already done in chat), `generate_voice` (Piper), `generate_avatar` (SadTalker), `render_video` (FFmpeg), `upload_video` (Cloudinary)
- Status writes to `GenerationJob` at every step, `GenerationLog` entries on failure
- SSE/WebSocket progress channel to the frontend

## Phase 10 — Generation Screen (Frontend)

- Pipeline visual: Preparing script → Generating voice → Creating presenter → Rendering video → Finalizing
- "Continue Working" — user can leave and the job keeps running
- Human-readable failure state with retry action

## Phase 11 — Video Library

- Grid of videos: thumbnail, title, date, duration, status
- Search, filter, sort
- Watch, download, delete, duplicate/remake

## Phase 12 — Templates & Settings

- Prompt/style templates page
- Account settings page

## Phase 13 — Usage Tracking & Error Handling Polish

- `Usage` counters wired to every relevant action (videos generated, generation duration, script length, video duration, failed generations, storage used, AI requests)
- Consistent human-readable error surfaces across every failure mode listed in `architecture.md`

## Phase 14 — Premium UX & Animation Pass

- Motion for React page transitions, hero animation, scroll-based storytelling, hover/glow states on CTAs and video cards
- Skeleton loading states across dashboard, projects, video library
- Micro-interactions (Copy→Copied, Saving→Saved, Generate→Generating, Uploading→Uploaded)
