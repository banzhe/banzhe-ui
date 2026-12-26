import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as ProgressPrimitive from '@kobalte/core/progress'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'

const TONE_CLASSES = {
  brand: 'bg-brand',
  mint: 'bg-mint',
  amber: 'bg-amber',
  coral: 'bg-coral',
} as const

export type ProgressTone = keyof typeof TONE_CLASSES

type ProgressProps<T extends ValidComponent = 'div'> = ProgressPrimitive.ProgressRootProps<T> & {
  class?: string
  label?: JSX.Element
  /** Render Kobalte's formatted value label next to `label`. */
  showValueLabel?: boolean
  tone?: ProgressTone
  trackClass?: string
}

export function Progress<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ProgressProps<T>>,
) {
  const rest = omit(
    props as ProgressProps,
    'class',
    'label',
    'showValueLabel',
    'tone',
    'trackClass',
  )
  return (
    <ProgressPrimitive.Root {...rest} class={cn('flex w-full flex-col gap-1.5', props.class)}>
      <Show when={props.label || props.showValueLabel}>
        <div class="flex items-center justify-between text-xs">
          <ProgressPrimitive.Label class="font-medium text-ink-muted">
            {props.label}
          </ProgressPrimitive.Label>
          <Show when={props.showValueLabel}>
            <ProgressPrimitive.ValueLabel class="text-ink-subtle tabular-nums" />
          </Show>
        </div>
      </Show>
      <ProgressPrimitive.Track
        class={cn('h-2 w-full overflow-hidden rounded-full bg-surface-subtle', props.trackClass)}
      >
        <ProgressPrimitive.Fill
          class={cn(
            'h-full w-[var(--kb-progress-fill-width)] rounded-full transition-[width] duration-300',
            TONE_CLASSES[props.tone ?? 'brand'],
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}
