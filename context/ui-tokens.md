<!-- ui-tokens.md -->
# UI Tokens

Design tokens for Viora. Colors are the exact palette provided for the project — use these values throughout the codebase, never hardcode colors or use raw Tailwind color classes in components.

> Note: exact typography sizes/line-heights and spacing scale below follow a standard modern scale consistent with the wireframes and card/button descriptions given — flag any of these for adjustment once real design files exist, since only the color palette was specified precisely.

---

## How to Use

This project uses **Tailwind CSS v4**. All design tokens are defined using the `@theme` directive in `apps/web/src/app/globals.css`. No `tailwind.config.ts` needed for colors or tokens.

```tsx
// Correct — uses generated utility classes
className="bg-surface text-text-primary border-border"

// Also correct — references CSS variable directly
style={{ color: 'var(--color-text-primary)' }}

// Never — hardcoded hex values
className="bg-[#18181B] text-[#FAFAFA]"

// Never — raw Tailwind color classes
className="bg-violet-500 text-zinc-600"
```

---

## globals.css — Complete Token Definition

```css
@import "tailwindcss";

@theme {
  /* Font */
  --font-sans: "Inter", sans-serif;

  /* Page and surface backgrounds */
  --color-background: #09090b;       /* Almost Black */
  --color-surface-secondary: #111113; /* Dark Zinc */
  --color-surface: #18181b;           /* Zinc — cards */
  --color-surface-hover: #222225;     /* card hover state */

  /* Borders */
  --color-border: #27272a;

  /* Text */
  --color-text-primary: #fafafa;      /* White */
  --color-text-secondary: #a1a1aa;    /* Gray */
  --color-text-muted: #71717a;        /* Dark Gray */

  /* Primary accent — Electric Violet */
  --color-accent: #8b5cf6;
  --color-accent-hover: #7c3aed;      /* Bright Violet */
  --color-accent-soft: #a78bfa;       /* Soft Purple — subtle AI accents */
  --color-accent-foreground: #fafafa;

  /* Status */
  --color-success: #22c55e;
  --color-success-foreground: #fafafa;
  --color-error: #ef4444;
  --color-error-foreground: #fafafa;
  --color-warning: #f59e0b;
  --color-warning-foreground: #09090b;

  /* Border radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}
```

Tailwind v4 generates utility classes automatically from every `--color-*` token above:

- `bg-accent`, `text-accent`, `border-accent`
- `bg-surface`, `bg-surface-hover`, `text-text-secondary`
- `bg-success`, `text-error`, `bg-warning`
- etc.

---

## Color Usage Guide

### Page Layout

| Element                  | Token                  |
| ------------------------- | ----------------------- |
| Page background (app)     | `bg-background`         |
| Landing page section bg   | `bg-background` / `bg-surface-secondary` for alternating sections |
| Card / surface            | `bg-surface`             |
| Card hover                | `bg-surface-hover`       |
| Default border            | `border-border`          |

### Typography

| Element                 | Token                             |
| ------------------------ | ----------------------------------- |
| Headings, primary text   | `text-text-primary` (#FAFAFA)       |
| Secondary text, labels   | `text-text-secondary` (#A1A1AA)     |
| Muted / timestamps       | `text-text-muted` (#71717A)         |

### Accent (Electric Violet)

Used **sparingly**, for: primary buttons, AI actions (✦), active nav items, progress states, subtle glows/gradients — never as a large background fill.

| Element                     | Token                     |
| ---------------------------- | --------------------------- |
| Primary button background    | `bg-accent`                 |
| Primary button hover         | `bg-accent-hover`           |
| Primary button text          | `text-accent-foreground`    |
| Subtle AI accent (icons, glows) | `text-accent-soft` / `bg-accent-soft` at low opacity |

### Status

| Status       | Token                        |
| ------------- | ------------------------------ |
| Success       | `bg-success` / `text-success`  |
| Error         | `bg-error` / `text-error`      |
| Warning       | `bg-warning` / `text-warning`  |
| In-progress   | `bg-accent` / `text-accent-soft` (pulsing) |

---

## Typography (default scale — adjust when real design files exist)

| Element              | Size | Weight | Line height | Color token           |
| --------------------- | ---- | ------ | ------------ | ----------------------- |
| Logo text              | 19px | 700    | 28px         | `text-text-primary`     |
| Hero headline           | 48px | 700    | 56px         | `text-text-primary`     |
| Section heading         | 16px | 600    | 24px         | `text-text-primary`     |
| Nav item (active)       | 14px | 500    | 20px         | `text-accent`           |
| Nav item (inactive)     | 14px | 500    | 20px         | `text-text-secondary`   |
| Card label              | 14px | 500    | 20px         | `text-text-secondary`   |
| Body / primary content  | 14px | 500    | 20px         | `text-text-primary`     |
| Timestamp / muted       | 12px | 400    | 16px         | `text-text-muted`       |

Font family: **Inter** — import via `next/font/google`.

---

## Spacing

| Token       | Value      | Usage                 |
| ------------ | ---------- | ----------------------- |
| `gap-1`      | 4px        | Tight inline gaps       |
| `gap-2`      | 8px        | Badge and tag gaps      |
| `gap-3`      | 12px       | Form field gaps         |
| `gap-4`      | 16px       | Section internal gaps   |
| `gap-6`      | 24px       | Between sections        |
| `gap-8`      | 32px       | Page section gaps       |
| `p-4`        | 16px       | Card padding             |
| `p-6`        | 24px       | Large card padding       |
| `px-4 py-2`  | 16px / 8px | Button padding           |
| `px-3 py-1`  | 12px / 4px | Badge padding             |

---

## Component Tokens

### Cards

background: bg-surface
border: 1px solid var(--color-border)
border-radius: 16px (rounded-2xl)
padding: 24px (p-6)
hover (interactive cards): bg-surface-hover + subtle accent border glow


### Buttons

**Primary:**

background: bg-accent
hover: bg-accent-hover
text: text-accent-foreground
border-radius: rounded-md
padding: px-4 py-2
font-weight: font-medium


**Secondary:**

background: transparent or bg-surface
border: border border-border
text: text-text-primary
border-radius: rounded-md
padding: px-4 py-2


**Ghost:**

background: transparent
text: text-text-secondary
hover: hover:bg-surface
border-radius: rounded-md


### Input Fields

background: bg-surface
border: border border-border
border-radius: rounded-md
padding: px-3 py-2
text: text-text-primary
placeholder: text-text-muted
focus: ring-1 ring-accent


### Badges

border-radius: rounded-full
padding: px-2 py-0.5
font-size: text-xs
font-weight: font-medium


### Generation Progress Bar

background track: bg-border
fill: bg-accent
height: 4px
border-radius: rounded-full
current step: bg-accent with soft glow (box-shadow using accent-soft at low opacity)


### Logo

background: linear-gradient(135deg,
#8B5CF6 0%,
#7C3AED 100%)
border-radius: 10px
size: 36x36px


---

## Invariants

- Never use hex values directly in components — always use CSS variables via Tailwind tokens.
- Font is Inter — always import via `next/font/google`, never fall back to a system font.
- Never use raw Tailwind color classes like `bg-violet-500` or `text-zinc-600` — use project tokens only.
- `--color-accent` (#8B5CF6) is the only violet used for primary actions — never use Tailwind's built-in purple/violet scale.
- The interface stays mostly black/zinc/white — violet is reserved for AI actions, primary CTAs, active states, and progress indicators, never a dominant fill.
- All borders default to `--color-border` (#27272A) — never use `border-zinc-*` or similar

## Implementation Status

✅ **Implemented** — All design tokens from this file have been implemented in `apps/web/src/app/globals.css` using Tailwind v4's `@theme` directive. The tokens are automatically generated as utility classes (e.g., `bg-accent`, `text-text-primary`, `border-border`).
