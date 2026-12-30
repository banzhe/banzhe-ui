import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { type ControlSize, controlSizeClasses, useControlSize } from '@/components/ui/styles'

/** Shared field chrome for text-like controls (input, textarea, number input, combobox input). */
export const inputBaseClass = cn(
  'w-full rounded-lg border border-border bg-surface px-3 text-sm text-ink shadow-xs',
  'placeholder:text-ink-subtle transition-[border-color,box-shadow] duration-150',
  'hover:border-border-strong focus-visible:border-brand focus-visible:shadow-focus focus-visible:outline-none',
  'disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-60',
  'aria-invalid:border-coral aria-invalid:focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-coral)_20%,transparent)]',
)

export const inputClassesBySize: Record<ControlSize, string> = {
  xs: cn(inputBaseClass, controlSizeClasses.xs),
  sm: cn(inputBaseClass, controlSizeClasses.sm),
  md: cn(inputBaseClass, controlSizeClasses.md),
  lg: cn(inputBaseClass, controlSizeClasses.lg),
}

export interface InputProps extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: ControlSize
}

export function Input(props: InputProps) {
  const size = useControlSize(() => props.size)
  const rest = omit(props, 'class', 'type', 'size')
  return (
    <input
      {...rest}
      type={props.type ?? 'text'}
      class={props.class ? cn(inputClassesBySize[size()], props.class) : inputClassesBySize[size()]}
    />
  )
}
