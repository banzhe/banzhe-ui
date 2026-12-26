import { type JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputBaseClass } from '@/components/ui/input'

export interface NumberInputProps extends Omit<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'onInput' | 'onChange'
> {
  value?: number
  /** Called with the parsed number, or `undefined` while the field is empty or not a number. */
  onValueChange?: (value: number | undefined) => void
  /** Extra classes for the inner `<input>`, e.g. a caller-specific active tone. */
  inputClass?: string
  /** Unit hint rendered inside the field, e.g. `KB/s`. */
  suffix?: JSX.Element
}

function parseDraftNumber(raw: string): number | undefined {
  const trimmed = raw.trim()
  if (trimmed === '') return undefined
  const parsed = Number(trimmed)
  return Number.isFinite(parsed) ? parsed : undefined
}

export function NumberInput(props: NumberInputProps) {
  const rest = omit(props, 'class', 'inputClass', 'value', 'onValueChange', 'onBlur', 'suffix')
  // `undefined` follows the external value; a typed string is the local draft, kept while it
  // still parses to the same external value (so intermediate "1." or "-" survive).
  const [typed, setTyped] = createSignal<string | undefined>(undefined)
  const draft = () => typed() ?? (props.value !== undefined ? String(props.value) : '')

  createEffect(
    () => props.value,
    (external) => {
      setTyped((current) => {
        if (current === undefined) return current
        if (external === undefined) {
          return parseDraftNumber(current) === undefined ? current : undefined
        }
        return parseDraftNumber(current) === external ? current : undefined
      })
    },
  )

  const handleBlur: JSX.FocusEventHandler<HTMLInputElement, FocusEvent> = (event) => {
    setTyped(undefined)
    if (typeof props.onBlur === 'function') {
      props.onBlur(event)
    } else if (Array.isArray(props.onBlur)) {
      props.onBlur[0](props.onBlur[1], event)
    }
  }

  return (
    <div class={cn('relative', props.class)}>
      <input
        {...rest}
        type="text"
        inputmode="decimal"
        value={draft()}
        onInput={(event) => {
          const raw = event.currentTarget.value
          setTyped(raw)
          props.onValueChange?.(parseDraftNumber(raw))
        }}
        onBlur={handleBlur}
        class={cn(
          inputBaseClass,
          'h-9 tabular-nums',
          props.suffix ? 'pr-14' : undefined,
          props.inputClass,
        )}
      />
      <Show when={props.suffix}>
        <span class="pointer-events-none absolute inset-y-0 right-3 flex select-none items-center text-xs text-ink-subtle">
          {props.suffix}
        </span>
      </Show>
    </div>
  )
}
