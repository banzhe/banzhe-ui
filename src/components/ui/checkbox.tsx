import * as CheckboxPrimitive from '@kobalte/core/checkbox'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { Check, Minus } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'

type CheckboxProps<T extends ValidComponent = 'div'> = CheckboxPrimitive.CheckboxRootProps<T> & {
  class?: string
  label?: JSX.Element
}

export function Checkbox<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, CheckboxProps<T>>,
) {
  const rest = omit(props as CheckboxProps, 'class', 'label')
  return (
    <CheckboxPrimitive.Root
      {...rest}
      // `align-middle` keeps the inline-flex box off the text baseline: the 12px indicator only
      // exists while checked/indeterminate, so baseline alignment would shift the line box (and any
      // row sized by it) by the 2px difference as soon as a selection is made.
      class={cn(
        'group inline-flex items-center gap-2 align-middle data-[disabled]:opacity-50',
        props.class,
      )}
    >
      <CheckboxPrimitive.Input class="peer" />
      <CheckboxPrimitive.Control
        class={cn(
          'flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-border-strong bg-surface text-ink-inverted',
          'transition-colors peer-focus-visible:shadow-focus',
          'data-[checked]:border-brand data-[checked]:bg-brand data-[indeterminate]:border-brand data-[indeterminate]:bg-brand',
        )}
      >
        <CheckboxPrimitive.Indicator class="flex [&_svg]:size-3 [&_svg]:stroke-[3]">
          <Check class="group-data-[indeterminate]:hidden" />
          <Minus class="hidden group-data-[indeterminate]:block" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Control>
      <Show when={props.label}>
        <CheckboxPrimitive.Label class="cursor-pointer text-sm text-ink select-none">
          {props.label}
        </CheckboxPrimitive.Label>
      </Show>
    </CheckboxPrimitive.Root>
  )
}
