import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export type SkeletonProps = JSX.HTMLAttributes<HTMLDivElement>

/** Decorative loading placeholder block with reduced-motion support. */
export function Skeleton(props: SkeletonProps) {
  const rest = omit(props, 'class', 'aria-hidden')
  return (
    <div
      {...rest}
      aria-hidden={props['aria-hidden'] ?? 'true'}
      class={cn(
        'animate-pulse rounded-lg bg-surface-hover motion-reduce:animate-none',
        props.class,
      )}
    />
  )
}
