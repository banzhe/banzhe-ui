import { cva, type VariantProps } from 'class-variance-authority'
import { type JSX } from '@solidjs/web'
import { createMemo, omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { Spinner, type SpinnerSize } from '@/components/ui/spinner'
import { DEFAULT_CONTROL_SIZE, useInheritedControlSize } from '@/components/ui/styles'

export const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium',
    'transition-[background-color,border-color,color,box-shadow,transform] duration-150 select-none',
    'focus-visible:outline-none focus-visible:shadow-focus active:translate-y-px',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-[loading]:cursor-wait data-[loading]:active:translate-y-0',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary:
          'border border-transparent bg-brand text-ink-inverted shadow-sm shadow-brand/25 hover:bg-brand-hover data-[loading]:hover:bg-brand',
        secondary:
          'border border-border bg-surface text-ink shadow-card hover:border-border-strong hover:bg-surface-hover data-[loading]:hover:border-border data-[loading]:hover:bg-surface',
        soft: 'border border-transparent bg-brand-soft text-brand-hover hover:bg-brand/15 data-[loading]:hover:bg-brand-soft',
        ghost:
          'border border-transparent text-ink-muted hover:bg-surface-hover hover:text-ink data-[loading]:hover:bg-transparent data-[loading]:hover:text-ink-muted',
        outline:
          'border border-border-strong bg-transparent text-ink hover:bg-surface-subtle data-[loading]:hover:bg-transparent',
        danger:
          'border border-transparent bg-coral text-ink-inverted shadow-sm shadow-coral/25 hover:bg-coral/90 data-[loading]:hover:bg-coral',
      },
      size: {
        xs: 'h-7 px-2 text-xs [&_svg:not([data-slot=button-spinner])]:size-3.5',
        sm: 'h-8 px-3 text-sm [&_svg:not([data-slot=button-spinner])]:size-4',
        md: 'h-9 px-4 text-sm [&_svg:not([data-slot=button-spinner])]:size-4',
        lg: 'h-11 px-5 text-base [&_svg:not([data-slot=button-spinner])]:size-5',
        'icon-xs': 'size-7 [&_svg:not([data-slot=button-spinner])]:size-3.5',
        'icon-sm': 'size-8 [&_svg:not([data-slot=button-spinner])]:size-4',
        icon: 'size-9 [&_svg:not([data-slot=button-spinner])]:size-4',
        'icon-lg': 'size-11 [&_svg:not([data-slot=button-spinner])]:size-5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
export type ButtonSize = NonNullable<ButtonVariantProps['size']>

const SPINNER_SIZE_BY_BUTTON: Record<ButtonSize, SpinnerSize> = {
  xs: 'xs',
  'icon-xs': 'xs',
  sm: 'sm',
  'icon-sm': 'sm',
  md: 'sm',
  icon: 'sm',
  lg: 'md',
  'icon-lg': 'md',
}

function invokeEventHandler<T extends HTMLElement, E extends Event>(
  handler: JSX.EventHandlerUnion<T, E> | undefined,
  event: E & { currentTarget: T; target: Element },
) {
  if (!handler) return
  if (typeof handler === 'function') {
    handler(event)
  } else {
    handler[0](handler[1], event)
  }
}

export interface ButtonProps
  extends JSX.ButtonHTMLAttributes<HTMLButtonElement>, ButtonVariantProps {
  /**
   * Shows a centered spinner and sets `aria-busy="true"`, `aria-disabled="true"`,
   * and `data-loading=""`. The button stays focusable and hoverable for tooltips.
   * It blocks `onClick`, `onPointerDown`, and `onKeyDown` without changing `type`.
   * Guard duplicate submissions in `<form onSubmit>`. Pass `disabled` as well if
   * styles rely on `:disabled` or a composite trigger requires native `disabled`.
   */
  loading?: boolean
}

export function Button(props: ButtonProps) {
  const inheritedSize = useInheritedControlSize(() => undefined)
  const resolvedSize = createMemo(
    (): ButtonSize => props.size ?? inheritedSize() ?? DEFAULT_CONTROL_SIZE,
  )
  const rest = omit(
    props,
    'class',
    'variant',
    'size',
    'loading',
    'disabled',
    'children',
    'aria-busy',
    'aria-disabled',
    'type',
    'onClick',
    'onPointerDown',
    'onKeyDown',
  )
  const ariaBusy = () => (props.loading ? 'true' : props['aria-busy'])
  const ariaDisabled = () => (props.loading ? 'true' : props['aria-disabled'])

  const handleClick: JSX.EventHandler<HTMLButtonElement, MouseEvent> = (e) => {
    if (props.loading) {
      e.preventDefault()
      return
    }
    invokeEventHandler(props.onClick, e)
  }

  const handlePointerDown: JSX.EventHandler<HTMLButtonElement, PointerEvent> = (e) => {
    if (props.loading) {
      return
    }
    invokeEventHandler(props.onPointerDown, e)
  }

  const handleKeyDown: JSX.EventHandler<HTMLButtonElement, KeyboardEvent> = (e) => {
    if (props.loading) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
      }
      return
    }
    invokeEventHandler(props.onKeyDown, e)
  }

  return (
    <button
      {...rest}
      type={props.type ?? 'button'}
      class={cn(
        buttonVariants({ variant: props.variant, size: resolvedSize() }),
        'relative',
        props.class,
      )}
      disabled={props.disabled}
      aria-busy={ariaBusy()}
      aria-disabled={ariaDisabled()}
      data-loading={props.loading ? '' : undefined}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
    >
      <span
        data-testid="button-content"
        class={cn(
          'inline-flex items-center gap-2 transition-opacity duration-150',
          props.loading && 'opacity-0',
        )}
      >
        {props.children}
      </span>
      <Show when={props.loading}>
        <span class="pointer-events-none absolute inset-0 inline-flex animate-fade-in items-center justify-center motion-reduce:animate-none">
          <Spinner data-slot="button-spinner" size={SPINNER_SIZE_BY_BUTTON[resolvedSize()]} />
        </span>
      </Show>
    </button>
  )
}
