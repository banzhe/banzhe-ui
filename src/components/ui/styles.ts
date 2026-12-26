import { cn } from '@/lib/cn'

/** Floating surface shared by listboxes, menus, and popovers. */
export const floatingSurfaceClass =
  'z-50 min-w-[8rem] overflow-hidden rounded-xl border border-border bg-surface p-1 text-ink shadow-popover focus:outline-none'

/** Row style shared by select/combobox options and menu items (Kobalte data attributes). */
export const optionRowClass = cn(
  'relative flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none',
  'data-[highlighted]:bg-brand-soft data-[highlighted]:text-brand-hover',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
)

export const menuSeparatorClass = '-mx-1 my-1 h-px border-none bg-border'

export const menuLabelClass =
  'px-2.5 py-1.5 text-xs font-semibold tracking-wide text-ink-subtle uppercase select-none'
