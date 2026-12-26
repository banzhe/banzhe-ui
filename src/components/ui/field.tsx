import { type JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'

export interface FieldProps extends JSX.HTMLAttributes<HTMLDivElement> {
  label: JSX.Element
  /** `id` of the control this label points at. */
  for?: string
  description?: JSX.Element
  /** Validation message; rendered with `role="alert"` when present. */
  error?: JSX.Element
  required?: boolean
  /**
   * When true, always reserve a fixed-height slot below the control for the
   * description/error line so appearing/disappearing messages never push
   * following content. Defaults to the legacy conditional rendering.
   */
  reserveErrorSpace?: boolean
}

export function Field(props: FieldProps) {
  const rest = omit(
    props,
    'class',
    'label',
    'for',
    'description',
    'error',
    'required',
    'reserveErrorSpace',
    'children',
  )
  return (
    <div {...rest} class={cn('flex flex-col gap-1.5', props.class)}>
      <label for={props.for} class="select-none text-sm font-medium text-ink">
        {props.label}
        <Show when={props.required}>
          <span class="ml-0.5 text-coral" aria-hidden="true">
            *
          </span>
        </Show>
      </label>
      {props.children}
      <Show when={props.reserveErrorSpace}>
        <div class="min-h-4">
          <Show
            when={props.error}
            fallback={
              <Show when={props.description}>
                <p class="text-xs leading-4 text-ink-subtle">{props.description}</p>
              </Show>
            }
          >
            <p role="alert" class="text-xs leading-4 font-medium text-coral">
              {props.error}
            </p>
          </Show>
        </div>
      </Show>
      <Show when={!props.reserveErrorSpace}>
        <Show when={props.description && !props.error}>
          <p class="text-xs text-ink-subtle">{props.description}</p>
        </Show>
        <Show when={props.error}>
          <p role="alert" class="text-xs font-medium text-coral">
            {props.error}
          </p>
        </Show>
      </Show>
    </div>
  )
}
