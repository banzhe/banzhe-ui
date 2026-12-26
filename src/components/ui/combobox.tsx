import * as ComboboxPrimitive from '@kobalte/core/combobox'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { Check, ChevronsUpDown } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputBaseClass } from '@/components/ui/input'
import { floatingSurfaceClass, optionRowClass } from '@/components/ui/styles'

export const Combobox = ComboboxPrimitive.Root
export const ComboboxHiddenSelect = ComboboxPrimitive.HiddenSelect

type ComboboxControlProps<T extends ValidComponent = 'div'> =
  ComboboxPrimitive.ComboboxControlProps<T> & {
    class?: string
    children?: JSX.Element
    /** Accessible label for the dropdown toggle button (defaults to "Toggle options"). */
    toggleLabel?: string
  }

/** Input + toggle button pair; place a `ComboboxInput` inside. */
export function ComboboxControl<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ComboboxControlProps<T>>,
) {
  const rest = omit(props as ComboboxControlProps, 'class', 'children', 'toggleLabel')
  return (
    <ComboboxPrimitive.Control
      {...rest}
      class={cn(
        inputBaseClass,
        'flex h-9 items-center gap-1 pr-1 focus-within:border-brand focus-within:shadow-focus',
        props.class,
      )}
    >
      {props.children}
      <ComboboxPrimitive.Trigger
        aria-label={props.toggleLabel ?? 'Toggle options'}
        class="flex size-7 shrink-0 cursor-pointer select-none items-center justify-center rounded-md text-ink-subtle hover:bg-surface-hover [&_svg]:size-4"
      >
        <ComboboxPrimitive.Icon class="flex">
          <ChevronsUpDown />
        </ComboboxPrimitive.Icon>
      </ComboboxPrimitive.Trigger>
    </ComboboxPrimitive.Control>
  )
}

type ComboboxInputProps<T extends ValidComponent = 'input'> =
  ComboboxPrimitive.ComboboxInputProps<T> & { class?: string }

export function ComboboxInput<T extends ValidComponent = 'input'>(
  props: PolymorphicProps<T, ComboboxInputProps<T>>,
) {
  const rest = omit(props as ComboboxInputProps, 'class')
  return (
    <ComboboxPrimitive.Input
      {...rest}
      class={cn(
        'h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-subtle',
        props.class,
      )}
    />
  )
}

type ComboboxContentProps<T extends ValidComponent = 'div'> =
  ComboboxPrimitive.ComboboxContentProps<T> & { class?: string }

export function ComboboxContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ComboboxContentProps<T>>,
) {
  const rest = omit(props as ComboboxContentProps, 'class')
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Content
        {...rest}
        class={cn('ui-listbox', floatingSurfaceClass, props.class)}
      >
        <ComboboxPrimitive.Listbox class="max-h-72 overflow-y-auto outline-none" />
      </ComboboxPrimitive.Content>
    </ComboboxPrimitive.Portal>
  )
}

type ComboboxItemProps<T extends ValidComponent = 'li'> = ComboboxPrimitive.ComboboxItemProps<T> & {
  class?: string
  children?: JSX.Element
}

export function ComboboxItem<T extends ValidComponent = 'li'>(
  props: PolymorphicProps<T, ComboboxItemProps<T>>,
) {
  const rest = omit(props as ComboboxItemProps, 'class', 'children')
  return (
    <ComboboxPrimitive.Item {...rest} class={cn(optionRowClass, 'pr-8', props.class)}>
      <ComboboxPrimitive.ItemLabel class="min-w-0 flex-1 truncate">
        {props.children}
      </ComboboxPrimitive.ItemLabel>
      <ComboboxPrimitive.ItemIndicator class="absolute right-2.5 flex text-brand">
        <Check />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}
