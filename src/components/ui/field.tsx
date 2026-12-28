import { type JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import {
  type ControlSize,
  ControlSizeContext,
  DEFAULT_CONTROL_SIZE,
  useInheritedControlSize,
} from '@/components/ui/styles'

const WRAPPER_GAP_CLASSES: Record<ControlSize, string> = {
  xs: 'gap-1',
  sm: 'gap-1',
  md: 'gap-1.5',
  lg: 'gap-2',
}

const LABEL_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

const HELPER_TEXT_CLASSES: Record<ControlSize, string> = {
  xs: 'text-[11px] leading-3.5',
  sm: 'text-xs leading-4',
  md: 'text-xs leading-4',
  lg: 'text-sm leading-5',
}

const RESERVED_SLOT_CLASSES: Record<ControlSize, string> = {
  xs: 'min-h-3.5',
  sm: 'min-h-4',
  md: 'min-h-4',
  lg: 'min-h-5',
}

export interface FieldProps extends JSX.HTMLAttributes<HTMLDivElement> {
  label: JSX.Element
  /** `id` of the control this label points at. */
  for?: string
  description?: JSX.Element
  /** Validation message; rendered with `role="alert"` when present. */
  error?: JSX.Element
  required?: boolean
  /** Scales label and helper text and passes the size to descendant controls through ControlSizeContext. */
  size?: ControlSize
  /**
   * When true, always reserve a fixed-height slot below the control for the
   * description/error line so appearing/disappearing messages never push
   * following content. Defaults to the legacy conditional rendering.
   */
  reserveErrorSpace?: boolean
}

export function Field(props: FieldProps) {
  const inheritedSize = useInheritedControlSize(() => props.size)
  const size = (): ControlSize => inheritedSize() ?? DEFAULT_CONTROL_SIZE
  const rest = omit(
    props,
    'class',
    'label',
    'for',
    'description',
    'error',
    'required',
    'size',
    'reserveErrorSpace',
    'children',
  )
  return (
    <div {...rest} class={cn('flex flex-col', WRAPPER_GAP_CLASSES[size()], props.class)}>
      <label
        for={props.for}
        class={`select-none font-medium text-ink ${LABEL_SIZE_CLASSES[size()]}`}
      >
        {props.label}
        <Show when={props.required}>
          <span class="ml-0.5 text-coral" aria-hidden="true">
            *
          </span>
        </Show>
      </label>
      <ControlSizeContext value={inheritedSize}>{props.children}</ControlSizeContext>
      <Show when={props.reserveErrorSpace}>
        <div class={RESERVED_SLOT_CLASSES[size()]}>
          <Show
            when={props.error}
            fallback={
              <Show when={props.description}>
                <p class={`text-ink-subtle ${HELPER_TEXT_CLASSES[size()]}`}>{props.description}</p>
              </Show>
            }
          >
            <p role="alert" class={`font-medium text-coral ${HELPER_TEXT_CLASSES[size()]}`}>
              {props.error}
            </p>
          </Show>
        </div>
      </Show>
      <Show when={!props.reserveErrorSpace}>
        <Show when={props.description && !props.error}>
          <p class={`text-ink-subtle ${HELPER_TEXT_CLASSES[size()]}`}>{props.description}</p>
        </Show>
        <Show when={props.error}>
          <p role="alert" class={`font-medium text-coral ${HELPER_TEXT_CLASSES[size()]}`}>
            {props.error}
          </p>
        </Show>
      </Show>
    </div>
  )
}
