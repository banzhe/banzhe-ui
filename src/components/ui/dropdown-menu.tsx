import * as DropdownMenuPrimitive from '@kobalte/core/dropdown-menu'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { Check, ChevronRight } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import {
  type ControlSize,
  ControlSizeContext,
  floatingSurfaceClass,
  menuCheckboxItemClassesBySize,
  menuCheckboxItemIndicatorClasses,
  menuLabelClass,
  menuSeparatorClass,
  optionRowClassesBySize,
  type PortalMount,
  useControlSize,
  useInheritedControlSize,
  usePortalMount,
} from '@/components/ui/styles'

export const DropdownMenu = DropdownMenuPrimitive.Root
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger
export const DropdownMenuGroup = DropdownMenuPrimitive.Group
export const DropdownMenuSub = DropdownMenuPrimitive.Sub

type ContentProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuContentProps<T> & {
    class?: string
    size?: ControlSize
    portalMount?: PortalMount
  }

export function DropdownMenuContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ContentProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as ContentProps).size)
  const portalMount = usePortalMount(() => (props as ContentProps).portalMount)
  const rest = omit(props as ContentProps, 'class', 'size', 'portalMount')
  return (
    <DropdownMenuPrimitive.Portal mount={portalMount()}>
      <ControlSizeContext value={inheritedSize}>
        <DropdownMenuPrimitive.Content
          {...rest}
          class={cn('ui-menu', floatingSurfaceClass, props.class)}
        />
      </ControlSizeContext>
    </DropdownMenuPrimitive.Portal>
  )
}

type ItemProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuItemProps<T> & {
    class?: string
    /** Destructive actions render in coral. */
    variant?: 'default' | 'danger'
    size?: ControlSize
  }

export function DropdownMenuItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ItemProps<T>>,
) {
  const size = useControlSize(() => (props as ItemProps).size)
  const rest = omit(props as ItemProps, 'class', 'variant', 'size')
  return (
    <DropdownMenuPrimitive.Item
      {...rest}
      class={
        props.variant === 'danger' || props.class
          ? cn(
              optionRowClassesBySize[size()],
              props.variant === 'danger' &&
                'text-coral data-[highlighted]:bg-coral-soft data-[highlighted]:text-coral',
              props.class,
            )
          : optionRowClassesBySize[size()]
      }
    />
  )
}

type CheckboxItemProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuCheckboxItemProps<T> & {
    class?: string
    children?: JSX.Element
    size?: ControlSize
  }

export function DropdownMenuCheckboxItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CheckboxItemProps<T>>,
) {
  const size = useControlSize(() => (props as CheckboxItemProps).size)
  const rest = omit(props as CheckboxItemProps, 'class', 'children', 'size')
  return (
    <DropdownMenuPrimitive.CheckboxItem
      {...rest}
      class={
        props.class
          ? cn(menuCheckboxItemClassesBySize[size()], props.class)
          : menuCheckboxItemClassesBySize[size()]
      }
    >
      <DropdownMenuPrimitive.ItemIndicator
        class={`absolute flex text-brand ${menuCheckboxItemIndicatorClasses[size()]}`}
      >
        <Check />
      </DropdownMenuPrimitive.ItemIndicator>
      {props.children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

type SeparatorProps<T extends ValidComponent = 'hr'> =
  DropdownMenuPrimitive.DropdownMenuSeparatorProps<T> & { class?: string }

export function DropdownMenuSeparator<T extends ValidComponent = 'hr'>(
  props: PolymorphicProps<T, SeparatorProps<T>>,
) {
  const rest = omit(props as SeparatorProps, 'class')
  return <DropdownMenuPrimitive.Separator {...rest} class={cn(menuSeparatorClass, props.class)} />
}

type GroupLabelProps<T extends ValidComponent = 'span'> =
  DropdownMenuPrimitive.DropdownMenuGroupLabelProps<T> & { class?: string }

export function DropdownMenuGroupLabel<T extends ValidComponent = 'span'>(
  props: PolymorphicProps<T, GroupLabelProps<T>>,
) {
  const rest = omit(props as GroupLabelProps, 'class')
  return <DropdownMenuPrimitive.GroupLabel {...rest} class={cn(menuLabelClass, props.class)} />
}

type SubTriggerProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuSubTriggerProps<T> & {
    class?: string
    children?: JSX.Element
    size?: ControlSize
  }

export function DropdownMenuSubTrigger<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubTriggerProps<T>>,
) {
  const size = useControlSize(() => (props as SubTriggerProps).size)
  const rest = omit(props as SubTriggerProps, 'class', 'children', 'size')
  return (
    <DropdownMenuPrimitive.SubTrigger
      {...rest}
      class={cn(optionRowClassesBySize[size()], 'data-[expanded]:bg-surface-hover', props.class)}
    >
      {props.children}
      <ChevronRight class="ml-auto text-ink-subtle" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

type SubContentProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuSubContentProps<T> & {
    class?: string
    size?: ControlSize
    portalMount?: PortalMount
  }

export function DropdownMenuSubContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubContentProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as SubContentProps).size)
  const portalMount = usePortalMount(() => (props as SubContentProps).portalMount)
  const rest = omit(props as SubContentProps, 'class', 'size', 'portalMount')
  return (
    <DropdownMenuPrimitive.Portal mount={portalMount()}>
      <ControlSizeContext value={inheritedSize}>
        <DropdownMenuPrimitive.SubContent
          {...rest}
          class={cn('ui-menu', floatingSurfaceClass, props.class)}
        />
      </ControlSizeContext>
    </DropdownMenuPrimitive.Portal>
  )
}

export function DropdownMenuShortcut(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const rest = omit(props, 'class')
  return (
    <span {...rest} class={cn('ml-auto text-xs tracking-widest text-ink-subtle', props.class)} />
  )
}
