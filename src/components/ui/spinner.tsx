import { type JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'

const SIZE_CLASSES = {
  xs: 'size-3',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-8',
} as const

export type SpinnerSize = keyof typeof SIZE_CLASSES

export interface SpinnerProps extends JSX.SvgSVGAttributes<SVGSVGElement> {
  size?: SpinnerSize
  /** Accessible label; omit when the spinner is decorative (e.g. inside a busy button). */
  label?: string
}

export function Spinner(props: SpinnerProps) {
  const rest = omit(props, 'class', 'size', 'label')
  return (
    <svg
      {...rest}
      viewBox="0 0 24 24"
      fill="none"
      role={props.label ? 'status' : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : 'true'}
      class={cn('animate-spin text-current', SIZE_CLASSES[props.size ?? 'md'], props.class)}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.2" stroke-width="3" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
      <Show when={props.label}>
        <title>{props.label}</title>
      </Show>
    </svg>
  )
}
