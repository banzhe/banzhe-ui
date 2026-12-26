import { type JSX } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'

export interface EmptyStateProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: JSX.Element
  title: JSX.Element
  description?: JSX.Element
  action?: JSX.Element
}

export function EmptyState(props: EmptyStateProps) {
  const rest = omit(props, 'class', 'icon', 'title', 'description', 'action')
  return (
    <div
      {...rest}
      class={cn(
        'flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border-strong bg-surface/60 px-6 py-12 text-center',
        props.class,
      )}
    >
      <Show when={props.icon}>
        <div class="flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand [&_svg]:size-6">
          {props.icon}
        </div>
      </Show>
      <div class="flex max-w-sm flex-col gap-1">
        <p class="select-none text-sm font-semibold text-ink">{props.title}</p>
        <Show when={props.description}>
          <p class="text-sm text-ink-muted">{props.description}</p>
        </Show>
      </div>
      <Show when={props.action}>
        <div class="mt-1">{props.action}</div>
      </Show>
    </div>
  )
}
