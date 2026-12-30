import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = resolve(fileURLToPath(new URL('..', import.meta.url)))
const REPO = 'banzhe/banzhe-ui'
const HOMEPAGE = `https://github.com/${REPO}`

const refArgIndex = process.argv.indexOf('--ref')
const REF = refArgIndex !== -1 ? (process.argv[refArgIndex + 1]?.trim() ?? '') : ''

const baseUrlArgIndex = process.argv.indexOf('--base-url')
const BASE_URL =
  baseUrlArgIndex !== -1
    ? (process.argv[baseUrlArgIndex + 1]?.trim().replace(/\/+$/, '') ?? '')
    : ''

const outArgIndex = process.argv.indexOf('--out')
const OUT_FILE = outArgIndex !== -1 ? (process.argv[outArgIndex + 1]?.trim() ?? '') : ''

function registryRef(name: string): string {
  if (BASE_URL) return `${BASE_URL}/${name}.json`
  return REF ? `${REPO}/${name}#${REF}` : `${REPO}/${name}`
}

const pkg = JSON.parse(readFileSync(join(ROOT_DIR, 'package.json'), 'utf8')) as {
  dependencies?: Record<string, string>
}
const PKG_DEPS = pkg.dependencies ?? {}

// Peer runtime packages expected to exist in every Solid 2 host app.
const HOST_PEERS = new Set(['solid-js', '@solidjs/web'])

interface RegistryFile {
  path: string
  type: 'registry:ui' | 'registry:lib' | 'registry:hook' | 'registry:file'
  target?: string
}

interface RegistryItem {
  name: string
  type: 'registry:ui' | 'registry:lib' | 'registry:hook' | 'registry:item'
  title: string
  description: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: RegistryFile[]
}

const DESCRIPTIONS: Record<string, { title: string; description: string }> = {
  busy: {
    title: 'Delayed Busy Hook',
    description:
      'Delayed visual loading signal with minimum visible duration to avoid spinner flicker.',
  },
  cn: {
    title: 'Class Merge Utility',
    description: 'clsx + tailwind-merge configured with custom card/popover/focus tokens.',
  },
  theme: {
    title: 'Theme Helper',
    description:
      'Lightweight data-theme helper with system preference fallback, FOUC-prevention script, and localStorage persistence.',
  },
  styles: {
    title: 'Shared UI Surface & Size Styles',
    description:
      'Control size scale, ControlSizeContext, PortalMountContext, floating surface, option row, label, and separator classes.',
  },
  alert: {
    title: 'Alert',
    description: 'Accessible callout banner with semantic variants, title, and description.',
  },
  badge: { title: 'Badge', description: 'Status and metadata badge with semantic variants.' },
  button: {
    title: 'Button',
    description: 'Button primitive with semantic variants, sizes, and loading spinner state.',
  },
  card: { title: 'Card', description: 'Elevated card container with header, title, and content.' },
  checkbox: { title: 'Checkbox', description: 'Kobalte-powered accessible checkbox.' },
  collapsible: { title: 'Collapsible', description: 'Kobalte-powered expandable section.' },
  combobox: { title: 'Combobox', description: 'Kobalte-powered searchable combobox.' },
  'context-menu': { title: 'Context Menu', description: 'Kobalte-powered right-click menu.' },
  dialog: { title: 'Dialog', description: 'Kobalte-powered modal dialog with backdrop motion.' },
  drawer: {
    title: 'Drawer',
    description: 'Right/bottom slide-over panel built on Kobalte Dialog.',
  },
  'dropdown-menu': {
    title: 'Dropdown Menu',
    description: 'Kobalte-powered dropdown action menu.',
  },
  'empty-state': {
    title: 'Empty State',
    description: 'Placeholder block for empty views and zero-result states.',
  },
  field: {
    title: 'Field',
    description: 'Form field wrapper with label, description, and error message layout.',
  },
  input: { title: 'Input', description: 'Styled text input and shared inputBaseClass.' },
  'number-input': {
    title: 'Number Input',
    description: 'Draft-buffered numeric input with validation and range clamping.',
  },
  popover: { title: 'Popover', description: 'Kobalte-powered anchored floating popover.' },
  progress: { title: 'Progress', description: 'Kobalte-powered determinate progress bar.' },
  'segmented-control': {
    title: 'Segmented Control',
    description:
      'Kobalte RadioGroup-powered segmented single-select control with sliding indicator.',
  },
  select: {
    title: 'Select',
    description: 'Kobalte-powered custom select listbox with SimpleSelect convenience wrapper.',
  },
  separator: { title: 'Separator', description: 'Kobalte-powered horizontal/vertical divider.' },
  skeleton: {
    title: 'Skeleton',
    description: 'Minimal animated loading placeholder with reduced-motion support.',
  },
  spinner: { title: 'Spinner', description: 'Accessible animated loading spinner.' },
  switch: { title: 'Switch', description: 'Kobalte-powered toggle switch.' },
  tabs: { title: 'Tabs', description: 'Kobalte-powered tabbed navigation.' },
  textarea: { title: 'Textarea', description: 'Multi-line text input matching Input styling.' },
  toast: {
    title: 'Toast',
    description: 'Kobalte-powered imperative showToast() and AppToaster region.',
  },
  tooltip: {
    title: 'Tooltip',
    description: 'Kobalte-powered tooltip with SimpleTooltip convenience wrapper.',
  },
}

const IMPORT_RE = /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g

function extractPackageName(specifier: string): string {
  if (specifier.startsWith('@')) {
    const [scope, name] = specifier.split('/')
    return `${scope}/${name}`
  }
  return specifier.split('/')[0] ?? specifier
}

function parseSourceDeps(relPath: string): {
  dependencies: string[]
  registryDependencies: string[]
} {
  const source = readFileSync(join(ROOT_DIR, relPath), 'utf8')
  const deps = new Set<string>()
  const regDeps = new Set<string>()

  for (const match of source.matchAll(IMPORT_RE)) {
    const spec = match[1]
    if (!spec) continue

    if (spec.startsWith('./') || spec.startsWith('../')) {
      throw new Error(
        `Relative import "${spec}" in ${relPath} will not be rewritten by shadcn CLI. Use "@/..." aliases instead.`,
      )
    }

    if (spec.startsWith('@/lib/')) {
      const libName = spec.slice('@/lib/'.length)
      regDeps.add(registryRef(libName))
      continue
    }

    if (spec.startsWith('@/hooks/')) {
      const hookName = spec.slice('@/hooks/'.length)
      regDeps.add(registryRef(hookName))
      continue
    }

    if (spec.startsWith('@/components/ui/')) {
      const uiName = spec.slice('@/components/ui/'.length)
      regDeps.add(registryRef(uiName))
      continue
    }

    if (spec.startsWith('@/')) {
      throw new Error(`Unmapped alias import "${spec}" in ${relPath}.`)
    }

    const pkgName = extractPackageName(spec)
    if (HOST_PEERS.has(pkgName)) continue

    const version = PKG_DEPS[pkgName]
    deps.add(version ? `${pkgName}@${version}` : pkgName)
  }

  return {
    dependencies: [...deps].sort(),
    registryDependencies: [...regDeps].sort(),
  }
}

function toTitle(name: string): string {
  return name
    .split('-')
    .map((part) => (part[0] ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ')
}

function scanRegistryDir(
  relDir: string,
  type: 'registry:lib' | 'registry:hook' | 'registry:ui',
  exts: readonly string[],
  fallbackSuffix: string,
): RegistryItem[] {
  const absDir = join(ROOT_DIR, relDir)
  if (!existsSync(absDir)) return []

  const items: RegistryItem[] = []
  for (const file of readdirSync(absDir).sort()) {
    if (!exts.some((ext) => file.endsWith(ext))) continue
    const name = basename(file, extname(file))
    const relPath = `${relDir}/${file}`
    const { dependencies, registryDependencies } = parseSourceDeps(relPath)
    const meta = DESCRIPTIONS[name] ?? {
      title: toTitle(name),
      description: `${name} ${fallbackSuffix}.`,
    }

    const item: RegistryItem = {
      name,
      type,
      title: meta.title,
      description: meta.description,
      files: [{ path: relPath, type }],
    }
    if (dependencies.length > 0) item.dependencies = dependencies
    if (registryDependencies.length > 0) item.registryDependencies = registryDependencies
    items.push(item)
  }
  return items
}

function buildItems(): RegistryItem[] {
  const items: RegistryItem[] = []

  // 1. One-command foundation bundle (cn + theme-css + base-css)
  items.push({
    name: 'core',
    type: 'registry:item',
    title: 'banzhe-ui Core Foundation',
    description:
      'Installs cn utility, design tokens (@theme + dark mode), Kobalte motion CSS, and optional base CSS.',
    registryDependencies: [registryRef('cn'), registryRef('theme-css'), registryRef('base-css')],
  })

  // 2. Layered CSS files (copied verbatim via registry:file)
  items.push({
    name: 'theme-css',
    type: 'registry:item',
    title: 'Theme & Kobalte Motion CSS',
    description:
      'Design tokens (@theme + [data-theme="dark"]) and Kobalte open/close animation rules (.ui-*).',
    files: [
      {
        path: 'src/styles/tokens.css',
        type: 'registry:file',
        target: '~/src/styles/tokens.css',
      },
      {
        path: 'src/styles/kobalte.css',
        type: 'registry:file',
        target: '~/src/styles/kobalte.css',
      },
    ],
  })

  items.push({
    name: 'base-css',
    type: 'registry:item',
    title: 'Optional Global Base CSS',
    description:
      'Optional @layer base defaults (canvas bg, border color, focus ring, thin scrollbars) and utilities.',
    files: [
      {
        path: 'src/styles/base.css',
        type: 'registry:file',
        target: '~/src/styles/base.css',
      },
    ],
  })

  // 3. Utility modules in src/lib/
  items.push(...scanRegistryDir('src/lib', 'registry:lib', ['.ts'], 'utility'))

  // 4. Reactive hooks in src/hooks/
  items.push(...scanRegistryDir('src/hooks', 'registry:hook', ['.ts', '.tsx'], 'hook'))

  // 5. UI components & shared styles in src/components/ui/
  items.push(...scanRegistryDir('src/components/ui', 'registry:ui', ['.ts', '.tsx'], 'component'))

  return items
}

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'banzhe-ui',
  homepage: HOMEPAGE,
  items: buildItems(),
}

const outPath = OUT_FILE ? resolve(ROOT_DIR, OUT_FILE) : join(ROOT_DIR, 'registry.json')
writeFileSync(outPath, `${JSON.stringify(registry, null, 2)}\n`, 'utf8')
console.log(
  `Generated ${OUT_FILE || 'registry.json'} with ${registry.items.length} items${BASE_URL ? ` (base-url: ${BASE_URL})` : REF ? ` (ref: #${REF})` : ''}.`,
)
