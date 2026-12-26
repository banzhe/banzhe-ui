import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as SelectPrimitive from '@kobalte/core/select'
import { Check, ChevronDown } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputBaseClass } from '@/components/ui/input'
import { floatingSurfaceClass, optionRowClass } from '@/components/ui/styles'

export const Select = SelectPrimitive.Root
export const SelectValue = SelectPrimitive.Value

type SelectSectionProps<T extends ValidComponent = 'li'> = SelectPrimitive.SelectSectionProps<T> & {
  class?: string
}

export function SelectSection<T extends ValidComponent = 'li'>(
  props: PolymorphicProps<T, SelectSectionProps<T>>,
) {
  const rest = omit(props as SelectSectionProps, 'class')
  return (
    <SelectPrimitive.Section
      {...rest}
      class={cn(
        'px-2.5 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-ink-subtle uppercase select-none',
        props.class,
      )}
    />
  )
}

type SelectTriggerProps<T extends ValidComponent = 'button'> =
  SelectPrimitive.SelectTriggerProps<T> & { class?: string; children?: JSX.Element }

export function SelectTrigger<T extends ValidComponent = 'button'>(
  props: PolymorphicProps<T, SelectTriggerProps<T>>,
) {
  const rest = omit(props as SelectTriggerProps, 'class', 'children')
  return (
    <SelectPrimitive.Trigger
      {...rest}
      class={cn(
        inputBaseClass,
        'flex h-9 cursor-pointer select-none items-center justify-between gap-2 text-left data-[placeholder-shown]:text-ink-subtle',
        props.class,
      )}
    >
      <span class="min-w-0 flex-1 truncate">{props.children}</span>
      <SelectPrimitive.Icon class="flex text-ink-subtle transition-transform data-[expanded]:rotate-180 [&_svg]:size-4">
        <ChevronDown />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

type SelectContentProps<T extends ValidComponent = 'div'> =
  SelectPrimitive.SelectContentProps<T> & {
    class?: string
    children?: JSX.Element
  }

export function SelectContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SelectContentProps<T>>,
) {
  const rest = omit(props as SelectContentProps, 'class', 'children')
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        {...rest}
        class={cn(
          'ui-listbox',
          floatingSurfaceClass,
          // Select defaults to `sameWidth`; pin every edge so the popup can never
          // measure wider or narrower than its trigger in Chromium.
          'w-[var(--kb-popper-anchor-width)] min-w-[var(--kb-popper-anchor-width)] max-w-[var(--kb-popper-anchor-width)]',
          props.class,
        )}
      >
        {props.children ?? (
          <SelectPrimitive.Listbox class="max-h-72 overflow-y-auto outline-none" />
        )}
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

type SelectItemProps<T extends ValidComponent = 'li'> = SelectPrimitive.SelectItemProps<T> & {
  class?: string
  children?: JSX.Element
}

export function SelectItem<T extends ValidComponent = 'li'>(
  props: PolymorphicProps<T, SelectItemProps<T>>,
) {
  const rest = omit(props as SelectItemProps, 'class', 'children')
  return (
    <SelectPrimitive.Item {...rest} class={cn(optionRowClass, 'pr-8', props.class)}>
      <SelectPrimitive.ItemLabel class="min-w-0 flex-1 truncate">
        {props.children}
      </SelectPrimitive.ItemLabel>
      <SelectPrimitive.ItemIndicator class="absolute right-2.5 flex text-brand">
        <Check />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

type SelectLabelProps<T extends ValidComponent = 'span'> = SelectPrimitive.SelectLabelProps<T> & {
  class?: string
}

export function SelectLabel<T extends ValidComponent = 'span'>(
  props: PolymorphicProps<T, SelectLabelProps<T>>,
) {
  const rest = omit(props as SelectLabelProps, 'class')
  return <SelectPrimitive.Label {...rest} class={cn('text-sm font-medium text-ink', props.class)} />
}
