# banzhe-ui

Solid 2 + Kobalte 2 + Tailwind CSS v4 component & theme registry, distributed directly via the official `shadcn` GitHub Registry workflow (zero hosting required) and published with a live preview + static namespace registry on GitHub Pages.

- **Live Showcase**: https://banzhe.github.io/banzhe-ui/
- **Static Registry**: `https://banzhe.github.io/banzhe-ui/r/{name}.json`

## Requirements

Consumer projects must use:

- `solid-js` `^2.0.0` and `@solidjs/web` `^2.0.0` (`jsxImportSource: "@solidjs/web"`)
- `tailwindcss` `^4.0.0` (CSS-first, no `tailwind.config.*`)
- `@kobalte/core` `^2.1.0` and `@lucide/solid` (auto-installed by `shadcn add`)

## Quick Start

### 1. Create `components.json`

Create a minimal `components.json` in your Solid 2 project root (official `shadcn init` framework auto-detection does not recognize Solid / Vite+, so creating `components.json` directly is the cleanest path; adjust `aliases` to match your project, e.g. `~/` or `@/`):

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
  },
  "registries": {
    "@banzhe": "https://banzhe.github.io/banzhe-ui/r/{name}.json"
  }
}
```

Then install the foundation bundle (`cn.ts` + `tokens.css` + `kobalte.css` + `base.css`) in one command (using either the `@banzhe` namespace or direct GitHub shorthand):

```bash
npx shadcn@latest add @banzhe/core
# or directly from GitHub:
npx shadcn@latest add banzhe/banzhe-ui/core
```

Or install only the minimal theme CSS without global `@layer base` defaults:

```bash
npx shadcn@latest add @banzhe/cn @banzhe/theme-css
```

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
npx shadcn@latest add @banzhe/button @banzhe/dialog @banzhe/select
# or directly from GitHub without configuring registries:
npx shadcn@latest add banzhe/banzhe-ui/button banzhe/banzhe-ui/dialog banzhe/banzhe-ui/select
```

Preview diffs without modifying files:

```bash
npx shadcn@latest add @banzhe/dialog --diff
```

## Available Registry Items

- **Bootstrap & Theme**: `core` (`cn` + `theme-css` + `base-css`), `theme-css` (`tokens.css` + `kobalte.css`), `base-css` (`base.css`), `cn`, `theme`, `styles`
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
