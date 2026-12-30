import * as ToastPrimitive from '@kobalte/core/toast'
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from '@lucide/solid'
import { Portal, type JSX } from '@solidjs/web'
import { Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { type PortalMount, usePortalMount } from '@/components/ui/styles'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ShowToastOptions {
  title: JSX.Element
  description?: JSX.Element
  variant?: ToastVariant
  /** Auto-dismiss delay in ms; Kobalte's region default applies when omitted. */
  duration?: number
  persistent?: boolean
  /** Accessible label for the dismiss button (defaults to "Dismiss notification"). */
  dismissLabel?: string
}

const VARIANT_STYLES: Record<ToastVariant, { icon: () => JSX.Element; accent: string }> = {
  info: { icon: () => <Info />, accent: 'bg-brand-soft text-brand' },
  success: { icon: () => <CircleCheck />, accent: 'bg-mint-soft text-mint' },
  warning: { icon: () => <TriangleAlert />, accent: 'bg-amber-soft text-amber' },
  error: { icon: () => <CircleAlert />, accent: 'bg-coral-soft text-coral' },
}

/** Show a toast in the `AppToaster` region; returns the Kobalte toast id. */
export function showToast(options: ShowToastOptions): number {
  const variant = options.variant ?? 'info'
  const style = VARIANT_STYLES[variant]
  return ToastPrimitive.toaster.show((props) => (
    <ToastPrimitive.Root
      toastId={props.toastId}
      duration={options.duration}
      persistent={options.persistent}
      priority={variant === 'error' ? 'high' : 'low'}
      data-variant={variant}
      class={cn(
        'ui-toast pointer-events-auto relative flex w-full items-start gap-3 rounded-xl border border-border bg-surface p-3.5 pr-10 shadow-popover',
      )}
    >
      <span
        class={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full [&_svg]:size-4',
          style.accent,
        )}
      >
        {style.icon()}
      </span>
      <div class="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
        <ToastPrimitive.Title class="select-none text-sm font-semibold text-ink">
          {options.title}
        </ToastPrimitive.Title>
        <Show when={options.description}>
          <ToastPrimitive.Description class="text-sm break-words text-ink-muted">
            {options.description}
          </ToastPrimitive.Description>
        </Show>
      </div>
      <ToastPrimitive.CloseButton
        aria-label={options.dismissLabel ?? 'Dismiss notification'}
        class="absolute top-2.5 right-2.5 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-ink-subtle hover:bg-surface-hover hover:text-ink [&_svg]:size-4"
      >
        <X />
      </ToastPrimitive.CloseButton>
    </ToastPrimitive.Root>
  ))
}

export function dismissToast(id: number): void {
  ToastPrimitive.toaster.dismiss(id)
}

export function clearToasts(): void {
  ToastPrimitive.toaster.clear()
}

export interface AppToasterProps {
  portalMount?: PortalMount
}

/** Mount once at the app root. */
export function AppToaster(props: AppToasterProps) {
  const portalMount = usePortalMount(() => props.portalMount)
  return (
    <Portal mount={portalMount()}>
      <ToastPrimitive.Region duration={5000} limit={4} swipeDirection="right">
        <ToastPrimitive.List class="fixed right-0 bottom-0 z-[100] m-0 flex w-full max-w-sm list-none flex-col gap-2 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] outline-none" />
      </ToastPrimitive.Region>
    </Portal>
  )
}
