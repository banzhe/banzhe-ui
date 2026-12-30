import type { PolymorphicProps } from '@kobalte/core/polymorphic'
import * as TooltipPrimitive from '@kobalte/core/tooltip'
import { type JSX, type ValidComponent } from '@solidjs/web'
import { omit, onCleanup, Show } from 'solid-js'
import { cn } from '@/lib/cn'
import { type PortalMount, usePortalMount } from '@/components/ui/styles'

export const Tooltip = TooltipPrimitive.Root
export const TooltipTrigger = TooltipPrimitive.Trigger

type TooltipContentProps<T extends ValidComponent = 'div'> =
  TooltipPrimitive.TooltipContentProps<T> & {
    class?: string
    children?: JSX.Element
    portalMount?: PortalMount
  }

export function TooltipContent<T extends ValidComponent = 'div'>(
  props: PolymorphicProps<T, TooltipContentProps<T>>,
) {
  const portalMount = usePortalMount(() => (props as TooltipContentProps).portalMount)
  const rest = omit(props as TooltipContentProps, 'class', 'portalMount')
  return (
    <TooltipPrimitive.Portal mount={portalMount()}>
      <TooltipPrimitive.Content
        {...rest}
        class={cn(
          // Above the dialog and drawer layers (both `z-50`): a hint opened inside an overlay must
          // never end up behind it. `anywhere` wraps tracker URLs and spaceless torrent names
          // inside `max-w-xs` instead of stretching the bubble.
          'ui-tooltip z-[60] max-w-xs rounded-lg bg-ink px-2.5 py-1.5 text-xs font-medium text-canvas shadow-popover [overflow-wrap:anywhere]',
          props.class,
        )}
      />
    </TooltipPrimitive.Portal>
  )
}

type SimpleTooltipProps = {
  /** Hint to show on hover or focus. Nothing renders when it is empty. */
  content: JSX.Element | string | null | undefined
  /** Element the hint attaches to; keeps the trigger's own DOM node so layout is untouched. */
  as?: keyof JSX.IntrinsicElements
  class?: string
  contentClass?: string
  placement?: TooltipPrimitive.TooltipRootOptions['placement']
  openDelay?: number
  closeDelay?: number
  gutter?: number
  /**
   * Only open the hint when the trigger is actually clipped. Measured on every open attempt (so a
   * resized window is re-judged), never once at mount.
   */
  onlyWhenTruncated?: boolean
  /** Pass a `tabindex` value, such as `0`, so keyboard Tab can focus a non-interactive trigger. */
  tabIndex?: number
  portalMount?: PortalMount
  children?: JSX.Element
}

function hasContent(content: JSX.Element | string | null | undefined): boolean {
  return content !== undefined && content !== null && content !== ''
}

function isClippingOverflow(overflow: string): boolean {
  return overflow === 'hidden' || overflow === 'clip'
}

function isElementClipped(el: HTMLElement): boolean {
  const overflowsX = el.scrollWidth > el.clientWidth + 1
  const overflowsY = el.scrollHeight > el.clientHeight + 1
  if (!overflowsX && !overflowsY) return false

  const style = (el.ownerDocument.defaultView ?? window).getComputedStyle(el)
  if (overflowsX && isClippingOverflow(style.overflowX)) return true
  // Fixed-height nowrap boxes can report scrollHeight > clientHeight without truncating text.
  return overflowsY && isClippingOverflow(style.overflowY) && style.whiteSpace !== 'nowrap'
}

function isClipped(root: HTMLElement): boolean {
  if (isElementClipped(root)) return true

  let node = root.firstElementChild
  while (node) {
    if (node instanceof HTMLElement) {
      if (isElementClipped(node)) return true
      if (node.firstElementChild) {
        node = node.firstElementChild
        continue
      }
    }

    while (node && !node.nextElementSibling) {
      node = node.parentElement === root ? null : node.parentElement
    }
    node = node ? node.nextElementSibling : null
  }

  return false
}

type SimpleTooltipTriggerProps = {
  as?: keyof JSX.IntrinsicElements
  class?: string
  tabIndex?: number
  onTriggerRef: (el: HTMLElement) => void
  children?: JSX.Element
}

function SimpleTooltipTrigger(props: SimpleTooltipTriggerProps) {
  const ctx = TooltipPrimitive.useTooltipContext()
  let pointerDown = false
  let pointerWin: Window | undefined

  const resetPointerDown = () => {
    pointerDown = false
    if (!pointerWin) return
    pointerWin.removeEventListener('pointerup', resetPointerDown)
    pointerWin.removeEventListener('pointercancel', resetPointerDown)
    pointerWin.removeEventListener('blur', resetPointerDown)
    pointerWin = undefined
  }

  onCleanup(resetPointerDown)

  const handlePointerDown: JSX.EventHandler<HTMLElement, PointerEvent> = (e) => {
    resetPointerDown()
    pointerDown = true
    pointerWin = e.currentTarget.ownerDocument.defaultView ?? window
    pointerWin.addEventListener('pointerup', resetPointerDown, { once: true })
    pointerWin.addEventListener('pointercancel', resetPointerDown, { once: true })
    pointerWin.addEventListener('blur', resetPointerDown, { once: true })
  }

  const handleFocusIn: JSX.EventHandler<HTMLElement, FocusEvent> = (e) => {
    if (e.target === e.currentTarget || pointerDown || e.defaultPrevented || ctx.isDisabled()) {
      return
    }
    const target = e.target as HTMLElement | null
    if (!target?.matches?.(':focus-visible')) return
    if (!ctx.isOpen()) ctx.openTooltip(true)
  }

  const handleFocusOut: JSX.EventHandler<HTMLElement, FocusEvent> = (e) => {
    const relatedTarget = e.relatedTarget as Node | null
    if (e.currentTarget.contains(relatedTarget) || ctx.isTargetOnTooltip(relatedTarget)) {
      return
    }
    if (ctx.isOpen()) ctx.hideTooltip(true)
  }

  return (
    <TooltipTrigger
      as={props.as ?? 'span'}
      class={props.class}
      tabindex={props.tabIndex}
      ref={(el: HTMLElement) => {
        props.onTriggerRef(el)
      }}
      onPointerDown={handlePointerDown}
      onFocusIn={handleFocusIn}
      onFocusOut={handleFocusOut}
      data-tooltip-trigger=""
    >
      {props.children}
    </TooltipTrigger>
  )
}

/**
 * Replaces the native `title` attribute: same hover and keyboard-focus hint, rendered as the themed
 * popover. Wraps `children` in a `<span>` by default, so pass `as` when the trigger is a `div`, `li`, …
 *
 * To attach `aria-describedby` to `<button>` instead of the wrapper element, render:
 * `<Tooltip><TooltipTrigger as={Button}>...</TooltipTrigger><TooltipContent>...</TooltipContent></Tooltip>`.
 *
 * The trigger always keeps its place in the tree, even while `content` is empty: swapping it
 * out would remount the element (and drop whatever state it holds) the first time a hint
 * turns up, say the "Updated 12:00:01" summary after a refresh.
 */
export function SimpleTooltip(props: SimpleTooltipProps) {
  let triggerEl: HTMLElement | undefined
  const hasHint = () => hasContent(props.content)
  // Kobalte reads `disabled` inside its own pointer/focus handlers; measure at that read so a
  // resize since the last attempt is judged fresh instead of a stale signal from an earlier cycle.
  const disabled = () => {
    if (!hasHint()) return true
    if (props.onlyWhenTruncated !== true) return false
    return !triggerEl || !isClipped(triggerEl)
  }
  return (
    <Tooltip
      disabled={disabled()}
      placement={props.placement ?? 'top'}
      openDelay={props.openDelay ?? 150}
      closeDelay={props.closeDelay ?? 0}
      gutter={props.gutter ?? 4}
    >
      <SimpleTooltipTrigger
        as={props.as}
        class={props.class}
        tabIndex={props.tabIndex}
        onTriggerRef={(el) => {
          triggerEl = el
        }}
      >
        {props.children}
      </SimpleTooltipTrigger>
      <Show when={hasHint()}>
        <TooltipContent class={props.contentClass} portalMount={props.portalMount}>
          {props.content}
        </TooltipContent>
      </Show>
    </Tooltip>
  )
}
