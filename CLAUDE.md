# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://127.0.0.1:5173
npm run build     # type-check then bundle to dist/
npm run preview   # serve the dist/ build locally
npm run check     # TypeScript type-check only (no emit)
```

No test runner is configured. Visual verification is done by running the dev server and inspecting in a browser.

## Architecture

This is a single-page marketing landing site for **CQ LAB**, an algorithm/computer-science institute targeting elementary–middle school students. Stack: **React 19 + TypeScript + Vite + Tailwind CSS v4**.

### Data flow

All copy lives in **`src/content.ts`** as typed `as const` arrays/objects. Components import directly from there — there is no state management or API. When adding or changing any on-page text, numbers, or links, edit `content.ts` first.

Placeholder contact data (`tel:010-0000-0000`, Instagram, Naver map) must be replaced with confirmed data before going live.

### Component tree

```
App
├── SiteHeader          ← Flowbite React Navbar; sticky, blurred glass
├── HeroSection         ← hero headline + CTA
├── LandingSections     ← all body sections in order (Why, ScrollStory,
│                          Expertise, Process, Instructor, Environment, FAQ, Consultation)
└── FooterCta           ← mobile-fixed bottom CTA bar
```

`ConsultationForm` (inside `LandingSections`) is a self-contained form with shadcn/ui fields and a success Dialog.

### UI component ownership

- **shadcn/ui** (local copies in `src/components/ui/`): Button, Card, Input, Textarea, Select, Checkbox, Label, Dialog. Edit these files directly — do not re-run `shadcn` CLI unless adding a new primitive.
- **Flowbite React**: Navbar (in `SiteHeader`) and Accordion (in `FaqSection`). Tailwind must source `node_modules/flowbite-react` — this is declared at the top of `src/styles.css`.

### Styling

**No Tailwind config file.** Tailwind v4 is configured entirely in `src/styles.css` via `@theme` (custom color tokens) and `@source` (flowbite path). CSS custom properties defined in `:root` are the authoritative design tokens; `@theme` maps the same values for Tailwind utility use.

Semantic layout classes (`.section`, `.section-heading`, `.value-grid`, `.scroll-story`, etc.) are hand-authored in `src/styles.css`. Tailwind utilities are used for fine-grained overrides. When adding a new section, follow the existing pattern: add a semantic class block to `styles.css`, use Tailwind only for small adjustments.

### Design system

`DESIGN.md` is the canonical reference for colors, typography scale, spacing, and component rules. Key constraints:

- Color ratio: white/light-gray 70%, navy/text 20%, CQ blue 10%
- Minimum desktop font size: **16px** (no exceptions for labels, captions, or nav items)
- Container: `max-width 1280px`; wide/asymmetric sections up to `1440px`
- Cards: border-only (`1px solid var(--border)`), no shadow, radius 8–12px
- The scroll-story section uses **CSS sticky positioning** only — no JS scroll listeners

### Path alias

`@/*` maps to `src/*` (configured in `tsconfig.json` and resolved by Vite via `moduleResolution: Bundler`). Use `@/components/...` imports inside `src/`.

### TypeScript strictness

`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and `verbatimModuleSyntax` are all enabled. `import type` is required for type-only imports.
