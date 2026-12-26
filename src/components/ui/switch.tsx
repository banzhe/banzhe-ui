import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as SwitchPrimitive from '@kobalte/core/switch'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'

type SwitchProps<T extends ValidComponent = 'div'> = SwitchPrimitive.SwitchRootProps<T> & {
  class?: string
  label?: JSX.Element
  description?: JSX.Element
  'aria-label'?: string
}

export function Switch<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, SwitchProps<T>>,
) {
  const rest = omit(props as SwitchProps, 'class', 'label', 'description', 'aria-label')
  return (
    <SwitchPrimitive.Root
      {...rest}
      class={cn(
        'inline-flex gap-2.5 data-[disabled]:opacity-50',
        props.description ? 'items-start' : 'items-center',
        props.class,
      )}
    >
      <SwitchPrimitive.Input class="peer" aria-label={props['aria-label']} />
      <SwitchPrimitive.Control
        class={cn(
          'inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-border-strong p-0.5',
          'transition-colors peer-focus-visible:shadow-focus data-[checked]:bg-brand data-[disabled]:cursor-not-allowed',
        )}
      >
        <SwitchPrimitive.Thumb class="size-4 rounded-full bg-surface shadow-sm transition-transform duration-200 data-[checked]:translate-x-4" />
      </SwitchPrimitive.Control>
      <Show when={props.label || props.description}>
        <div class="flex flex-col gap-0.5">
          <Show when={props.label}>
            <SwitchPrimitive.Label class="cursor-pointer text-sm leading-5 text-ink select-none data-[disabled]:cursor-not-allowed">
              {props.label}
            </SwitchPrimitive.Label>
          </Show>
          <Show when={props.description}>
            <SwitchPrimitive.Description class="text-xs text-ink-subtle">
              {props.description}
            </SwitchPrimitive.Description>
          </Show>
        </div>
      </Show>
    </SwitchPrimitive.Root>
  )
}
