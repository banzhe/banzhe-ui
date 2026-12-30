import * as DialogPrimitive from '@kobalte/core/dialog'
import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import { X } from '@lucide/solid'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { merge, omit, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { closeButtonClass, overlayClass } from '@/components/ui/dialog'
import { type PortalMount, usePortalMount } from '@/components/ui/styles'

export const Drawer = DialogPrimitive.Root
export const DrawerTrigger = DialogPrimitive.Trigger
export const DrawerClose = DialogPrimitive.CloseButton
export {
  DialogDescription as DrawerDescription,
  DialogTitle as DrawerTitle,
} from '@/components/ui/dialog'

export type DrawerSide = 'right' | 'bottom'

const SIDE_CLASSES: Record<DrawerSide, string> = {
  right:
    'inset-y-0 right-0 h-full w-full max-w-md border-l rounded-l-2xl pt-[calc(1.5rem+env(safe-area-inset-top))] pr-[calc(1.5rem+env(safe-area-inset-right))] pb-[calc(1.5rem+env(safe-area-inset-bottom))]',
  bottom:
    'inset-x-0 bottom-0 max-h-[85dvh] w-full border-t rounded-t-2xl pr-[calc(1.5rem+env(safe-area-inset-right))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] pl-[calc(1.5rem+env(safe-area-inset-left))]',
}

type DrawerContentProps<T extends ValidComponent = 'div'> =
  DialogPrimitive.DialogContentProps<T> & {
    class?: string
    children?: JSX.Element
    side?: DrawerSide
    hideClose?: boolean
    /** Accessible label for the close button (defaults to "Close"). */
    closeLabel?: string
    portalMount?: PortalMount
  }

export function DrawerContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, DrawerContentProps<T>>,
) {
  const merged = merge({ side: 'right' as DrawerSide }, props as DrawerContentProps)
  const portalMount = usePortalMount(() => merged.portalMount)
  const rest = omit(merged, 'class', 'children', 'side', 'hideClose', 'closeLabel', 'portalMount')
  const side = () => merged.side ?? 'right'
  return (
    <DialogPrimitive.Portal mount={portalMount()}>
      <DialogPrimitive.Overlay class={overlayClass} />
      <DialogPrimitive.Content
        {...rest}
        data-side={side()}
        class={cn(
          'ui-drawer fixed z-50 flex flex-col gap-4 overflow-y-auto border-border bg-surface p-6 text-ink shadow-popover focus:outline-none',
          SIDE_CLASSES[side()],
          merged.class,
        )}
      >
        {merged.children}
        <Show when={!merged.hideClose}>
          <DialogPrimitive.CloseButton
            class={cn(
              closeButtonClass,
              side() === 'right' &&
                'top-[calc(0.75rem+env(safe-area-inset-top))] right-[calc(0.75rem+env(safe-area-inset-right))]',
            )}
            aria-label={merged.closeLabel ?? 'Close'}
          >
            <X />
          </DialogPrimitive.CloseButton>
        </Show>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function DrawerHeader(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class')
  return <div {...rest} class={cn('flex shrink-0 flex-col gap-1.5 pr-8', props.class)} />
}

export function DrawerFooter(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class')
  return (
    <div
      {...rest}
      class={cn(
        'mt-auto flex shrink-0 flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end',
        props.class,
      )}
    />
  )
}
