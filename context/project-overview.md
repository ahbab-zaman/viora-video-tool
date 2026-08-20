<!-- project-overview.md -->
# Project Overview

## About the Project

Viora is an AI video creation platform that turns a single portrait photo and a short prompt or script into a presenter-style talking video — no camera, no recording, no editing skills required. The user uploads a photo, describes or writes what they want to say, and the AI writes/refines the script, breaks it into scenes with tone/gesture direction, generates natural voice audio, animates the photo into a talking presenter, and renders a final downloadable/shareable video.

---

## The Problem It Solves

Recording a presenter video (product demo, ad, course intro, LinkedIn update) normally requires a camera, decent lighting, comfort on camera, and video editing skill. Most founders, marketers, educators, and salespeople don't have the time or the on-camera confidence to do this repeatedly.

Viora removes the recording step entirely. One photo becomes a reusable AI presenter. The user focuses on the message; the platform handles script writing, voice, animation, and rendering.

---

## Pages

/ → Landing / marketing homepage
/login → Google OAuth login
/dashboard → Workspace home (welcome, create prompt, recent projects/videos, usage)
/projects → All projects list
/projects/[id] → Project detail (scripts, scenes, videos inside that project)
/create → Create Video Workspace (AI assistant + canvas + script/scene editor + settings)
/create/[jobId]/generate→ Generation screen (pipeline progress)
/videos → Video Library
/videos/[id] → Video details (watch/download/delete/duplicate)
/templates → Prompt/style templates
/settings → Account & preference settings
/help → Help / docs


---

## Navigation

Sidebar layout (not a top navbar, unlike a typical SaaS admin panel):

✦ Viora

Home
✦ Create Video
Projects
Videos
Templates
─────────────
Settings
Help
[User Avatar] — user name


Landing page (logged-out) uses a separate top navbar: Product, How it works, Examples, Pricing, Login, `Start Creating`.

---

## Core User Flow

1. Sign up / login (Google OAuth).
2. Create a new project.
3. Upload a presenter photo.
4. Enter a prompt, e.g. *"Create a 30-second energetic promotional video for my SaaS product."*
5. AI (Groq Compound) analyzes the request and generates a script.
6. User edits/approves the script via chat ("make it shorter", "make it more professional", etc.).
7. AI divides the script into scenes, each with tone, emotion, and gesture instructions.
8. User selects voice/style and duration.
9. User clicks Generate Video → creates an async `GenerationJob`.
10. User sees real-time pipeline progress (SSE/WebSocket): script → voice → presenter → render → upload.
11. Final video lands in the Video Library — watch, download, share, duplicate/remake.

---

## Data Architecture

### Core Models

- `User` — auth identity, owns everything below
- `Project` — groups conversations, scripts, jobs, and videos
- `Conversation` / `Message` — the AI chat layer tied to a project
- `Script` — full generated/edited script text, versioned per project
- `Scene` — one row per scene: text, duration, emotion, speaking style, gesture, pose — belongs to a `Script`
- `GenerationJob` — one async pipeline run; tracks status (`queued → processing_script → generating_voice → generating_avatar → rendering → uploading → completed/failed`), supports retries
- `Video` — final rendered output (Cloudinary URL, duration, thumbnail, status)
- `Voice` — available TTS voice/style options
- `Usage` — per-user usage counters (videos generated, generation duration, script length, video duration, failed generations, storage used, AI requests)
- `GenerationLog` — structured log entries per job step, used for debugging and for driving the Usage table — **not** shown raw to the user

### Ownership Rule

Every query on `Project`, `Script`, `Scene`, `GenerationJob`, and `Video` must be scoped to the authenticated `user_id`. No cross-user reads, ever.

### What Never Gets Modified by an Agent

- `User` profile fields — only changed by the user directly.
- Uploaded presenter photo — stored as-is once uploaded (re-upload replaces it, agents don't touch it).

---

## Features In Scope (v1)

- Google OAuth login
- Presenter photo upload with validation (type, size, dimensions) + Sharp resizing, stored on Cloudinary, only the URL persisted in Postgres
- AI chat (Groq Compound) that understands project context and can rewrite the script conversationally, not just answer questions
- Script generation from a prompt
- Scene breakdown with emotion / speaking style / gesture / pose per scene
- Voice generation via Piper (local/free TTS)
- Talking-avatar generation via SadTalker (photo + audio → talking-head video)
- FFmpeg final render
- Async generation pipeline via Redis + BullMQ with real-time progress (SSE or WebSocket)
- Video Library — search, filter, sort, watch, download, delete, duplicate/remake
- Projects — grouping of conversations/scripts/jobs/videos
- Dashboard — welcome, create prompt, recent projects, recent videos, generation status, usage
- Usage tracking stored directly in Postgres (`Usage`, `GenerationLog`) — no third-party analytics SaaS
- Retry support for failed generation jobs
- Human-readable error states (e.g. *"Video generation failed. Your project is safe. You can retry the job."*)

---

## Features Out of Scope (v1)

- Full-body gesture / advanced posture generation (talking-head/portrait only for v1 — noted as a future feature)
- Multiple simultaneous voices/styles beyond what the free TTS setup supports at launch
- Team / multi-user / shared projects
- Payment or subscription system
- Mobile app
- Browser extension
- Non-Google auth providers (email/password, GitHub, etc.)
- Third-party analytics platform (PostHog or similar)

---

## Target Users

- Startup founders
- Small business owners
- Content creators
- Teachers / educators
- Marketers
- Salespeople
- Developers creating product demos
- Anyone who needs a presenter-style video without recording themselves

---

## Success Criteria

- A user can go from sign-up → uploaded photo → generated video in one uninterrupted session.
- The AI chat can meaningfully rewrite scripts based on natural instructions ("shorter", "more energetic", "for LinkedIn") without the user re-typing the whole script.
- Scene breakdowns produce coherent, timed instructions that map cleanly to the TTS + avatar pipeline.
- The generation pipeline never blocks on a single HTTP request — users can navigate away and come back to see progress.
- Failures at any pipeline step (image, script, voice, avatar, render, upload) surface a clear, human-readable message and never lose the user's project.
- The AI/video-generation layer (Groq / Piper / SadTalker) stays swappable — no component hard-codes assumptions that block replacing it later.
- UI is visually consistent across all pages using the dark/violet design system.
