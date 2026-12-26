import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

/** Shared field chrome for text-like controls (input, textarea, number input, combobox input). */
export const inputBaseClass = cn(
  'w-full rounded-lg border border-border bg-surface px-3 text-sm text-ink shadow-xs',
  'placeholder:text-ink-subtle transition-[border-color,box-shadow] duration-150',
  'hover:border-border-strong focus-visible:border-brand focus-visible:shadow-focus focus-visible:outline-none',
  'disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-60',
  'aria-invalid:border-coral aria-invalid:focus-visible:shadow-[0_0_0_3px_rgb(244_63_94/0.2)]',
)

export type InputProps = JSX.InputHTMLAttributes<HTMLInputElement>

export function Input(props: InputProps) {
  const rest = omit(props, 'class', 'type')
  return (
    <input {...rest} type={props.type ?? 'text'} class={cn(inputBaseClass, 'h-9', props.class)} />
  )
}
