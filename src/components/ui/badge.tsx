import { cva, type VariantProps } from 'class-variance-authority'
import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export const badgeVariants = cva(
  'inline-flex select-none items-center rounded-full font-medium whitespace-nowrap [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        neutral: 'bg-surface-subtle text-ink-muted ring-1 ring-border ring-inset',
        brand: 'bg-brand-soft text-brand-hover',
        mint: 'bg-mint-soft text-mint',
        amber: 'bg-amber-soft text-amber',
        coral: 'bg-coral-soft text-coral',
      },
      size: {
        sm: 'gap-1 px-1.5 py-px text-[11px] leading-4 [&_svg]:size-2.5',
        md: 'gap-1 px-2 py-0.5 text-xs [&_svg]:size-3',
        lg: 'gap-1.5 px-2.5 py-1 text-sm [&_svg]:size-3.5',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'md',
    },
  },
)

export interface BadgeProps
  extends JSX.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge(props: BadgeProps) {
  const rest = omit(props, 'class', 'variant', 'size')
  return (
    <span
      {...rest}
      class={cn(badgeVariants({ variant: props.variant, size: props.size }), props.class)}
    />
  )
}
