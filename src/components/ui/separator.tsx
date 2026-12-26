import * as SeparatorPrimitive from '@kobalte/core/separator'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'

export interface SeparatorProps {
  class?: string
  orientation?: 'horizontal' | 'vertical'
}

export function Separator(props: SeparatorProps) {
  const rest = omit(props, 'class')
  return (
    <SeparatorPrimitive.Root
      {...rest}
      class={cn(
        'shrink-0 border-none bg-border',
        'data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
        'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
        props.class,
      )}
    />
  )
}
