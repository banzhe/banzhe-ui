import * as ComboboxPrimitive from '@kobalte/core/combobox'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { Check, ChevronsUpDown } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputBaseClass } from '@/components/ui/input'
import {
  type ControlSize,
  ControlSizeContext,
  DEFAULT_CONTROL_SIZE,
  floatingSurfaceClass,
  optionItemClassesBySize,
  optionItemIndicatorClasses,
  type PortalMount,
  useControlSize,
  useInheritedControlSize,
  usePortalMount,
} from '@/components/ui/styles'

const CONTROL_BASE_CLASS = 'flex items-center focus-within:border-brand focus-within:shadow-focus'

const CONTROL_CLASSES_BY_SIZE: Record<ControlSize, string> = {
  xs: cn(inputBaseClass, 'h-7 pl-2 pr-0.5 text-xs gap-1', CONTROL_BASE_CLASS),
  sm: cn(inputBaseClass, 'h-8 pl-2.5 pr-1 text-sm gap-1', CONTROL_BASE_CLASS),
  md: cn(inputBaseClass, 'h-9 pl-3 pr-1 text-sm gap-1', CONTROL_BASE_CLASS),
  lg: cn(inputBaseClass, 'h-11 pl-3.5 pr-1.5 text-base gap-1.5', CONTROL_BASE_CLASS),
}

const TOGGLE_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'size-6 [&_svg]:size-3.5',
  sm: 'size-6 [&_svg]:size-4',
  md: 'size-7 [&_svg]:size-4',
  lg: 'size-8 [&_svg]:size-5',
}

const INPUT_TEXT_CLASSES: Record<ControlSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-sm',
  lg: 'text-base',
}

export const Combobox = ComboboxPrimitive.Root
export const ComboboxHiddenSelect = ComboboxPrimitive.HiddenSelect

type ComboboxControlProps<T extends ValidComponent = 'div'> =
  ComboboxPrimitive.ComboboxControlProps<T> & {
    class?: string
    children?: JSX.Element
    /** Accessible label for the dropdown toggle button (defaults to "Toggle options"). */
    toggleLabel?: string
    size?: ControlSize
  }

/** Input + toggle button pair; place a `ComboboxInput` inside. */
export function ComboboxControl<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ComboboxControlProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as ComboboxControlProps).size)
  const size = (): ControlSize => inheritedSize() ?? DEFAULT_CONTROL_SIZE
  const rest = omit(props as ComboboxControlProps, 'class', 'children', 'toggleLabel', 'size')
  return (
    <ControlSizeContext value={inheritedSize}>
      <ComboboxPrimitive.Control
        {...rest}
        class={
          props.class
            ? cn(CONTROL_CLASSES_BY_SIZE[size()], props.class)
            : CONTROL_CLASSES_BY_SIZE[size()]
        }
      >
        {props.children}
        <ComboboxPrimitive.Trigger
          aria-label={props.toggleLabel ?? 'Toggle options'}
          class={`flex shrink-0 cursor-pointer select-none items-center justify-center rounded-md text-ink-subtle hover:bg-surface-hover ${TOGGLE_SIZE_CLASSES[size()]}`}
        >
          <ComboboxPrimitive.Icon class="flex">
            <ChevronsUpDown />
          </ComboboxPrimitive.Icon>
        </ComboboxPrimitive.Trigger>
      </ComboboxPrimitive.Control>
    </ControlSizeContext>
  )
}

type ComboboxInputProps<T extends ValidComponent = 'input'> =
  ComboboxPrimitive.ComboboxInputProps<T> & { class?: string; size?: ControlSize }

export function ComboboxInput<T extends ValidComponent = 'input'>(
  props: PolymorphicProps<T, ComboboxInputProps<T>>,
) {
  const size = useControlSize(() => (props as ComboboxInputProps).size)
  const rest = omit(props as ComboboxInputProps, 'class', 'size')
  return (
    <ComboboxPrimitive.Input
      {...rest}
      class={cn(
        'h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-subtle',
        INPUT_TEXT_CLASSES[size()],
        props.class,
      )}
    />
  )
}

type ComboboxContentProps<T extends ValidComponent = 'div'> =
  ComboboxPrimitive.ComboboxContentProps<T> & {
    class?: string
    size?: ControlSize
    portalMount?: PortalMount
  }

export function ComboboxContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ComboboxContentProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as ComboboxContentProps).size)
  const portalMount = usePortalMount(() => (props as ComboboxContentProps).portalMount)
  const rest = omit(props as ComboboxContentProps, 'class', 'size', 'portalMount')
  return (
    <ComboboxPrimitive.Portal mount={portalMount()}>
      <ControlSizeContext value={inheritedSize}>
        <ComboboxPrimitive.Content
          {...rest}
          class={cn('ui-listbox', floatingSurfaceClass, props.class)}
        >
          <ComboboxPrimitive.Listbox class="max-h-72 overflow-y-auto outline-none" />
        </ComboboxPrimitive.Content>
      </ControlSizeContext>
    </ComboboxPrimitive.Portal>
  )
}

type ComboboxItemProps<T extends ValidComponent = 'li'> = ComboboxPrimitive.ComboboxItemProps<T> & {
  class?: string
  children?: JSX.Element
  size?: ControlSize
}

export function ComboboxItem<T extends ValidComponent = 'li'>(
  props: PolymorphicProps<T, ComboboxItemProps<T>>,
) {
  const size = useControlSize(() => (props as ComboboxItemProps).size)
  const rest = omit(props as ComboboxItemProps, 'class', 'children', 'size')
  return (
    <ComboboxPrimitive.Item
      {...rest}
      class={
        props.class
          ? cn(optionItemClassesBySize[size()], props.class)
          : optionItemClassesBySize[size()]
      }
    >
      <ComboboxPrimitive.ItemLabel class="min-w-0 flex-1 truncate">
        {props.children}
      </ComboboxPrimitive.ItemLabel>
      <ComboboxPrimitive.ItemIndicator
        class={`absolute flex text-brand ${optionItemIndicatorClasses[size()]}`}
      >
        <Check />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}
