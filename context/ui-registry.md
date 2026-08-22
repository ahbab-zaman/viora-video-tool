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
- **Responsive:** Mobile hamburger menu with `useState` toggle

### Hero
- **File:** `apps/web/src/components/landing/Hero.tsx`
- **Purpose:** Landing page hero section with headline, interactive prompt demo, and video preview placeholder
- **Classes:** Headline: `text-4xl font-bold text-text-primary sm:text-5xl lg:text-6xl`; Prompt input: `bg-surface/80 backdrop-blur-md border-border` (glassmorphism); CTA: `bg-accent text-accent-foreground`; Video placeholder: `bg-surface border-border rounded-2xl aspect-video`
- **Usage:** Main hero section on landing page
- **Interactive:** Prompt input with `useState` for typing, links to login with callback

### InteractiveDemo
- **File:** `apps/web/src/components/landing/InteractiveDemo.tsx`
- **Purpose:** Static preview of the 5-step pipeline flow (Prompt → Script → Voice → Presenter → Video)
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Step card: `border border-border bg-surface rounded-xl h-12 w-12`; Heading: `text-2xl font-semibold text-text-primary`
- **Usage:** Below Hero on landing page, shows the pipeline flow visually

### HowItWorks
- **File:** `apps/web/src/components/landing/HowItWorks.tsx`
- **Purpose:** 3-step process explanation (Upload photo → Write/generate script → AI creates video)
- **Classes:** Section: `px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Step number: `bg-accent/10 text-accent rounded-full h-10 w-10`
- **Usage:** Below InteractiveDemo on landing page

### AICapabilities
- **File:** `apps/web/src/components/landing/AICapabilities.tsx`
- **Purpose:** 6-card grid showcasing AI features (script generation, voice, animation, editing, rendering, speed)
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Icon: `text-accent text-lg`
- **Usage:** Below HowItWorks on landing page

### UseCases
- **File:** `apps/web/src/components/landing/UseCases.tsx`
- **Purpose:** 6-card grid highlighting target user scenarios (founders, marketers, educators, salespeople, creators, developers)
- **Classes:** Section: `px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Icon: `text-2xl`
- **Usage:** Below AICapabilities on landing page

### ExampleVideos
- **File:** `apps/web/src/components/landing/ExampleVideos.tsx`
- **Purpose:** 6-card grid of example video placeholders with play button, title, category, and duration
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Card: `rounded-2xl border border-border bg-surface`; Hover: `hover:border-accent/30 hover:scale-[1.02]` (violet glow + subtle scale)
- **Usage:** Below UseCases on landing page

### WhyThisProduct
- **File:** `apps/web/src/components/landing/WhyThisProduct.tsx`
- **Purpose:** 6-card grid highlighting key differentiators (no camera, AI script, fast, professional, reusable, cost-effective)
- **Classes:** Section: `px-6 py-20`; Card: `rounded-2xl border border-border bg-surface p-6`; Icon: `text-2xl`
- **Usage:** Below ExampleVideos on landing page

### FinalCTA
- **File:** `apps/web/src/components/landing/FinalCTA.tsx`
- **Purpose:** Final call-to-action section with heading, description, and two CTA buttons
- **Classes:** Section: `bg-surface-secondary px-6 py-20`; Primary CTA: `bg-accent text-accent-foreground rounded-md px-6 py-3`; Secondary CTA: `border border-border text-text-primary rounded-md px-6 py-3`
- **Usage:** Below WhyThisProduct on landing page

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

### CreateProjectButton
- **File:** `apps/web/src/components/projects/CreateProjectButton.tsx`
- **Purpose:** Button to create new project with inline name input form
- **Classes:** Button: `bg-accent text-accent-foreground rounded-md px-4 py-2`; Input: `border border-border bg-surface rounded-md px-3 py-2`
- **Usage:** Projects page header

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

### SceneEditor
- **File:** `apps/web/src/components/scenes/SceneEditor.tsx`
- **Purpose:** Complete scene editor with card list and detail panel
- **Classes:** Card list: `w-64 shrink-0 overflow-y-auto`; Detail panel: `flex-1 rounded-2xl border border-border bg-surface p-4`
- **Usage:** Script breakdown and scene editing interface
