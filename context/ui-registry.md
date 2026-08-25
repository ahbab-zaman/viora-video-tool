<!-- ui-registry.md -->
# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here.
2. If yes — match its exact classes.
3. If no — build it following `ui-rules.md` and `ui-tokens.md`, then add it here.

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### ThemeProvider
- **File:** `apps/web/src/components/ui/ThemeProvider.tsx`
- **Purpose:** Wraps the application with theme management capabilities
- **Classes:** Uses `next-themes` provider with default styling
- **Usage:** Wrap root layout or specific sections that need theme support

### MotionProvider
- **File:** `apps/web/src/components/ui/MotionProvider.tsx`
- **Purpose:** LazyMotion wrapper for tree-shaking Motion for React bundles
- **Classes:** N/A (provider component)
- **Usage:** Wraps app in root layout via Providers component

### Providers
- **File:** `apps/web/src/components/ui/Providers.tsx`
- **Purpose:** Client component combining all providers (MotionProvider) for root layout
- **Classes:** N/A (provider wrapper)
- **Usage:** Used in root layout to wrap `{children}`

### PageTransition
- **File:** `apps/web/src/components/ui/PageTransition.tsx`
- **Purpose:** Wrapper for page-level fade + slide-up transitions (200-350ms)
- **Classes:** Uses `motion.div` with opacity + y transform
- **Usage:** Wrap page content for route transition animations

### ScrollReveal
- **File:** `apps/web/src/components/ui/ScrollReveal.tsx`
- **Purpose:** Reusable scroll-triggered reveal animation wrapper
- **Classes:** Uses `motion.div` with whileInView fade + slide-up
- **Usage:** Wrap any section or card for scroll-based entrance animation

### Skeleton
- **File:** `apps/web/src/components/ui/Skeleton.tsx`
- **Purpose:** Reusable skeleton loading placeholder with pulse animation
- **Classes:** `animate-pulse rounded-lg bg-surface-secondary`
- **Usage:** Loading states for dashboard, projects, video library, and project detail pages

### RootLayout
- **File:** `apps/web/src/app/layout.tsx`
- **Purpose:** Base layout with Inter font and global styles
- **Classes:** Uses Inter font family with Tailwind CSS variables
- **Usage:** Root layout for the entire application

### GlobalStyles
- **File:** `apps/web/src/app/globals.css`
- **Purpose:** Global CSS with design tokens and Tailwind directives
- **Classes:** Defines CSS variables for colors and typography
- **Usage:** Imported in root layout for global styling

### Sidebar
- **File:** `apps/web/src/components/layout/Sidebar.tsx`
- **Purpose:** Fixed sidebar navigation for app shell
- **Classes:** `bg-surface`, `border-r border-border`, `w-64`
- **Usage:** Used in AppShell for authenticated routes

### AppShell
- **File:** `apps/web/src/components/layout/AppShell.tsx`
- **Purpose:** App layout with sidebar and main content area
- **Classes:** `ml-64`, `p-8`
- **Usage:** Wraps all authenticated page content

### Navbar
- **File:** `apps/web/src/components/layout/Navbar.tsx`
- **Purpose:** Top navigation bar for landing page with glassmorphism treatment
- **Classes:** `bg-background/80`, `backdrop-blur-md`, `border-b border-border`
- **Usage:** Used in landing page for navigation links, login, and CTA
- **Links:** Product, How it works, Examples, Pricing, Login, Start Creating
- **Responsive:** Mobile hamburger menu with `AnimatePresence` slide animation

### Hero
- **File:** `apps/web/src/components/landing/Hero.tsx`
- **Purpose:** Landing page hero section with headline, interactive prompt demo, and video preview placeholder
- **Classes:** Headline: `text-4xl font-bold text-text-primary sm:text-5xl lg:text-6xl`; Prompt input: `bg-surface/80 backdrop-blur-md border-border` (glassmorphism); CTA: `bg-accent text-accent-foreground`; Video placeholder: `bg-surface border-border rounded-2xl aspect-video`
- **Usage:** Main hero section on landing page
- **Interactive:** Prompt input with `useState` for typing, links to login with callback
- **Animation:** Staggered entrance (headline → subtitle → prompt → video preview) with `motion/react`

### InteractiveDemo
- **File:** `apps/web/src/components/landing/InteractiveDemo.tsx`
- **Purpose:** Static preview of the 5-step pipeline flow (Prompt → Script → Voice → Presenter → Video)
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Step card: `border border-border bg-surface rounded-xl h-12 w-12`; Heading: `text-2xl font-semibold text-text-primary`
- **Usage:** Below Hero on landing page, shows the pipeline flow visually
- **Animation:** Staggered scroll-reveal for each step with `motion/react`

### HowItWorks
- **File:** `apps/web/src/components/landing/HowItWorks.tsx`
- **Purpose:** 3-step process explanation (Upload photo → Write/generate script → AI creates video)
- **Classes:** Section: `px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Step number: `bg-accent/10 text-accent rounded-full h-10 w-10`
- **Usage:** Below InteractiveDemo on landing page
- **Animation:** Staggered scroll-reveal for each step card with `motion/react`

### AICapabilities
- **File:** `apps/web/src/components/landing/AICapabilities.tsx`
- **Purpose:** 6-card grid showcasing AI features (script generation, voice, animation, editing, rendering, speed)
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Icon: `text-accent text-lg`
- **Usage:** Below HowItWorks on landing page
- **Animation:** Staggered scroll-reveal for each card with `motion/react`

### UseCases
- **File:** `apps/web/src/components/landing/UseCases.tsx`
- **Purpose:** 6-card grid highlighting target user scenarios (founders, marketers, educators, salespeople, creators, developers)
- **Classes:** Section: `px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Icon: `text-2xl`
- **Usage:** Below AICapabilities on landing page
- **Animation:** Staggered scroll-reveal for each card with `motion/react`

### ExampleVideos
- **File:** `apps/web/src/components/landing/ExampleVideos.tsx`
- **Purpose:** 6-card grid of example video placeholders with play button, title, category, and duration
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Card: `rounded-2xl border border-border bg-surface`; Hover: `hover:border-accent/30 hover:scale-[1.02]` (violet glow + subtle scale)
- **Usage:** Below UseCases on landing page
- **Animation:** Staggered scroll-reveal + hover scale with `motion/react`

### WhyThisProduct
- **File:** `apps/web/src/components/landing/WhyThisProduct.tsx`
- **Purpose:** 6-card grid highlighting key differentiators (no camera, AI script, fast, professional, reusable, cost-effective)
- **Classes:** Section: `px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Icon: `text-2xl`
- **Usage:** Below ExampleVideos on landing page
- **Animation:** Staggered scroll-reveal for each card with `motion/react`

### FinalCTA
- **File:** `apps/web/src/components/landing/FinalCTA.tsx`
- **Purpose:** Final call-to-action section with heading, description, and two CTA buttons
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Primary CTA: `bg-accent text-accent-foreground rounded-md px-6 py-3`; Secondary CTA: `border border-border text-text-primary rounded-md px-6 py-3`
- **Usage:** Below WhyThisProduct on landing page
- **Animation:** Staggered entrance for heading, description, and buttons with `motion/react`

### Footer
- **File:** `apps/web/src/components/landing/Footer.tsx`
- **Purpose:** Landing page footer with branding, product/resources/legal links, and copyright
- **Classes:** Section: `border-t border-border bg-background px-6 py-12`; Links: `text-text-secondary hover:text-text-primary`
- **Usage:** Bottom of landing page

### DashboardPage
- **File:** `apps/web/src/app/dashboard/page.tsx`
- **Purpose:** Dashboard home with welcome message, prompt box, recent projects/videos, generation status, and usage summary
- **Classes:** Prompt input: `bg-surface/80 backdrop-blur-md border-border` (glassmorphism); Cards: `rounded-2xl border border-border bg-surface p-6`
- **Usage:** Main dashboard page after login

### ProjectList
- **File:** `apps/web/src/components/projects/ProjectList.tsx`
- **Purpose:** Grid of project cards with name, script/video counts, and updated date
- **Classes:** Card: `rounded-2xl border border-border bg-surface p-6`; Hover: `hover:border-accent/30 hover:bg-surface-hover`
- **Usage:** Projects page, shows empty state or project grid
- **Animation:** Staggered entrance for each card with `motion/react`

### CreateProjectButton
- **File:** `apps/web/src/components/projects/CreateProjectButton.tsx`
- **Purpose:** Button to create new project with inline name input form
- **Classes:** Button: `bg-accent text-accent-foreground rounded-md px-4 py-2`; Input: `border border-border bg-surface rounded-md px-3 py-2`
- **Usage:** Projects page header
- **Animation:** Create button: "Create" → "Creating..." (spinner) → "Created" (checkmark, auto-revert after 1.2s)

### ProjectDetailPage
- **File:** `apps/web/src/app/projects/[id]/page.tsx`
- **Purpose:** Project detail view with scripts, videos, and quick actions
- **Classes:** Cards: `rounded-2xl border border-border bg-surface p-6`; CTA: `bg-accent text-accent-foreground rounded-md px-4 py-2`
- **Usage:** Individual project page at /projects/[id]

### ChatInput
- **File:** `apps/web/src/components/chat/ChatInput.tsx`
- **Purpose:** Chat message input with auto-resizing textarea and send button
- **Classes:** Container: `rounded-xl border border-border bg-surface p-3`; Send: `bg-accent text-accent-foreground rounded-md px-4 py-2`
- **Usage:** Bottom of chat window
- **Animation:** Send button: "Send" → "Thinking..." (spinner) → "Sent" (checkmark, auto-revert after 1s)

### MessageList
- **File:** `apps/web/src/components/chat/MessageList.tsx`
- **Purpose:** Scrollable list of chat messages with user/assistant styling
- **Classes:** User message: `bg-accent text-accent-foreground rounded-2xl`; Assistant message: `bg-surface border border-border rounded-2xl`
- **Usage:** Main area of chat window

### ChatWindow
- **File:** `apps/web/src/components/chat/ChatWindow.tsx`
- **Purpose:** Complete chat interface combining MessageList and ChatInput
- **Classes:** Flex container with MessageList and ChatInput
- **Usage:** Chat page at /projects/[id]/chat

### ChatPage
- **File:** `apps/web/src/app/projects/[id]/chat/page.tsx`
- **Purpose:** Chat page with conversation list and active chat window
- **Classes:** Header: `border-b border-border px-6 py-4`; Full height layout
- **Usage:** AI script assistant at /projects/[id]/chat

### SceneCard
- **File:** `apps/web/src/components/scenes/SceneCard.tsx`
- **Purpose:** Compact scene preview card with text, duration, and emotion/style badges
- **Classes:** Card: `rounded-xl border p-4`; Active: `border-accent bg-accent/5`; Hover: `hover:border-accent/30 hover:bg-surface-hover`
- **Usage:** Left panel of scene editor

### SceneDetail
- **File:** `apps/web/src/components/scenes/SceneDetail.tsx`
- **Purpose:** Scene editing form with text, duration, emotion, speaking style, gesture, and pose controls
- **Classes:** Form inputs: `rounded-lg border border-border bg-surface px-3 py-2`; Save: `bg-accent text-accent-foreground rounded-md px-4 py-2`
- **Usage:** Right panel of scene editor
- **Animation:** Save button: "Save changes" → "Saving..." (spinner) → "Saved" (checkmark, auto-revert after 1.5s)

### SceneEditor
- **File:** `apps/web/src/components/scenes/SceneEditor.tsx`
- **Purpose:** Complete scene editor with card list and detail panel
- **Classes:** Card list: `w-64 shrink-0 overflow-y-auto`; Detail panel: `flex-1 rounded-2xl border border-border bg-surface p-4`
- **Usage:** Script breakdown and scene editing interface

### PhotoUpload
- **File:** `apps/web/src/components/upload/PhotoUpload.tsx`
- **Purpose:** Presenter photo upload with drag-and-drop, preview, and validation
- **Classes:** Dropzone: `rounded-2xl border-2 border-dashed p-8`; Preview: `rounded-2xl border border-border`; Drag active: `border-accent bg-accent/5`
- **Usage:** Upload presenter photo for video generation
- **Animation:** Upload overlay fade in, success checkmark spring animation (scale + fade), auto-revert after 2s

### CreateWorkspace
- **File:** `apps/web/src/components/create/CreateWorkspace.tsx`
- **Purpose:** Three-panel workspace layout composing AI Assistant, Video Canvas, and Settings panels
- **Classes:** Container: `flex h-[calc(100vh-4rem)] flex-col`; Left panel: `w-80 shrink-0 border-r border-border`; Center: `flex-1`; Right panel: `w-72 shrink-0 border-l border-border`
- **Usage:** Main workspace at `/create`

### CreateWorkspaceProvider
- **File:** `apps/web/src/components/create/CreateWorkspaceContext.tsx`
- **Purpose:** React Context for shared workspace state (project, conversation, scriptId, scriptContent, scenes, presenter photo, voice, style, duration)
- **Classes:** N/A (context provider)
- **Usage:** Wraps CreateWorkspace, consumed by all child panels

### WorkspaceChat
- **File:** `apps/web/src/components/create/WorkspaceChat.tsx`
- **Purpose:** AI assistant chat panel with lazy conversation creation
- **Classes:** Container: `flex h-full flex-col`; Input: same pattern as ChatInput
- **Usage:** Left panel of CreateWorkspace
- **Animation:** Send button: "Send" → "Thinking..." (spinner) → "Sent" (checkmark, auto-revert after 1s)

### VideoCanvas
- **File:** `apps/web/src/components/create/VideoCanvas.tsx`
- **Purpose:** Presenter photo preview or empty state placeholder
- **Classes:** Container: `flex h-full flex-col`; Photo: `rounded-2xl border border-border`; Empty: `flex flex-col items-center justify-center`
- **Usage:** Center panel of CreateWorkspace

### SettingsPanel
- **File:** `apps/web/src/components/create/SettingsPanel.tsx`
- **Purpose:** Presenter photo upload, voice selection, speaking style, and video duration controls
- **Classes:** Voice button active: `border border-accent bg-accent/5 text-accent`; Select: `rounded-lg border border-border bg-surface`
- **Usage:** Right panel of CreateWorkspace

### ScenePanel
- **File:** `apps/web/src/components/create/ScenePanel.tsx`
- **Purpose:** Tabbed Script/Scene panel below the three-panel workspace — Script tab shows full script text, Scenes tab shows selectable scene list with inline editing (text, duration, emotion, speaking style, gesture, pose)
- **Classes:** Container: `h-64 border-t border-border bg-surface-secondary`; Tabs: `border-b-2 border-accent text-accent`; Scene list: `w-56 shrink-0 overflow-y-auto border-r border-border`; Scene card active: `border-accent bg-accent/5`; Scene card hover: `hover:border-accent/30 hover:bg-surface-hover`; Detail form inputs: `rounded-lg border border-border bg-surface`; Save: `bg-accent text-accent-foreground rounded-md`
- **Usage:** Bottom strip of CreateWorkspace when script or scenes exist
- **Animation:** Save button: "Save changes" → "Saving..." (spinner) → "Saved" (checkmark, auto-revert after 1.5s)

### GenerateButton
- **File:** `apps/web/src/components/create/GenerateButton.tsx`
- **Purpose:** Primary CTA to start video generation via server action, disabled until project, script, scenes, photo, and voice are set; shows inline error
- **Classes:** Button: `bg-accent text-accent-foreground rounded-lg px-5 py-2.5`; Error: `text-xs text-error`
- **Usage:** Header of CreateWorkspace
- **Animation:** Pulse glow effect during generation, scale on hover/tap with `motion/react`

### GenerationPage
- **File:** `apps/web/src/app/generation/[jobId]/page.tsx`
- **Purpose:** Server component that loads job data and renders GenerationProgress
- **Usage:** `/generation/[jobId]` — redirected to after GenerateVideo click

### GenerationProgress
- **File:** `apps/web/src/components/generation/GenerationProgress.tsx`
- **Purpose:** Client component with real-time SSE subscription for pipeline progress; updates step indicators live, shows completion with video link, failure with error details
- **Classes:** Pipeline step done: `bg-success/10 text-success`; Current: `bg-accent/10 text-accent`; Pending: `bg-surface-secondary text-text-muted`; Spinner: `animate-spin rounded-full border-2 border-accent border-t-transparent`
- **Usage:** Renders inside GenerationPage, subscribes to `/api/jobs/[jobId]/progress` SSE endpoint
- **Animation:** Step entrance animations, checkmark spring animation, current step pulse, panel reveal with `motion/react`

### VideoCard
- **File:** `apps/web/src/components/videos/VideoCard.tsx`
- **Purpose:** Video card with thumbnail, title, project, date, duration badge, and context menu (watch, download, duplicate, delete)
- **Classes:** Card: `rounded-2xl border border-border bg-surface`; Hover: `hover:border-accent/30 hover:bg-surface-hover`; Duration badge: `rounded bg-black/70 px-1.5 py-0.5 text-xs text-white`; Menu: `absolute right-0 top-full z-20 w-40 rounded-xl border border-border bg-surface shadow-lg`
- **Usage:** Video grid items in Video Library
- **Animation:** Menu entrance (scale + fade), Duplicate button: "Duplicate" → "Duplicating..." (spinner) → "Duplicated" (checkmark, auto-revert after 1.5s)

### VideoGrid
- **File:** `apps/web/src/components/videos/VideoGrid.tsx`
- **Purpose:** Client component with search input, sort dropdown, and responsive video card grid; uses `useTransition` for search/sort with loading spinner
- **Classes:** Search: `rounded-lg border border-border bg-surface pl-10`; Sort: `rounded-lg border border-border bg-surface`; Grid: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- **Usage:** Videos page at `/videos`
- **Animation:** Staggered entrance for each video card with `motion/react`
