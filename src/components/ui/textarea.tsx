import { type JSX } from '@solidjs/web'
import { omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputBaseClass } from '@/components/ui/input'

export type TextareaProps = JSX.TextareaHTMLAttributes<HTMLTextAreaElement>

export function Textarea(props: TextareaProps) {
  const rest = omit(props, 'class')
  return (
    <textarea
      {...rest}
      class={cn(inputBaseClass, 'min-h-24 resize-y py-2 leading-relaxed', props.class)}
    />
  )
}
