import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as TabsPrimitive from '@kobalte/core/tabs'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import {
  type ControlSize,
  ControlSizeContext,
  DEFAULT_CONTROL_SIZE,
  useControlSize,
  useInheritedControlSize,
} from '@/components/ui/styles'

const LIST_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'gap-0.5 rounded-lg p-0.5',
  sm: 'gap-0.5 rounded-lg p-1',
  md: 'gap-1 rounded-xl p-1',
  lg: 'gap-1 rounded-xl p-1',
}

const INDICATOR_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'inset-y-0.5 rounded-md',
  sm: 'inset-y-1 rounded-md',
  md: 'inset-y-1 rounded-lg',
  lg: 'inset-y-1 rounded-lg',
}

const TRIGGER_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'h-6 gap-1 rounded-md px-2 text-xs [&_svg]:size-3.5',
  sm: 'h-6 gap-1.5 rounded-md px-2.5 text-xs [&_svg]:size-3.5',
  md: 'h-7 gap-1.5 rounded-lg px-3 text-sm [&_svg]:size-4',
  lg: 'h-9 gap-2 rounded-lg px-4 text-base [&_svg]:size-5',
}

export const Tabs = TabsPrimitive.Root

type TabsListProps<T extends ValidComponent = 'div'> = TabsPrimitive.TabsListProps<T> & {
  class?: string
  children?: JSX.Element
  size?: ControlSize
}

/** Soft pill track with a sliding indicator under the selected trigger. */
export function TabsList<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, TabsListProps<T>>,
) {
  const inheritedSize = useInheritedControlSize(() => (props as TabsListProps).size)
  const size = (): ControlSize => inheritedSize() ?? DEFAULT_CONTROL_SIZE
  const rest = omit(props as TabsListProps, 'class', 'children', 'size')
  return (
    <ControlSizeContext value={inheritedSize}>
      <TabsPrimitive.List
        {...rest}
        class={cn(
          'relative inline-flex max-w-full items-center overflow-x-auto bg-surface-subtle ring-1 ring-border ring-inset',
          LIST_SIZE_CLASSES[size()],
          props.class,
        )}
      >
        {props.children}
        <TabsPrimitive.Indicator
          class={`absolute left-0 z-0 bg-surface shadow-card transition-all duration-200 ${INDICATOR_SIZE_CLASSES[size()]}`}
        />
      </TabsPrimitive.List>
    </ControlSizeContext>
  )
}

type TabsTriggerProps<T extends ValidComponent = 'button'> = TabsPrimitive.TabsTriggerProps<T> & {
  class?: string
  size?: ControlSize
}

export function TabsTrigger<T extends ValidComponent = 'button'>(
  props: PolymorphicProps<T, TabsTriggerProps<T>>,
) {
  const size = useControlSize(() => (props as TabsTriggerProps).size)
  const rest = omit(props as TabsTriggerProps, 'class', 'size')
  return (
    <TabsPrimitive.Trigger
      {...rest}
      class={cn(
        'relative z-10 inline-flex shrink-0 cursor-pointer select-none items-center justify-center font-medium whitespace-nowrap text-ink-muted',
        'transition-colors hover:text-ink focus-visible:shadow-focus focus-visible:outline-none',
        'data-[selected]:text-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        TRIGGER_SIZE_CLASSES[size()],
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
