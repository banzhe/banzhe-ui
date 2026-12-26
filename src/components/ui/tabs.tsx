import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as TabsPrimitive from '@kobalte/core/tabs'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export const Tabs = TabsPrimitive.Root

type TabsListProps<T extends ValidComponent = 'div'> = TabsPrimitive.TabsListProps<T> & {
  class?: string
  children?: JSX.Element
}

/** Soft pill track with a sliding indicator under the selected trigger. */
export function TabsList<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, TabsListProps<T>>,
) {
  const rest = omit(props as TabsListProps, 'class', 'children')
  return (
    <TabsPrimitive.List
      {...rest}
      class={cn(
        'relative inline-flex items-center gap-1 rounded-xl bg-surface-subtle p-1 ring-1 ring-border ring-inset',
        props.class,
      )}
    >
      {props.children}
      <TabsPrimitive.Indicator class="absolute inset-y-1 left-0 z-0 rounded-lg bg-surface shadow-card transition-all duration-200" />
    </TabsPrimitive.List>
  )
}

type TabsTriggerProps<T extends ValidComponent = 'button'> = TabsPrimitive.TabsTriggerProps<T> & {
  class?: string
}

export function TabsTrigger<T extends ValidComponent = 'button'>(
  props: PolymorphicProps<T, TabsTriggerProps<T>>,
) {
  const rest = omit(props as TabsTriggerProps, 'class')
  return (
    <TabsPrimitive.Trigger
      {...rest}
      class={cn(
        'relative z-10 inline-flex h-8 cursor-pointer select-none items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium whitespace-nowrap text-ink-muted',
        'transition-colors hover:text-ink focus-visible:shadow-focus focus-visible:outline-none',
        'data-[selected]:text-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4',
        props.class,
      )}
    />
  )
}

type TabsContentProps<T extends ValidComponent = 'div'> = TabsPrimitive.TabsContentProps<T> & {
  class?: string
}

export function TabsContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, TabsContentProps<T>>,
) {
  const rest = omit(props as TabsContentProps, 'class')
  return (
    <TabsPrimitive.Content {...rest} class={cn('mt-3 focus-visible:outline-none', props.class)} />
  )
}
