import { type JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { inputClassesBySize } from '@/components/ui/input'
import { type ControlSize, useControlSize } from '@/components/ui/styles'

const INPUT_CLASSES_BY_SIZE: Record<ControlSize, string> = {
  xs: `${inputClassesBySize.xs} tabular-nums`,
  sm: `${inputClassesBySize.sm} tabular-nums`,
  md: `${inputClassesBySize.md} tabular-nums`,
  lg: `${inputClassesBySize.lg} tabular-nums`,
}

const INPUT_WITH_SUFFIX_CLASSES_BY_SIZE: Record<ControlSize, string> = {
  xs: cn(INPUT_CLASSES_BY_SIZE.xs, 'pr-12'),
  sm: cn(INPUT_CLASSES_BY_SIZE.sm, 'pr-13'),
  md: cn(INPUT_CLASSES_BY_SIZE.md, 'pr-14'),
  lg: cn(INPUT_CLASSES_BY_SIZE.lg, 'pr-16'),
}

const SUFFIX_TEXT_CLASSES: Record<ControlSize, string> = {
  xs: 'right-2 text-[11px]',
  sm: 'right-2.5 text-xs',
  md: 'right-3 text-xs',
  lg: 'right-3.5 text-sm',
}

export interface NumberInputProps extends Omit<
  JSX.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'onInput' | 'onChange' | 'size' | 'min' | 'max'
> {
  size?: ControlSize
  value?: number
  /** Called with the parsed number, or `undefined` while the field is empty or not a number. */
  onValueChange?: (value: number | undefined) => void
  /** Lower bound used when `clampOnBlur` is enabled. */
  min?: number
  /** Upper bound used when `clampOnBlur` is enabled. */
  max?: number
  /** Clamp the parsed value to `[min, max]` on blur; defaults to `false` so validation can flag out-of-range input. */
  clampOnBlur?: boolean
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

function clampToBounds(value: number, min?: number, max?: number): number {
  let next = value
  if (min !== undefined && Number.isFinite(min) && next < min) next = min
  if (max !== undefined && Number.isFinite(max) && next > max) next = max
  return next
}

export function NumberInput(props: NumberInputProps) {
  const size = useControlSize(() => props.size)
  const rest = omit(
    props,
    'class',
    'inputClass',
    'size',
    'value',
    'onValueChange',
    'onBlur',
    'suffix',
    'min',
    'max',
    'clampOnBlur',
  )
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
    if (props.clampOnBlur === true) {
      const parsed = parseDraftNumber(event.currentTarget.value)
      if (parsed !== undefined) {
        const clamped = clampToBounds(parsed, props.min, props.max)
        if (clamped !== parsed && clamped !== props.value) {
          props.onValueChange?.(clamped)
        }
      }
    }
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
        class={(() => {
          const base = props.suffix
            ? INPUT_WITH_SUFFIX_CLASSES_BY_SIZE[size()]
            : INPUT_CLASSES_BY_SIZE[size()]
          return props.inputClass ? cn(base, props.inputClass) : base
        })()}
      />
      <Show when={props.suffix}>
        <span
          class={`pointer-events-none absolute inset-y-0 flex select-none items-center text-ink-subtle ${SUFFIX_TEXT_CLASSES[size()]}`}
        >
          {props.suffix}
        </span>
      </Show>
    </div>
  )
}
