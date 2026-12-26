import * as ContextMenuPrimitive from '@kobalte/core/context-menu'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { Check, ChevronRight } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import {
  floatingSurfaceClass,
  menuLabelClass,
  menuSeparatorClass,
  optionRowClass,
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
  ContextMenuPrimitive.ContextMenuContentProps<T> & { class?: string }

export function ContextMenuContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ContentProps<T>>,
) {
  const rest = omit(props as ContentProps, 'class')
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        {...rest}
        class={cn('ui-menu', floatingSurfaceClass, props.class)}
      />
    </ContextMenuPrimitive.Portal>
  )
}

type ItemProps<T extends ValidComponent = 'div'> = ContextMenuPrimitive.ContextMenuItemProps<T> & {
  class?: string
  /** Destructive actions render in coral. */
  variant?: 'default' | 'danger'
}

export function ContextMenuItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ItemProps<T>>,
) {
  const rest = omit(props as ItemProps, 'class', 'variant')
  return (
    <ContextMenuPrimitive.Item
      {...rest}
      class={cn(
        optionRowClass,
        props.variant === 'danger' &&
          'text-coral data-[highlighted]:bg-coral-soft data-[highlighted]:text-coral',
        props.class,
      )}
    />
  )
}

type CheckboxItemProps<T extends ValidComponent = 'div'> =
  ContextMenuPrimitive.ContextMenuCheckboxItemProps<T> & { class?: string; children?: JSX.Element }

export function ContextMenuCheckboxItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CheckboxItemProps<T>>,
) {
  const rest = omit(props as CheckboxItemProps, 'class', 'children')
  return (
    <ContextMenuPrimitive.CheckboxItem {...rest} class={cn(optionRowClass, 'pl-8', props.class)}>
      <ContextMenuPrimitive.ItemIndicator class="absolute left-2.5 flex text-brand">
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
  ContextMenuPrimitive.ContextMenuSubTriggerProps<T> & { class?: string; children?: JSX.Element }

export function ContextMenuSubTrigger<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubTriggerProps<T>>,
) {
  const rest = omit(props as SubTriggerProps, 'class', 'children')
  return (
    <ContextMenuPrimitive.SubTrigger
      {...rest}
      class={cn(optionRowClass, 'data-[expanded]:bg-surface-hover', props.class)}
    >
      {props.children}
      <ChevronRight class="ml-auto text-ink-subtle" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

type SubContentProps<T extends ValidComponent = 'div'> =
  ContextMenuPrimitive.ContextMenuSubContentProps<T> & { class?: string }

export function ContextMenuSubContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubContentProps<T>>,
) {
  const rest = omit(props as SubContentProps, 'class')
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.SubContent
        {...rest}
        class={cn('ui-menu', floatingSurfaceClass, props.class)}
      />
    </ContextMenuPrimitive.Portal>
  )
}

export function ContextMenuShortcut(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const rest = omit(props, 'class')
  return (
    <span {...rest} class={cn('ml-auto text-xs tracking-widest text-ink-subtle', props.class)} />
  )
}
