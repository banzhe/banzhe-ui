import * as CollapsiblePrimitive from '@kobalte/core/collapsible'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export const Collapsible = CollapsiblePrimitive.Root

type CollapsibleTriggerProps<T extends ValidComponent = 'button'> =
  CollapsiblePrimitive.CollapsibleTriggerProps<T> & {
    class?: string
  }

export function CollapsibleTrigger<T extends ValidComponent = 'button'>(
  props: PolymorphicProps<T, CollapsibleTriggerProps<T>>,
) {
  const rest = omit(props as CollapsibleTriggerProps, 'class')
  return (
    <CollapsiblePrimitive.Trigger
      {...rest}
      class={cn(
        'focus-visible:shadow-focus select-none focus-visible:outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        props.class,
      )}
    />
  )
}

type CollapsibleContentProps<T extends ValidComponent = 'div'> =
  CollapsiblePrimitive.CollapsibleContentProps<T> & {
    class?: string
  }

export function CollapsibleContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CollapsibleContentProps<T>>,
) {
  const rest = omit(props as CollapsibleContentProps, 'class')
  return <CollapsiblePrimitive.Content {...rest} class={cn('overflow-hidden', props.class)} />
}
