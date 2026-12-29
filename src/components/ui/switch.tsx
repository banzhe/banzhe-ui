import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as SwitchPrimitive from '@kobalte/core/switch'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { type ControlSize, useControlSize } from '@/components/ui/styles'

const ROOT_GAP_CLASSES: Record<ControlSize, string> = {
  xs: 'gap-2',
  sm: 'gap-2',
  md: 'gap-2.5',
  lg: 'gap-3',
}

const TRACK_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'h-4 w-7',
  sm: 'h-4.5 w-8',
  md: 'h-5 w-9',
  lg: 'h-6 w-11',
}

const THUMB_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'size-3 data-[checked]:translate-x-3',
  sm: 'size-3.5 data-[checked]:translate-x-3.5',
  md: 'size-4 data-[checked]:translate-x-4',
  lg: 'size-5 data-[checked]:translate-x-5',
}

const LABEL_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'text-xs leading-4',
  sm: 'text-sm leading-4.5',
  md: 'text-sm leading-5',
  lg: 'text-base leading-6',
}

const DESCRIPTION_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'text-[11px]',
  sm: 'text-xs',
  md: 'text-xs',
  lg: 'text-sm',
}

type SwitchProps<T extends ValidComponent = 'div'> = SwitchPrimitive.SwitchRootProps<T> & {
  class?: string
  label?: JSX.Element
  description?: JSX.Element
  size?: ControlSize
  'aria-label'?: string
}

export function Switch<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SwitchProps<T>>,
) {
  const size = useControlSize(() => (props as SwitchProps).size)
  const rest = omit(props as SwitchProps, 'class', 'label', 'description', 'size', 'aria-label')
  return (
    <SwitchPrimitive.Root
      {...rest}
      class={cn(
        'relative inline-flex data-[disabled]:opacity-50',
        ROOT_GAP_CLASSES[size()],
        props.description ? 'items-start' : 'items-center',
        props.class,
      )}
    >
      <SwitchPrimitive.Input class="peer" aria-label={props['aria-label']} />
      <SwitchPrimitive.Control
        class={`inline-flex shrink-0 cursor-pointer items-center rounded-full bg-border-strong p-0.5 transition-colors peer-focus-visible:shadow-focus data-[checked]:bg-brand data-[disabled]:cursor-not-allowed ${TRACK_SIZE_CLASSES[size()]}`}
      >
        <SwitchPrimitive.Thumb
          class={`rounded-full bg-surface shadow-sm transition-transform duration-200 ${THUMB_SIZE_CLASSES[size()]}`}
        />
      </SwitchPrimitive.Control>
      <Show when={props.label || props.description}>
        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
          <Show when={props.label}>
            <SwitchPrimitive.Label
              class={`cursor-pointer text-ink select-none data-[disabled]:cursor-not-allowed ${LABEL_SIZE_CLASSES[size()]}`}
            >
              {props.label}
            </SwitchPrimitive.Label>
          </Show>
          <Show when={props.description}>
            <SwitchPrimitive.Description
              class={`text-ink-subtle ${DESCRIPTION_SIZE_CLASSES[size()]}`}
            >
              {props.description}
            </SwitchPrimitive.Description>
          </Show>
        </div>
      </Show>
    </SwitchPrimitive.Root>
  )
}
