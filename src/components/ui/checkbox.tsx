import * as CheckboxPrimitive from '@kobalte/core/checkbox'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { Check, Minus } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { type ControlSize, useControlSize } from '@/components/ui/styles'

const ROOT_GAP_CLASSES: Record<ControlSize, string> = {
  xs: 'gap-1.5',
  sm: 'gap-2',
  md: 'gap-2',
  lg: 'gap-2.5',
}

const CONTROL_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'size-3.5 rounded-[4px]',
  sm: 'size-3.5 rounded-[4px]',
  md: 'size-4 rounded-[5px]',
  lg: 'size-5 rounded-[6px]',
}

const CONTROL_TOP_OFFSET_CLASSES: Record<ControlSize, string> = {
  xs: 'mt-px',
  sm: 'mt-0.5',
  md: 'mt-0.5',
  lg: 'mt-0.5',
}

const INDICATOR_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: '[&_svg]:size-2.5',
  sm: '[&_svg]:size-2.5',
  md: '[&_svg]:size-3',
  lg: '[&_svg]:size-3.5',
}

const LABEL_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'text-xs leading-4',
  sm: 'text-sm leading-4.5',
  md: 'text-sm leading-5',
  lg: 'text-base leading-6',
}

const DESCRIPTION_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'text-[11px] leading-3.5',
  sm: 'text-xs leading-4',
  md: 'text-xs leading-4',
  lg: 'text-sm leading-5',
}

type CheckboxProps<T extends ValidComponent = 'div'> = CheckboxPrimitive.CheckboxRootProps<T> & {
  class?: string
  label?: JSX.Element
  description?: JSX.Element
  size?: ControlSize
}

export function Checkbox<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CheckboxProps<T>>,
) {
  const size = useControlSize(() => (props as CheckboxProps).size)
  const rest = omit(props as CheckboxProps, 'class', 'label', 'description', 'size')
  return (
    <CheckboxPrimitive.Root
      {...rest}
      // `align-middle` keeps the inline-flex box off the text baseline: the indicator only
      // exists while checked/indeterminate, so baseline alignment would shift the line box (and any
      // row sized by it) as soon as a selection is made.
      class={cn(
        'group relative inline-flex align-middle data-[disabled]:opacity-50',
        ROOT_GAP_CLASSES[size()],
        props.description ? 'items-start' : 'items-center',
        props.class,
      )}
    >
      <CheckboxPrimitive.Input class="peer" />
      <CheckboxPrimitive.Control
        class={cn(
          'flex shrink-0 cursor-pointer items-center justify-center border border-border-strong bg-surface text-ink-inverted transition-colors peer-focus-visible:shadow-focus data-[checked]:border-brand data-[checked]:bg-brand data-[indeterminate]:border-brand data-[indeterminate]:bg-brand',
          CONTROL_SIZE_CLASSES[size()],
          props.label && props.description && CONTROL_TOP_OFFSET_CLASSES[size()],
        )}
      >
        <CheckboxPrimitive.Indicator
          class={`flex [&_svg]:stroke-[3] ${INDICATOR_SIZE_CLASSES[size()]}`}
        >
          <Check class="group-data-[indeterminate]:hidden" />
          <Minus class="hidden group-data-[indeterminate]:block" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Control>
      <Show when={props.label || props.description}>
        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
          <Show when={props.label}>
            <CheckboxPrimitive.Label
              class={`cursor-pointer text-ink select-none ${LABEL_SIZE_CLASSES[size()]}`}
            >
              {props.label}
            </CheckboxPrimitive.Label>
          </Show>
          <Show when={props.description}>
            <CheckboxPrimitive.Description
              class={`text-ink-subtle ${DESCRIPTION_SIZE_CLASSES[size()]}`}
            >
              {props.description}
            </CheckboxPrimitive.Description>
          </Show>
        </div>
      </Show>
    </CheckboxPrimitive.Root>
  )
}
