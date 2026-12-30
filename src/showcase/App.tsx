import {
  Bell,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Inbox,
  Info,
  Menu,
  Moon,
  PanelRight,
  SlidersHorizontal,
  Sparkles,
  Sun,
  TriangleAlert,
} from '@lucide/solid'
import { createSignal, Show } from 'solid-js'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  Combobox,
  ComboboxContent,
  ComboboxControl,
  ComboboxInput,
  ComboboxItem,
} from '@/components/ui/combobox'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { EmptyState } from '@/components/ui/empty-state'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NumberInput } from '@/components/ui/number-input'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl, type SegmentedControlOption } from '@/components/ui/segmented-control'
import {
  Select,
  SelectContent,
  SelectItem,
  type SelectOption,
  SelectTrigger,
  SelectValue,
  SimpleSelect,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
import { type ControlSize } from '@/components/ui/styles'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { AppToaster, showToast } from '@/components/ui/toast'
import { SimpleTooltip } from '@/components/ui/tooltip'
import { getActiveTheme, type Theme, toggleTheme } from '@/lib/theme'

const FRAMEWORKS = ['Solid 2', 'Kobalte 2', 'Tailwind v4', 'Vite+']
const REGION_OPTIONS: readonly SelectOption<'us-east' | 'eu-west' | 'ap-northeast' | 'legacy'>[] = [
  { value: 'us-east', label: 'US East (Virginia)' },
  { value: 'eu-west', label: 'EU West (Frankfurt)' },
  { value: 'ap-northeast', label: 'AP Northeast (Tokyo)' },
  { value: 'legacy', label: 'Legacy Region (Unavailable)', disabled: true },
]
const CONTROL_SIZE_OPTIONS: SegmentedControlOption<ControlSize>[] = [
  { value: 'xs', label: 'XS' },
  { value: 'sm', label: 'SM' },
  { value: 'md', label: 'MD' },
  { value: 'lg', label: 'LG' },
]
const BILLING_CYCLE_OPTIONS: SegmentedControlOption<'monthly' | 'quarterly' | 'yearly'>[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly (Disabled)', disabled: true },
]
const DENSITY_OPTIONS: SegmentedControlOption<'compact' | 'comfortable' | 'spacious'>[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'spacious', label: 'Spacious' },
]

export function App() {
  const [theme, setTheme] = createSignal<Theme>(getActiveTheme())
  const [controlSize, setControlSize] = createSignal<ControlSize>('md')
  const [billingCycle, setBillingCycle] = createSignal<'monthly' | 'quarterly' | 'yearly'>(
    'monthly',
  )
  const [dialogDensity, setDialogDensity] = createSignal<'compact' | 'comfortable' | 'spacious'>(
    'comfortable',
  )
  const [checked, setChecked] = createSignal(true)
  const [enabled, setEnabled] = createSignal(true)
  const [limit, setLimit] = createSignal<number | undefined>(512)
  const [concurrency, setConcurrency] = createSignal<number | undefined>(4)
  const [selected, setSelected] = createSignal<string | null>('Kobalte 2')
  const [region, setRegion] = createSignal<
    'us-east' | 'eu-west' | 'ap-northeast' | 'legacy' | null
  >(null)
  const [comboValue, setComboValue] = createSignal<string | null>('Solid 2')
  const [showHidden, setShowHidden] = createSignal(false)
  const [progress, setProgress] = createSignal(68)
  const [loadingBtn, setLoadingBtn] = createSignal(false)

  const handleToggleTheme = () => {
    setTheme(toggleTheme())
  }

  const triggerLoading = () => {
    setLoadingBtn(true)
    window.setTimeout(() => setLoadingBtn(false), 800)
  }

  return (
    <div class="min-h-dvh bg-canvas text-ink">
      <AppToaster />

      <header class="sticky top-0 z-30 border-b border-border bg-surface/85 backdrop-blur-md">
        <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div class="flex items-center gap-3">
            <span class="flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Sparkles class="size-5" />
            </span>
            <div>
              <h1 class="text-base font-semibold tracking-tight text-ink">banzhe-ui</h1>
              <p class="text-xs text-ink-muted">Solid 2 + Kobalte 2 + Tailwind CSS v4 Registry</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <Badge variant="brand">27 Components</Badge>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
            >
              <Show when={theme() === 'dark'} fallback={<Moon class="size-4" />}>
                <Sun class="size-4" />
              </Show>
              <span>{theme() === 'dark' ? 'Light' : 'Dark'}</span>
            </Button>
          </div>
        </div>
      </header>

      <main class="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
        <div class="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Buttons & Badges</CardTitle>
              <CardDescription>
                Semantic variants, loading spinner, and status pills.
              </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-col gap-4">
              <div class="flex flex-wrap items-center gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="soft">Soft</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <Button size="xs" variant="secondary">
                  XS
                </Button>
                <Button size="sm" loading={loadingBtn()} onClick={triggerLoading}>
                  Test Loading
                </Button>
                <Button size="md" variant="secondary">
                  MD
                </Button>
                <Button size="lg" variant="secondary">
                  LG
                </Button>
                <Button size="icon-xs" variant="outline" aria-label="Icon xs">
                  <Sparkles />
                </Button>
                <Button size="icon-sm" variant="outline" aria-label="Icon sm">
                  <Sparkles />
                </Button>
                <Button size="icon" variant="outline" aria-label="Icon md">
                  <Sparkles />
                </Button>
                <Button size="icon-lg" variant="outline" aria-label="Icon lg">
                  <Sparkles />
                </Button>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <Spinner />
                <Badge size="sm" variant="neutral">
                  SM
                </Badge>
                <Badge size="md" variant="brand">
                  MD Brand
                </Badge>
                <Badge size="lg" variant="mint">
                  LG Mint
                </Badge>
                <Badge variant="amber">Amber</Badge>
                <Badge variant="coral">Coral</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Overlays & Feedback</CardTitle>
              <CardDescription>
                Dialog, Drawer, Popover, Tooltip, Menus, and Toasts.
              </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-wrap items-center gap-2">
              <Dialog>
                <DialogTrigger as={Button} variant="secondary" size="sm">
                  Open Dialog
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Kobalte Dialog</DialogTitle>
                    <DialogDescription>
                      Styled with semantic tokens and smooth pop-in/pop-out motion.
                    </DialogDescription>
                  </DialogHeader>
                  <div class="flex flex-col gap-3">
                    <p class="text-sm text-ink-muted">
                      Press Escape or click the backdrop to close.
                    </p>
                    <Field label="Dialog Density" size="sm">
                      <SegmentedControl
                        options={DENSITY_OPTIONS}
                        value={dialogDensity()}
                        onChange={setDialogDensity}
                        fullWidth
                        aria-label="Dialog density"
                      />
                    </Field>
                  </div>
                  <DialogFooter>
                    <DialogClose as={Button} variant="secondary" size="sm">
                      Cancel
                    </DialogClose>
                    <DialogClose as={Button} size="sm">
                      Confirm
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Drawer>
                <DrawerTrigger as={Button} variant="secondary" size="sm">
                  <PanelRight class="size-4" />
                  Open Drawer
                </DrawerTrigger>
                <DrawerContent side="right">
                  <DrawerHeader>
                    <DrawerTitle>Slide-over Drawer</DrawerTitle>
                    <DrawerDescription>Built on Kobalte Dialog with side motion.</DrawerDescription>
                  </DrawerHeader>
                  <p class="text-sm text-ink-muted">Supports right and bottom sides.</p>
                  <DrawerFooter>
                    <DrawerClose as={Button} variant="secondary" size="sm">
                      Close
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>

              <Popover>
                <PopoverTrigger as={Button} variant="outline" size="sm">
                  <SlidersHorizontal class="size-4" />
                  Popover
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverTitle>Quick Filters</PopoverTitle>
                  <PopoverDescription class="mt-1">
                    Anchored floating panel using --kb-popover transform-origin.
                  </PopoverDescription>
                </PopoverContent>
              </Popover>

              <DropdownMenu>
                <DropdownMenuTrigger as={Button} variant="outline" size="sm">
                  <Menu class="size-4" />
                  Menu
                </DropdownMenuTrigger>
                <DropdownMenuContent size={controlSize()}>
                  <DropdownMenuGroup>
                    <DropdownMenuGroupLabel>Actions</DropdownMenuGroupLabel>
                    <DropdownMenuItem
                      onSelect={() =>
                        showToast({
                          title: 'Action triggered',
                          description: 'Dropdown menu item clicked.',
                          variant: 'success',
                        })
                      }
                    >
                      Trigger Toast
                    </DropdownMenuItem>
                    <DropdownMenuCheckboxItem checked={showHidden()} onChange={setShowHidden}>
                      Show hidden items
                    </DropdownMenuCheckboxItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="danger">Delete item</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <SimpleTooltip content="Tooltip anchored with Kobalte">
                <Button variant="ghost" size="sm">
                  Hover Tooltip
                </Button>
              </SimpleTooltip>

              <Button
                variant="soft"
                size="sm"
                onClick={() =>
                  showToast({
                    title: 'Saved changes',
                    description: 'Tokens and Kobalte motion are working.',
                    variant: 'info',
                  })
                }
              >
                <Bell class="size-4" />
                Toast
              </Button>
            </CardContent>
            <CardFooter>
              <ContextMenu>
                <ContextMenuTrigger class="w-full rounded-xl border border-dashed border-border-strong bg-surface-subtle/60 px-4 py-3 text-center text-xs text-ink-muted select-none">
                  Right-click here to test ContextMenu
                </ContextMenuTrigger>
                <ContextMenuContent size={controlSize()}>
                  <ContextMenuGroup>
                    <ContextMenuGroupLabel>Context</ContextMenuGroupLabel>
                    <ContextMenuItem
                      onSelect={() => showToast({ title: 'Copied', variant: 'success' })}
                    >
                      Copy
                      <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                    </ContextMenuItem>
                  </ContextMenuGroup>
                  <ContextMenuSeparator />
                  <ContextMenuItem variant="danger">Remove</ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            </CardFooter>
          </Card>
        </div>

        <Card>
          <CardHeader class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Forms & Selection</CardTitle>
              <CardDescription>
                Field propagates size via context to Input, NumberInput, Textarea, Select, Combobox,
                Checkbox, Switch, and inline Buttons.
              </CardDescription>
            </div>
            <SegmentedControl
              size="xs"
              options={CONTROL_SIZE_OPTIONS}
              value={controlSize()}
              onChange={setControlSize}
              aria-label="Form control size"
            />
          </CardHeader>
          <CardContent class="grid gap-5 md:grid-cols-2">
            <div class="flex flex-col gap-4">
              <Field
                size={controlSize()}
                label="Project Name"
                for="project-name"
                description="Inline Input and Button inherit Field size."
              >
                <div class="flex items-center gap-2">
                  <Input id="project-name" placeholder="my-solid-app" />
                  <Button variant="secondary">Check</Button>
                </div>
              </Field>
              <Field
                size={controlSize()}
                label="Rate Limit"
                for="rate-limit"
                description="Draft-buffered NumberInput."
              >
                <NumberInput
                  id="rate-limit"
                  value={limit()}
                  onValueChange={setLimit}
                  suffix="KB/s"
                />
              </Field>
              <Field
                size={controlSize()}
                label="Max Concurrency"
                for="max-concurrency"
                description="Clamped to 1–16 on blur (clampOnBlur)."
              >
                <NumberInput
                  id="max-concurrency"
                  value={concurrency()}
                  onValueChange={setConcurrency}
                  min={1}
                  max={16}
                  clampOnBlur
                  suffix="jobs"
                />
              </Field>
              <Field size={controlSize()} label="Notes" for="notes">
                <Textarea id="notes" rows={3} placeholder="Write notes here..." />
              </Field>
            </div>

            <div class="flex flex-col gap-4">
              <Field size={controlSize()} label="Select">
                <Select
                  options={FRAMEWORKS}
                  value={selected()}
                  onChange={setSelected}
                  placeholder="Pick a stack"
                  itemComponent={(props) => (
                    <SelectItem item={props.item}>{props.item.rawValue}</SelectItem>
                  )}
                >
                  <SelectTrigger>
                    <SelectValue<string>>{(state) => state.selectedOption()}</SelectValue>
                  </SelectTrigger>
                  <SelectContent />
                </Select>
              </Field>

              <Field
                size={controlSize()}
                label="SimpleSelect"
                for="deploy-region"
                description="Supports null unselected state so placeholder is shown."
              >
                <SimpleSelect
                  id="deploy-region"
                  options={REGION_OPTIONS}
                  value={region()}
                  onChange={setRegion}
                  placeholder="Choose a deployment region..."
                  aria-label="Deployment region"
                />
              </Field>

              <Field size={controlSize()} label="Combobox">
                <Combobox
                  options={FRAMEWORKS}
                  value={comboValue()}
                  onChange={setComboValue}
                  placeholder="Search stack..."
                  itemComponent={(props) => (
                    <ComboboxItem item={props.item}>{props.item.rawValue}</ComboboxItem>
                  )}
                >
                  <ComboboxControl>
                    <ComboboxInput />
                  </ComboboxControl>
                  <ComboboxContent />
                </Combobox>
              </Field>

              <Separator />

              <Field size={controlSize()} label="Preferences">
                <div class="flex flex-wrap items-center gap-6 pt-0.5">
                  <Checkbox
                    checked={checked()}
                    onChange={setChecked}
                    label="Enable notifications"
                  />
                  <Switch checked={enabled()} onChange={setEnabled} label="Auto sync" />
                </div>
              </Field>

              <Field
                size={controlSize()}
                label="Segmented Control"
                description="Inherits Field size; supports variable-width labels, fullWidth, and disabled items."
              >
                <div class="flex flex-col items-start gap-2.5">
                  <SegmentedControl
                    options={BILLING_CYCLE_OPTIONS}
                    value={billingCycle()}
                    onChange={setBillingCycle}
                    aria-label="Billing cycle"
                  />
                  <SegmentedControl
                    defaultValue="comfortable"
                    options={DENSITY_OPTIONS}
                    fullWidth
                    aria-label="Layout density"
                  />
                </div>
              </Field>
            </div>
          </CardContent>
        </Card>

        <div class="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Alerts</CardTitle>
              <CardDescription>
                Semantic callouts with accessible contrast in light and dark themes.
              </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-col gap-3">
              <Alert>
                <Info />
                <AlertTitle>Neutral status</AlertTitle>
                <AlertDescription>
                  General update rendered with role=&quot;status&quot; by default.
                </AlertDescription>
              </Alert>
              <Alert variant="info">
                <Info />
                <AlertTitle>Update available</AlertTitle>
                <AlertDescription>
                  Registry metadata was refreshed from the latest schema.
                </AlertDescription>
              </Alert>
              <Alert variant="success">
                <CircleCheck />
                <AlertTitle>Deployment succeeded</AlertTitle>
                <AlertDescription>All checks passed and assets are live.</AlertDescription>
              </Alert>
              <Alert variant="warning">
                <TriangleAlert />
                <AlertTitle>Approaching quota</AlertTitle>
                <AlertDescription>
                  Warning alerts announce immediately with role=&quot;alert&quot;.
                </AlertDescription>
              </Alert>
              <Alert variant="danger">
                <CircleAlert />
                <AlertTitle>Sync failed</AlertTitle>
                <AlertDescription>
                  Unable to reach the upstream endpoint. Verify credentials and retry.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skeleton</CardTitle>
              <CardDescription>
                Minimal loading placeholders respecting prefers-reduced-motion.
              </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-col gap-4">
              <div class="flex items-center gap-3">
                <Skeleton class="size-10 shrink-0 rounded-full" />
                <div class="flex flex-1 flex-col gap-2">
                  <Skeleton class="h-4 w-2/5" />
                  <Skeleton class="h-3 w-3/4" />
                </div>
              </div>
              <Skeleton class="h-24 w-full" />
              <div class="grid grid-cols-3 gap-2">
                <Skeleton class="h-8" />
                <Skeleton class="h-8" />
                <Skeleton class="h-8" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Tabs, Progress & Collapsible</CardTitle>
            </CardHeader>
            <CardContent class="flex flex-col gap-4">
              <Tabs defaultValue="overview">
                <TabsList size={controlSize()}>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="tokens">Tokens</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" class="text-sm text-ink-muted">
                  Tabs built on Kobalte with keyboard navigation and focus rings.
                </TabsContent>
                <TabsContent value="tokens" class="text-sm text-ink-muted">
                  Semantic tokens switch cleanly under [data-theme=&apos;dark&apos;].
                </TabsContent>
              </Tabs>

              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between text-xs text-ink-muted">
                  <span>Transfer Progress</span>
                  <span class="tabular-nums">{progress()}%</span>
                </div>
                <Progress size={controlSize()} value={progress()} tone="brand" />
                <div class="flex gap-2">
                  <Button
                    size="xs"
                    variant="secondary"
                    onClick={() => setProgress((p) => Math.max(0, p - 15))}
                  >
                    -15%
                  </Button>
                  <Button
                    size="xs"
                    variant="secondary"
                    onClick={() => setProgress((p) => Math.min(100, p + 15))}
                  >
                    +15%
                  </Button>
                </div>
              </div>

              <Collapsible>
                <CollapsibleTrigger class="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-medium text-ink hover:bg-surface-hover">
                  <span>Collapsible details</span>
                  <ChevronDown class="size-4 text-ink-subtle" />
                </CollapsibleTrigger>
                <CollapsibleContent class="pt-2 text-sm text-ink-muted">
                  Expandable section powered by @kobalte/core/collapsible.
                </CollapsibleContent>
              </Collapsible>
            </CardContent>
          </Card>

          <EmptyState
            icon={<Inbox />}
            title="No items yet"
            description="Drop this EmptyState block into tables, lists, or filtered views."
            action={
              <Button
                size="sm"
                onClick={() => showToast({ title: 'Created sample item', variant: 'success' })}
              >
                Create First Item
              </Button>
            }
          />
        </div>
      </main>
    </div>
  )
}
