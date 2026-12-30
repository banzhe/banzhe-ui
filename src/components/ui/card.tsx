import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

type DivProps = JSX.HTMLAttributes<HTMLDivElement>

export function Card(props: DivProps) {
  const rest = omit(props, 'class')
  return (
    <div
      {...rest}
      class={cn(
        'min-w-0 rounded-card border border-border bg-surface text-ink shadow-card',
        props.class,
      )}
    />
  )
}

export function CardHeader(props: DivProps) {
  const rest = omit(props, 'class')
  return <div {...rest} class={cn('flex flex-col gap-1 p-5 pb-3', props.class)} />
}

export function CardTitle(props: JSX.HTMLAttributes<HTMLHeadingElement>) {
  const rest = omit(props, 'class')
  return (
    <h3
      {...rest}
      class={cn('select-none text-base font-semibold tracking-tight text-ink', props.class)}
    />
  )
}

export function CardDescription(props: JSX.HTMLAttributes<HTMLParagraphElement>) {
  const rest = omit(props, 'class')
  return <p {...rest} class={cn('text-sm text-ink-muted', props.class)} />
}

export function CardContent(props: DivProps) {
  const rest = omit(props, 'class')
  return <div {...rest} class={cn('min-w-0 p-5 pt-0', props.class)} />
}

export function CardFooter(props: DivProps) {
  const rest = omit(props, 'class')
  return (
    <div
      {...rest}
      class={cn('flex items-center gap-2 border-t border-border px-5 py-3', props.class)}
    />
  )
}
