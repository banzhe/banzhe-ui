import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputBaseClass } from '@/components/ui/input'
import { type ControlSize, useControlSize } from '@/components/ui/styles'

const TEXTAREA_CLASSES_BY_SIZE: Record<ControlSize, string> = {
  xs: cn(inputBaseClass, 'min-h-18 px-2 py-1.5 text-xs resize-y leading-relaxed'),
  sm: cn(inputBaseClass, 'min-h-20 px-2.5 py-1.5 text-sm resize-y leading-relaxed'),
  md: cn(inputBaseClass, 'min-h-24 px-3 py-2 text-sm resize-y leading-relaxed'),
  lg: cn(inputBaseClass, 'min-h-28 px-3.5 py-2.5 text-base resize-y leading-relaxed'),
}

export interface TextareaProps extends JSX.TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: ControlSize
}

export function Textarea(props: TextareaProps) {
  const size = useControlSize(() => props.size)
  const rest = omit(props, 'class', 'size')
  return (
    <textarea
      {...rest}
      class={
        props.class
          ? cn(TEXTAREA_CLASSES_BY_SIZE[size()], props.class)
          : TEXTAREA_CLASSES_BY_SIZE[size()]
      }
    />
  )
}
