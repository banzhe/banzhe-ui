import { createContext, createMemo, useContext } from 'solid-js'
import { cn } from '@/lib/cn'

export type ControlSize = 'xs' | 'sm' | 'md' | 'lg'

export const DEFAULT_CONTROL_SIZE: ControlSize = 'md'

const CONTROL_SIZES: readonly ControlSize[] = ['xs', 'sm', 'md', 'lg']

/**
 * Optional ancestor size provider. Holds an accessor so reactive `size` props propagate
 * without reading props in the provider body.
 */
export const ControlSizeContext = createContext<(() => ControlSize | undefined) | null>(null)

/**
 * Returns a memoized accessor for the explicit `size` prop, falling back to ancestor context.
 * Pass it to `<ControlSizeContext value={...}>`.
 */
export function useInheritedControlSize(
  propSize: () => ControlSize | undefined,
): () => ControlSize | undefined {
  const parent = useContext(ControlSizeContext)
  return createMemo(() => propSize() ?? parent?.())
}

/**
 * Returns a memoized `ControlSize`, preferring the explicit prop, then ancestor context, then `'md'`.
 * Call the accessor inside JSX or a reactive scope.
 */
export function useControlSize(propSize: () => ControlSize | undefined): () => ControlSize {
  const inherited = useInheritedControlSize(propSize)
  return createMemo(() => inherited() ?? DEFAULT_CONTROL_SIZE)
}

export type PortalMount = Element | ShadowRoot

/**
 * Optional ancestor portal mount provider. Pass an accessor with
 * `<PortalMountContext value={() => container}>` so reactive targets propagate
 * without reading props in the provider body.
 */
export const PortalMountContext = createContext<(() => PortalMount | undefined) | null>(null)

/**
 * Returns a memoized accessor for an explicit `portalMount` prop, falling back to ancestor context.
 * Call the accessor inside JSX, such as `<Portal mount={portalMount()}>`.
 */
export function usePortalMount(
  propMount?: () => PortalMount | undefined,
): () => PortalMount | undefined {
  const inherited = useContext(PortalMountContext)
  return createMemo(() => propMount?.() ?? inherited?.())
}

export const controlSizeClasses: Record<ControlSize, string> = {
  xs: 'h-7 px-2 text-xs',
  sm: 'h-8 px-2.5 text-sm',
  md: 'h-9 px-3 text-sm',
  lg: 'h-11 px-3.5 text-base',
}

export const floatingSurfaceClass =
  'z-50 min-w-[8rem] overflow-hidden rounded-xl border border-border bg-surface p-1 text-ink shadow-popover focus:outline-none'

export const optionRowClass = cn(
  'relative flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none',
  'data-[highlighted]:bg-brand-soft data-[highlighted]:text-brand-hover',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
)

export const optionRowSizeClasses: Record<ControlSize, string> = {
  xs: 'gap-1.5 px-2 py-1 text-xs [&_svg]:size-3.5',
  sm: 'gap-1.5 px-2 py-1 text-sm [&_svg]:size-4',
  md: 'gap-2 px-2.5 py-1.5 text-sm [&_svg]:size-4',
  lg: 'gap-2.5 px-3 py-2 text-base [&_svg]:size-5',
}

function buildSizeMap(builder: (size: ControlSize) => string): Record<ControlSize, string> {
  const map = {} as Record<ControlSize, string>
  for (const s of CONTROL_SIZES) map[s] = builder(s)
  return map
}

export const optionRowClassesBySize: Record<ControlSize, string> = buildSizeMap((s) =>
  cn(optionRowClass, optionRowSizeClasses[s]),
)

const OPTION_ITEM_RIGHT_PADDING: Record<ControlSize, string> = {
  xs: 'pr-7',
  sm: 'pr-7',
  md: 'pr-8',
  lg: 'pr-9',
}

export const optionItemClassesBySize: Record<ControlSize, string> = buildSizeMap((s) =>
  cn(optionRowClassesBySize[s], OPTION_ITEM_RIGHT_PADDING[s]),
)

export const optionItemIndicatorClasses: Record<ControlSize, string> = {
  xs: 'right-2',
  sm: 'right-2',
  md: 'right-2.5',
  lg: 'right-3',
}

const MENU_CHECKBOX_LEFT_PADDING: Record<ControlSize, string> = {
  xs: 'pl-7',
  sm: 'pl-7',
  md: 'pl-8',
  lg: 'pl-9',
}

export const menuCheckboxItemClassesBySize: Record<ControlSize, string> = buildSizeMap((s) =>
  cn(optionRowClassesBySize[s], MENU_CHECKBOX_LEFT_PADDING[s]),
)

export const menuCheckboxItemIndicatorClasses: Record<ControlSize, string> = {
  xs: 'left-2',
  sm: 'left-2',
  md: 'left-2.5',
  lg: 'left-3',
}

export const menuSeparatorClass = '-mx-1 my-1 h-px border-none bg-border'

export const menuLabelClass =
  'px-2.5 py-1.5 text-xs font-semibold tracking-wide text-ink-subtle uppercase select-none'
