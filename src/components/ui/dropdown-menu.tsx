import * as DropdownMenuPrimitive from '@kobalte/core/dropdown-menu'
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

export const DropdownMenu = DropdownMenuPrimitive.Root
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger
export const DropdownMenuGroup = DropdownMenuPrimitive.Group
export const DropdownMenuSub = DropdownMenuPrimitive.Sub

type ContentProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuContentProps<T> & { class?: string }

export function DropdownMenuContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ContentProps<T>>,
) {
  const rest = omit(props as ContentProps, 'class')
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        {...rest}
        class={cn('ui-menu', floatingSurfaceClass, props.class)}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

type ItemProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuItemProps<T> & {
    class?: string
    /** Destructive actions render in coral. */
    variant?: 'default' | 'danger'
  }

export function DropdownMenuItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ItemProps<T>>,
) {
  const rest = omit(props as ItemProps, 'class', 'variant')
  return (
    <DropdownMenuPrimitive.Item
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
  DropdownMenuPrimitive.DropdownMenuCheckboxItemProps<T> & {
    class?: string
    children?: JSX.Element
  }

export function DropdownMenuCheckboxItem<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CheckboxItemProps<T>>,
) {
  const rest = omit(props as CheckboxItemProps, 'class', 'children')
  return (
    <DropdownMenuPrimitive.CheckboxItem {...rest} class={cn(optionRowClass, 'pl-8', props.class)}>
      <DropdownMenuPrimitive.ItemIndicator class="absolute left-2.5 flex text-brand">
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
  DropdownMenuPrimitive.DropdownMenuSubTriggerProps<T> & { class?: string; children?: JSX.Element }

export function DropdownMenuSubTrigger<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubTriggerProps<T>>,
) {
  const rest = omit(props as SubTriggerProps, 'class', 'children')
  return (
    <DropdownMenuPrimitive.SubTrigger
      {...rest}
      class={cn(optionRowClass, 'data-[expanded]:bg-surface-hover', props.class)}
    >
      {props.children}
      <ChevronRight class="ml-auto text-ink-subtle" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

type SubContentProps<T extends ValidComponent = 'div'> =
  DropdownMenuPrimitive.DropdownMenuSubContentProps<T> & { class?: string }

export function DropdownMenuSubContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SubContentProps<T>>,
) {
  const rest = omit(props as SubContentProps, 'class')
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.SubContent
        {...rest}
        class={cn('ui-menu', floatingSurfaceClass, props.class)}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

export function DropdownMenuShortcut(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const rest = omit(props, 'class')
  return (
    <span {...rest} class={cn('ml-auto text-xs tracking-widest text-ink-subtle', props.class)} />
  )
}
