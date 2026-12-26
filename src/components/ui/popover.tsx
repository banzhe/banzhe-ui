import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as PopoverPrimitive from '@kobalte/core/popover'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { floatingSurfaceClass } from '@/components/ui/styles'

export const Popover = PopoverPrimitive.Root
export const PopoverTrigger = PopoverPrimitive.Trigger
export const PopoverAnchor = PopoverPrimitive.Anchor
export const PopoverClose = PopoverPrimitive.CloseButton

type PopoverContentProps<T extends ValidComponent = 'div'> =
  PopoverPrimitive.PopoverContentProps<T> & { class?: string; children?: JSX.Element }

export function PopoverContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, PopoverContentProps<T>>,
) {
  const rest = omit(props as PopoverContentProps, 'class')
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        {...rest}
        class={cn('ui-popover', floatingSurfaceClass, 'w-72 p-4', props.class)}
      />
    </PopoverPrimitive.Portal>
  )
}

type PopoverTitleProps<T extends ValidComponent = 'h2'> = PopoverPrimitive.PopoverTitleProps<T> & {
  class?: string
}

export function PopoverTitle<T extends ValidComponent = 'h2'>(
  props: PolymorphicProps<T, PopoverTitleProps<T>>,
) {
  const rest = omit(props as PopoverTitleProps, 'class')
  return (
    <PopoverPrimitive.Title
      {...rest}
      class={cn('select-none text-sm font-semibold text-ink', props.class)}
    />
  )
}

type PopoverDescriptionProps<T extends ValidComponent = 'p'> =
  PopoverPrimitive.PopoverDescriptionProps<T> & { class?: string }

export function PopoverDescription<T extends ValidComponent = 'p'>(
  props: PolymorphicProps<T, PopoverDescriptionProps<T>>,
) {
  const rest = omit(props as PopoverDescriptionProps, 'class')
  return (
    <PopoverPrimitive.Description {...rest} class={cn('text-sm text-ink-muted', props.class)} />
  )
}
