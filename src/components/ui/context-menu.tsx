import * as ContextMenuPrimitive from '@kobalte/core/context-menu'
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

/**
 * Non-modal by default: a modal menu gives `<body>` `pointer-events: none`, so right-clicking
 * another trigger while a menu is open would only dismiss the open menu instead of opening the
 * one under the pointer.
 */
export function ContextMenu(props: ContextMenuPrimitive.ContextMenuRootProps) {
  return <ContextMenuPrimitive.Root modal={false} {...props} />
}

export const ContextMenuTrigger = ContextMenuPrimitive.Trigger
export const ContextMenuGroup = ContextMenuPrimitive.Group
export const ContextMenuSub = ContextMenuPrimitive.Sub

type ContentProps<T extends ValidComponent = 'div'> =
  ContextMenuPrimitive.ContextMenuContentProps<T> & {
    class?: string
    size?: ControlSize
    portalMount?: PortalMount
  }

export function ContextMenuContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ContentProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as ContentProps).size)
  const portalMount = usePortalMount(() => (props as ContentProps).portalMount)
  const rest = omit(props as ContentProps, 'class', 'size', 'portalMount')
  return (
    <ContextMenuPrimitive.Portal mount={portalMount()}>
      <ControlSizeContext value={inheritedSize}>
        <ContextMenuPrimitive.Content
          {...rest}
          class={cn('ui-menu', floatingSurfaceClass, props.class)}
        />
      </ControlSizeContext>
    </ContextMenuPrimitive.Portal>
  )
}

type ItemProps<T extends ValidComponent = 'div'> = ContextMenuPrimitive.ContextMenuItemProps<T> & {
  class?: string
  /** Destructive actions render in coral. */
  variant?: 'default' | 'danger'
  size?: ControlSize
}

export function ContextMenuItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ItemProps<T>>,
) {
  const size = useControlSize(() => (props as ItemProps).size)
  const rest = omit(props as ItemProps, 'class', 'variant', 'size')
  return (
    <ContextMenuPrimitive.Item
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
  ContextMenuPrimitive.ContextMenuCheckboxItemProps<T> & {
    class?: string
    children?: JSX.Element
    size?: ControlSize
  }

export function ContextMenuCheckboxItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CheckboxItemProps<T>>,
) {
  const size = useControlSize(() => (props as CheckboxItemProps).size)
  const rest = omit(props as CheckboxItemProps, 'class', 'children', 'size')
  return (
    <ContextMenuPrimitive.CheckboxItem
      {...rest}
      class={
        props.class
          ? cn(menuCheckboxItemClassesBySize[size()], props.class)
          : menuCheckboxItemClassesBySize[size()]
      }
    >
      <ContextMenuPrimitive.ItemIndicator
        class={`absolute flex text-brand ${menuCheckboxItemIndicatorClasses[size()]}`}
      >
        <Check />
      </ContextMenuPrimitive.ItemIndicator>
      {props.children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

type SeparatorProps<T extends ValidComponent = 'hr'> =
  ContextMenuPrimitive.ContextMenuSeparatorProps<T> & { class?: string }

export function ContextMenuSeparator<T extends ValidComponent = 'hr'>(
  props: PolymorphicProps<T, SeparatorProps<T>>,
) {
  const rest = omit(props as SeparatorProps, 'class')
  return <ContextMenuPrimitive.Separator {...rest} class={cn(menuSeparatorClass, props.class)} />
}

type GroupLabelProps<T extends ValidComponent = 'span'> =
  ContextMenuPrimitive.ContextMenuGroupLabelProps<T> & { class?: string }

export function ContextMenuGroupLabel<T extends ValidComponent = 'span'>(
  props: PolymorphicProps<T, GroupLabelProps<T>>,
) {
  const rest = omit(props as GroupLabelProps, 'class')
  return <ContextMenuPrimitive.GroupLabel {...rest} class={cn(menuLabelClass, props.class)} />
}

type SubTriggerProps<T extends ValidComponent = 'div'> =
  ContextMenuPrimitive.ContextMenuSubTriggerProps<T> & {
    class?: string
    children?: JSX.Element
    size?: ControlSize
  }

export function ContextMenuSubTrigger<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubTriggerProps<T>>,
) {
  const size = useControlSize(() => (props as SubTriggerProps).size)
  const rest = omit(props as SubTriggerProps, 'class', 'children', 'size')
  return (
    <ContextMenuPrimitive.SubTrigger
      {...rest}
      class={cn(optionRowClassesBySize[size()], 'data-[expanded]:bg-surface-hover', props.class)}
    >
      {props.children}
      <ChevronRight class="ml-auto text-ink-subtle" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

type SubContentProps<T extends ValidComponent = 'div'> =
  ContextMenuPrimitive.ContextMenuSubContentProps<T> & {
    class?: string
    size?: ControlSize
    portalMount?: PortalMount
  }

export function ContextMenuSubContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubContentProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as SubContentProps).size)
  const portalMount = usePortalMount(() => (props as SubContentProps).portalMount)
  const rest = omit(props as SubContentProps, 'class', 'size', 'portalMount')
  return (
    <ContextMenuPrimitive.Portal mount={portalMount()}>
      <ControlSizeContext value={inheritedSize}>
        <ContextMenuPrimitive.SubContent
          {...rest}
          class={cn('ui-menu', floatingSurfaceClass, props.class)}
        />
      </ControlSizeContext>
    </ContextMenuPrimitive.Portal>
  )
}

export function ContextMenuShortcut(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const rest = omit(props, 'class')
  return (
    <span {...rest} class={cn('ml-auto text-xs tracking-widest text-ink-subtle', props.class)} />
  )
}
