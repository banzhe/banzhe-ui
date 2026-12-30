import { cva, type VariantProps } from 'class-variance-authority'
import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export const alertVariants = cva(
  [
    'relative grid w-full grid-cols-1 items-start gap-y-0.5 rounded-xl border px-3.5 py-3 text-sm text-ink',
    'has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 has-[>svg]:[&>*:not(svg)]:col-start-2',
    '[&>svg]:col-start-1 [&>svg]:row-start-1 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:translate-y-0.5',
  ].join(' '),
  {
    variants: {
      variant: {
        neutral: 'border-border bg-surface-subtle [&>svg]:text-ink-muted',
        info: 'border-brand/25 bg-brand-soft [&>svg]:text-brand',
        success: 'border-mint/25 bg-mint-soft [&>svg]:text-mint',
        warning: 'border-amber/25 bg-amber-soft [&>svg]:text-amber',
        danger: 'border-coral/25 bg-coral-soft [&>svg]:text-coral',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export type AlertVariant = NonNullable<VariantProps<typeof alertVariants>['variant']>

export interface AlertProps
  extends JSX.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {}

/**
 * Semantic callout container.
 * Uses `role="alert"` for `warning` and `danger` variants, and `role="status"` otherwise,
 * unless an explicit `role` is provided.
 */
export function Alert(props: AlertProps) {
  const rest = omit(props, 'class', 'variant', 'role')
  return (
    <div
      {...rest}
      role={
        props.role ??
        (props.variant === 'danger' || props.variant === 'warning' ? 'alert' : 'status')
      }
      class={cn(alertVariants({ variant: props.variant }), props.class)}
    />
  )
}

export function AlertTitle(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class')
  return (
    <div {...rest} class={cn('font-semibold leading-5 tracking-tight text-ink', props.class)} />
  )
}

export function AlertDescription(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class')
  return <div {...rest} class={cn('text-sm text-ink-muted', props.class)} />
}
