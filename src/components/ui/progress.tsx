import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as ProgressPrimitive from '@kobalte/core/progress'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { type ControlSize, useControlSize } from '@/components/ui/styles'

const TONE_CLASSES = {
  brand: 'bg-brand',
  mint: 'bg-mint',
  amber: 'bg-amber',
  coral: 'bg-coral',
} as const

const TRACK_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
}

const HEADER_TEXT_CLASSES: Record<ControlSize, string> = {
  xs: 'text-[11px]',
  sm: 'text-xs',
  md: 'text-xs',
  lg: 'text-sm',
}

export type ProgressTone = keyof typeof TONE_CLASSES

type ProgressProps<T extends ValidComponent = 'div'> = ProgressPrimitive.ProgressRootProps<T> & {
  class?: string
  label?: JSX.Element
  /** Render Kobalte's formatted value label next to `label`. */
  showValueLabel?: boolean
  tone?: ProgressTone
  size?: ControlSize
  trackClass?: string
}

export function Progress<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, ProgressProps<T>>,
) {
  const size = useControlSize(() => (props as ProgressProps).size)
  const rest = omit(
    props as ProgressProps,
    'class',
    'label',
    'showValueLabel',
    'tone',
    'size',
    'trackClass',
  )
  return (
    <ProgressPrimitive.Root {...rest} class={cn('flex w-full flex-col gap-1.5', props.class)}>
      <Show when={props.label || props.showValueLabel}>
        <div class={`flex items-center justify-between ${HEADER_TEXT_CLASSES[size()]}`}>
          <ProgressPrimitive.Label class="font-medium text-ink-muted">
            {props.label}
          </ProgressPrimitive.Label>
          <Show when={props.showValueLabel}>
            <ProgressPrimitive.ValueLabel class="text-ink-subtle tabular-nums" />
          </Show>
        </div>
      </Show>
      <ProgressPrimitive.Track
        class={cn(
          'w-full overflow-hidden rounded-full bg-surface-subtle',
          TRACK_SIZE_CLASSES[size()],
          props.trackClass,
        )}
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
