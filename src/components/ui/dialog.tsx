import * as DialogPrimitive from '@kobalte/core/dialog'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { X } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { type PortalMount, usePortalMount } from '@/components/ui/styles'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.CloseButton

export const overlayClass = 'ui-overlay fixed inset-0 z-50 bg-backdrop backdrop-blur-[3px]'

export const closeButtonClass = cn(
  'absolute top-3 right-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-ink-subtle',
  'transition-colors hover:bg-surface-hover hover:text-ink focus-visible:shadow-focus focus-visible:outline-none [&_svg]:size-4',
)

type DialogContentProps<T extends ValidComponent = 'div'> =
  DialogPrimitive.DialogContentProps<T> & {
    class?: string
    children?: JSX.Element
    /** Hide the top-right close button (e.g. for forced-choice confirms). */
    hideClose?: boolean
    /** Accessible label for the close button (defaults to "Close"). */
    closeLabel?: string
    portalMount?: PortalMount
  }

export function DialogContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, DialogContentProps<T>>,
) {
  const portalMount = usePortalMount(() => (props as DialogContentProps).portalMount)
  const rest = omit(
    props as DialogContentProps,
    'class',
    'children',
    'hideClose',
    'closeLabel',
    'portalMount',
  )
  return (
    <DialogPrimitive.Portal mount={portalMount()}>
      <DialogPrimitive.Overlay class={overlayClass} />
      <div class="fixed inset-0 z-50 flex items-center justify-center pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))]">
        <DialogPrimitive.Content
          {...rest}
          class={cn(
            'ui-dialog relative flex max-h-full w-full max-w-lg flex-col gap-4 overflow-y-auto',
            'rounded-2xl border border-border bg-surface p-6 text-ink shadow-popover focus:outline-none',
            props.class,
          )}
        >
          {props.children}
          <Show when={!props.hideClose}>
            <DialogPrimitive.CloseButton
              class={closeButtonClass}
              aria-label={props.closeLabel ?? 'Close'}
            >
              <X />
            </DialogPrimitive.CloseButton>
          </Show>
        </DialogPrimitive.Content>
      </div>
    </DialogPrimitive.Portal>
  )
}

export function DialogHeader(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class')
  return <div {...rest} class={cn('flex shrink-0 flex-col gap-1.5 pr-8', props.class)} />
}

export function DialogFooter(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class')
  return (
    <div
      {...rest}
      class={cn(
        'flex shrink-0 flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end',
        props.class,
      )}
    />
  )
}

type DialogTitleProps<T extends ValidComponent = 'h2'> = DialogPrimitive.DialogTitleProps<T> & {
  class?: string
}

export function DialogTitle<T extends ValidComponent = 'h2'>(
  props: PolymorphicProps<T, DialogTitleProps<T>>,
) {
  const rest = omit(props as DialogTitleProps, 'class')
  return (
    <DialogPrimitive.Title
      {...rest}
      class={cn('select-none text-lg font-semibold tracking-tight text-ink', props.class)}
    />
  )
}

type DialogDescriptionProps<T extends ValidComponent = 'p'> =
  DialogPrimitive.DialogDescriptionProps<T> & { class?: string }

export function DialogDescription<T extends ValidComponent = 'p'>(
  props: PolymorphicProps<T, DialogDescriptionProps<T>>,
) {
  const rest = omit(props as DialogDescriptionProps, 'class')
  return <DialogPrimitive.Description {...rest} class={cn('text-sm text-ink-muted', props.class)} />
}
