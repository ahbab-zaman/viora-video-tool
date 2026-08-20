<!-- ui-rules.md -->
# UI Rules

Concise rules for building the Viora UI. Wireframes and the Premium UX & Animation Direction doc are the source of truth for layout and motion — these rules cover the patterns and constraints needed to keep the UI consistent without over-specifying every detail.

---

## Visual Identity

Dark, premium, AI-native. Mostly black/zinc/white, with Electric Violet used sparingly for AI actions, primary CTAs, active states, and progress indicators — never as a dominant background color. See `ui-tokens.md` for exact values.

The **✦** symbol represents AI-powered functionality consistently across the app (`✦ Generate Script`, `✦ Improve Script`, `✦ Create Video`, `✦ AI Director`). When AI is actively processing, it gets a subtle pulsing/glowing violet effect.

---

## Font

Always import Inter via `next/font/google` in the root layout.

```typescript
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
```

The `--font-sans` variable is declared in `@theme` in `globals.css`. Apply the font variable class to the `<html>` tag in root layout. Never use system fonts as the primary font.

---

## Layout

- Marketing pages (landing): top navbar, full-width sections, one primary visual interaction per section — never stack competing animations in one section.
- App pages (dashboard and beyond): **sidebar layout**, no top navbar inside the app shell.
- Sidebar: fixed width, dark background (`bg-background` or `bg-surface` depending on contrast needed), logo at top, nav items, divider, Settings/Help, user avatar pinned at the bottom.
- Main content area padding: 32px.
- Gap between page sections: 24px.

---

## Cards

Every content section on app pages lives in a card.

background: bg-surface (Zinc
#18181B)
border: 1px solid border (
#27272A)
border-radius: 16px
padding: 24px
hover: bg-surface-hover (
#222225) where the card is interactive (project cards, video cards)


Never use colored card backgrounds. Color goes inside cards via badges, progress bars, and accents — never on the card surface itself.

Video cards (Video Library, Recent Videos) get a subtle violet border glow on hover and a slight scale, consistent with the Premium UX direction — keep this effect subtle, not garish.

---

## Typography Hierarchy

**Section headings** — card titles, page section titles: `text-primary`, 600 weight.
**Body / primary content text**: `text-primary`, 500 weight.
**Secondary / muted text** — labels, timestamps, subtitles: `text-secondary` or `text-muted`, 400 weight.

Exact px/line-height values are defined in `ui-tokens.md` — this file only defines which token applies to which use case.

---

## Buttons

**Primary (AI action / main CTA):**

background: accent (
#8B5CF6)
hover: accent-hover (
#7C3AED)
color: white (
#FAFAFA)
border-radius: 8px
padding: 8px 16px
font-weight: 500

Primary CTAs (e.g. "Create a Video", "Generate Video") get a premium hover interaction — subtle glow, and can transition through states (`Create a Video → Generating → Processing → Ready`). Reserve this stronger treatment for the 1–2 most important CTAs per screen.

**Secondary:**

background: transparent or surface
border: 1px solid border (
#27272A)
color: text-primary
border-radius: 8px
padding: 8px 16px


**Ghost:** transparent background, `text-secondary`, hover to `bg-surface`.

---

## Form Inputs

background: surface (
#18181B)
border: 1px solid border (
#27272A)
border-radius: 8px
padding: 8px 12px
color: text-primary
placeholder: text-muted
focus: ring-1 ring-accent


The AI prompt input (landing hero, dashboard "what do you want to create today") is visually distinct from ordinary form inputs — larger, glass/blur treatment per Glassmorphism guidance below, with the ✦ icon inline.

---

## Badges / Status

Pill-shaped (`border-radius: 9999px`) unless otherwise noted.

- Success (e.g. completed job): green (#22C55E) text/icon on a low-opacity green background.
- Error (e.g. failed job): red (#EF4444) text/icon on a low-opacity red background.
- Warning: amber (#F59E0B) text/icon on a low-opacity amber background.
- In-progress: violet (#A78BFA / #8B5CF6), with the pulsing ✦ treatment where relevant.

---

## Generation Pipeline UI

Never show a bare spinner for long-running AI operations. Always show the named steps (Preparing script, Generating voice, Creating presenter, Rendering video, Finalizing), highlight the current step with a subtle violet glow, and show a progress percentage/bar.

---

## Loading States

Use skeleton loaders for dashboard, projects, and video grids — never leave the user staring at an empty screen while data loads.

---

## Glassmorphism

Use sparingly — navbar, floating AI prompt box, small feature cards, video controls. Dark transparent background, subtle border, backdrop blur. Never apply glass treatment to the entire app — it hurts readability at that scale.

---

## Animation

- Use **Motion for React** for page transitions, cards, modals, layout changes, scroll animations, micro-interactions.
- Use **GSAP** only for a genuinely complex timeline or advanced scroll-based sequence Motion can't express — confirm before adding it (see `library-docs.md`).
- Page transitions: opacity + small vertical movement, 200–350ms. No large zooms/rotations between pages.
- Prefer `transform` and `opacity` for animated properties (GPU-friendly); avoid animating layout properties.
- Every animation must communicate something (a state change, a process, a transformation) — never purely decorative.

---

## Tailwind v4 Note

This project uses Tailwind v4. Tokens are defined with `@theme` in `globals.css` — no `tailwind.config.ts` needed. Never define colors in a config file. Always use `@theme` for new tokens.

---

## Do Nots

- Never use Tailwind's built-in color classes (`bg-purple-500`, `text-zinc-600`) — use project tokens only.
- Never define colors in `tailwind.config.ts` — use `@theme` in `globals.css`.
- Never make the whole app glassmorphic.
- Never use more than one font weight in a single UI element.
- Never show raw error messages to users — always show human-readable text.
- Never stack more than 2 levels of border radius inside each other.
- Never use `position: fixed` for ordinary UI elements — reserve it only for things that genuinely require it (e.g. a toast/notification layer), and default to normal flow layout otherwise.
- Never add more than one primary-strength CTA animation per screen.
