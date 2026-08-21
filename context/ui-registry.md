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
