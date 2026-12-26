import { cva, type VariantProps } from 'class-variance-authority'
import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export const badgeVariants = cva(
  'inline-flex select-none items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap [&_svg]:size-3',
  {
    variants: {
      variant: {
        neutral: 'bg-surface-subtle text-ink-muted ring-1 ring-border ring-inset',
        brand: 'bg-brand-soft text-brand-hover',
        mint: 'bg-mint-soft text-mint',
        amber: 'bg-amber-soft text-amber',
        coral: 'bg-coral-soft text-coral',
      },
    },
    defaultVariants: { variant: 'neutral' },
  },
)

export interface BadgeProps
  extends JSX.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge(props: BadgeProps) {
  const rest = omit(props, 'class', 'variant')
  return <span {...rest} class={cn(badgeVariants({ variant: props.variant }), props.class)} />
}
