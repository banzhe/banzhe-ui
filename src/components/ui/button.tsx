import { cva, type VariantProps } from 'class-variance-authority'
import { type JSX } from '@solidjs/web'
import { merge, omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { Spinner } from '@/components/ui/spinner'

export const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium',
    'transition-[background-color,border-color,color,box-shadow,transform] duration-150 select-none',
    'focus-visible:outline-none focus-visible:shadow-focus active:translate-y-px',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary:
          'border border-transparent bg-brand text-ink-inverted shadow-sm shadow-brand/25 hover:bg-brand-hover',
        secondary:
          'border border-border bg-surface text-ink shadow-card hover:border-border-strong hover:bg-surface-hover',
        soft: 'border border-transparent bg-brand-soft text-brand-hover hover:bg-brand/15',
        ghost: 'border border-transparent text-ink-muted hover:bg-surface-hover hover:text-ink',
        outline: 'border border-border-strong bg-transparent text-ink hover:bg-surface-subtle',
        danger:
          'border border-transparent bg-coral text-ink-inverted shadow-sm shadow-coral/25 hover:bg-coral/90',
      },
      size: {
        xs: 'h-7 px-2 text-xs [&_svg]:size-3.5',
        sm: 'h-8 px-3 text-sm [&_svg]:size-4',
        md: 'h-9 px-4 text-sm [&_svg]:size-4',
        lg: 'h-11 px-5 text-base [&_svg]:size-5',
        icon: 'size-9 [&_svg]:size-4',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>

export interface ButtonProps
  extends JSX.ButtonHTMLAttributes<HTMLButtonElement>, ButtonVariantProps {
  /** Shows a spinner, disables the button, and marks it `aria-busy`. */
  loading?: boolean
}

export function Button(props: ButtonProps) {
  const merged = merge({ type: 'button' as const }, props)
  const rest = omit(
    props,
    'class',
    'variant',
    'size',
    'loading',
    'disabled',
    'children',
    'aria-busy',
    'type',
  )
  const ariaBusy = () => (merged.loading ? 'true' : merged['aria-busy'])
  return (
    <button
      {...rest}
      type={merged.type ?? 'button'}
      class={cn(
        buttonVariants({ variant: merged.variant, size: merged.size }),
        // `relative` anchors the loading spinner on top of the untouched content layer, so a
        // loading button keeps its exact width instead of growing by spinner + gap.
        'relative',
        merged.class,
      )}
      disabled={merged.disabled || merged.loading}
      aria-busy={ariaBusy()}
      data-loading={merged.loading ? '' : undefined}
    >
      <span
        data-testid="button-content"
        class={cn('inline-flex items-center gap-2', merged.loading && 'invisible')}
      >
        {merged.children}
      </span>
      <Show when={merged.loading}>
        <span class="pointer-events-none absolute inset-0 inline-flex items-center justify-center">
          <Spinner size="sm" />
        </span>
      </Show>
    </button>
  )
}
