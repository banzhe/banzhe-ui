import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as SelectPrimitive from '@kobalte/core/select'
import { Check, ChevronDown } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputClassesBySize } from '@/components/ui/input'
import {
  type ControlSize,
  ControlSizeContext,
  floatingSurfaceClass,
  optionItemClassesBySize,
  optionItemIndicatorClasses,
  type PortalMount,
  useControlSize,
  useInheritedControlSize,
  usePortalMount,
} from '@/components/ui/styles'

const TRIGGER_BASE_CLASS =
  'flex cursor-pointer select-none items-center justify-between text-left data-[placeholder-shown]:text-ink-subtle'

const TRIGGER_CLASSES_BY_SIZE: Record<ControlSize, string> = {
  xs: `${inputClassesBySize.xs} gap-1.5 ${TRIGGER_BASE_CLASS}`,
  sm: `${inputClassesBySize.sm} gap-1.5 ${TRIGGER_BASE_CLASS}`,
  md: `${inputClassesBySize.md} gap-2 ${TRIGGER_BASE_CLASS}`,
  lg: `${inputClassesBySize.lg} gap-2 ${TRIGGER_BASE_CLASS}`,
}

const TRIGGER_ICON_CLASSES: Record<ControlSize, string> = {
  xs: '[&_svg]:size-3.5',
  sm: '[&_svg]:size-4',
  md: '[&_svg]:size-4',
  lg: '[&_svg]:size-5',
}

const LABEL_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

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
  SelectPrimitive.SelectTriggerProps<T> & {
    class?: string
    children?: JSX.Element
    size?: ControlSize
  }

export function SelectTrigger<T extends ValidComponent = 'button'>(
  props: PolymorphicProps<T, SelectTriggerProps<T>>,
) {
  const size = useControlSize(() => (props as SelectTriggerProps).size)
  const rest = omit(props as SelectTriggerProps, 'class', 'children', 'size')
  return (
    <SelectPrimitive.Trigger
      {...rest}
      class={
        props.class
          ? cn(TRIGGER_CLASSES_BY_SIZE[size()], props.class)
          : TRIGGER_CLASSES_BY_SIZE[size()]
      }
    >
      <span class="min-w-0 flex-1 truncate">{props.children}</span>
      <SelectPrimitive.Icon
        class={`flex text-ink-subtle transition-transform data-[expanded]:rotate-180 ${TRIGGER_ICON_CLASSES[size()]}`}
      >
        <ChevronDown />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

type SelectContentProps<T extends ValidComponent = 'div'> =
  SelectPrimitive.SelectContentProps<T> & {
    class?: string
    children?: JSX.Element
    size?: ControlSize
    portalMount?: PortalMount
  }

export function SelectContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SelectContentProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as SelectContentProps).size)
  const portalMount = usePortalMount(() => (props as SelectContentProps).portalMount)
  const rest = omit(props as SelectContentProps, 'class', 'children', 'size', 'portalMount')
  return (
    <SelectPrimitive.Portal mount={portalMount()}>
      <ControlSizeContext value={inheritedSize}>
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
      </ControlSizeContext>
    </SelectPrimitive.Portal>
  )
}

type SelectItemProps<T extends ValidComponent = 'li'> = SelectPrimitive.SelectItemProps<T> & {
  class?: string
  children?: JSX.Element
  size?: ControlSize
}

export function SelectItem<T extends ValidComponent = 'li'>(
  props: PolymorphicProps<T, SelectItemProps<T>>,
) {
  const size = useControlSize(() => (props as SelectItemProps).size)
  const rest = omit(props as SelectItemProps, 'class', 'children', 'size')
  return (
    <SelectPrimitive.Item
      {...rest}
      class={
        props.class
          ? cn(optionItemClassesBySize[size()], props.class)
          : optionItemClassesBySize[size()]
      }
    >
      <SelectPrimitive.ItemLabel class="min-w-0 flex-1 truncate">
        {props.children}
      </SelectPrimitive.ItemLabel>
      <SelectPrimitive.ItemIndicator
        class={`absolute flex text-brand ${optionItemIndicatorClasses[size()]}`}
      >
        <Check />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

type SelectLabelProps<T extends ValidComponent = 'span'> = SelectPrimitive.SelectLabelProps<T> & {
  class?: string
  size?: ControlSize
}

export function SelectLabel<T extends ValidComponent = 'span'>(
  props: PolymorphicProps<T, SelectLabelProps<T>>,
) {
  const size = useControlSize(() => (props as SelectLabelProps).size)
  const rest = omit(props as SelectLabelProps, 'class', 'size')
  return (
    <SelectPrimitive.Label
      {...rest}
      class={cn('font-medium text-ink', LABEL_SIZE_CLASSES[size()], props.class)}
    />
  )
}

export interface SelectOption<T extends string = string> {
  label: string
  value: T
  disabled?: boolean
}

export interface SimpleSelectProps<T extends string = string> {
  options: readonly SelectOption<T>[]
  value?: T | null
  onChange?: (value: T) => void
  placeholder?: string
  disabled?: boolean
  id?: string
  size?: ControlSize
  class?: string
  triggerClass?: string
  contentClass?: string
  portalMount?: PortalMount
  'aria-label'?: string
}

/** Convenience wrapper over `Select` for simple `{ label, value }` option lists. */
export function SimpleSelect<T extends string = string>(props: SimpleSelectProps<T>) {
  const triggerRest = omit(
    props,
    'options',
    'value',
    'onChange',
    'placeholder',
    'disabled',
    'size',
    'class',
    'triggerClass',
    'contentClass',
    'portalMount',
  )
  const selectedOption = () => {
    if (!('value' in props)) return undefined
    if (props.value == null) return null
    return props.options.find((option) => option.value === props.value) ?? null
  }

  return (
    <Select<SelectOption<T>>
      class={props.class}
      disabled={props.disabled}
      itemComponent={(itemProps) => (
        <SelectItem item={itemProps.item} size={props.size}>
          {itemProps.item.rawValue.label}
        </SelectItem>
      )}
      onChange={(option) => {
        if (option) {
          props.onChange?.(option.value)
        }
      }}
      optionDisabled="disabled"
      optionTextValue="label"
      optionValue="value"
      options={props.options as SelectOption<T>[]}
      placeholder={props.placeholder}
      value={selectedOption()}
    >
      <SelectTrigger {...triggerRest} class={props.triggerClass} size={props.size}>
        <SelectValue<SelectOption<T>>>{(state) => state.selectedOption()?.label}</SelectValue>
      </SelectTrigger>
      <SelectContent class={props.contentClass} size={props.size} portalMount={props.portalMount} />
    </Select>
  )
}
