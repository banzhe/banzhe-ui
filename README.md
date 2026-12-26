# banzhe-ui

Solid 2 + Kobalte 2 + Tailwind CSS v4 component & theme registry, distributed directly via the official `shadcn` GitHub Registry workflow (zero build/hosting required).

## Requirements

Consumer projects must use:

- `solid-js` `^2.0.0` and `@solidjs/web` `^2.0.0` (`jsxImportSource: "@solidjs/web"`)
- `tailwindcss` `^4.0.0` (CSS-first, no `tailwind.config.*`)
- `@kobalte/core` `^2.1.0` and `@lucide/solid` (auto-installed by `shadcn add`)

## Quick Start

### 1. Configure `components.json`

Option A — bootstrap with the `init` preset:

```bash
npx shadcn@latest init banzhe/banzhe-ui/init
```

Option B — create a minimal `components.json` manually (adjust `aliases` to match your project, e.g. `~/` or `@/`):

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/styles/app.css",
    "baseColor": "slate",
    "cssVariables": false
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/cn",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

Then install the base CSS and `cn` helper:

```bash
npx shadcn@latest add banzhe/banzhe-ui/cn banzhe/banzhe-ui/theme-css banzhe/banzhe-ui/base-css
```

> **Private repository note**: While this repo is private, ensure `gh auth login` is active or pass `GH_TOKEN=$(gh auth token)` before running `npx shadcn@latest ...`.

### 2. Import the Layered CSS

In your app entry stylesheet (e.g. `src/styles/app.css`):

```css
@import 'tailwindcss';
@import './tokens.css';
@import './kobalte.css';
/* Optional: global body/border/scrollbar defaults and utility helpers */
@import './base.css';
```

Dark mode is toggled via `<html data-theme="dark">` (you can optionally install `banzhe/banzhe-ui/theme` for `applyTheme` / `toggleTheme`).

### 3. Add Components

```bash
npx shadcn@latest add banzhe/banzhe-ui/button banzhe/banzhe-ui/dialog banzhe/banzhe-ui/select
```

Preview diffs without modifying files:

```bash
npx shadcn@latest add banzhe/banzhe-ui/dialog --diff
```

## Available Registry Items

- **Bootstrap & Theme**: `init`, `theme-css` (`tokens.css` + `kobalte.css`), `base-css` (`base.css`), `cn`, `theme`, `styles`
- **Kobalte Primitives (15)**: `checkbox`, `collapsible`, `combobox`, `context-menu`, `dialog`, `drawer`, `dropdown-menu`, `popover`, `progress`, `select`, `separator`, `switch`, `tabs`, `toast`, `tooltip`
- **Styled & Form Primitives (9)**: `badge`, `button`, `card`, `empty-state`, `field`, `input`, `number-input`, `spinner`, `textarea`

## Maintaining This Registry

```bash
pnpm install
pnpm gen:registry   # Scans src/ imports and regenerates root registry.json
pnpm check          # Format, lint, and type-check
pnpm dev            # Local showcase preview (http://localhost:25180)
pnpm build          # Production build check
```

To pin `registryDependencies` to a git tag/ref when releasing:

```bash
pnpm gen:registry -- --ref v0.1.0
```
