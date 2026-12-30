import { createEffect, createSignal, onCleanup } from 'solid-js'

const DEFAULT_DELAY_MS = 180
const DEFAULT_MIN_VISIBLE_MS = 300

export interface DelayedBusyOptions {
  /** Delay in ms before entering the busy state (default: 180). Values <= 0 show synchronously. */
  delayMs?: number
  /** Minimum duration in ms the busy state stays visible once shown (default: 300). */
  minVisibleMs?: number
}

/**
 * Derive a delayed visual busy signal from a loading accessor.
 * Operations finishing within `delayMs` never show the busy state.
 * Once shown, the busy state stays active for at least `minVisibleMs`.
 * Gate duplicate actions (`disabled`, `aria-busy`) on `loading()` directly.
 */
export function createDelayedBusy(
  loading: () => boolean,
  options: DelayedBusyOptions = {},
): () => boolean {
  const delayMs = options.delayMs ?? DEFAULT_DELAY_MS
  const minVisibleMs = options.minVisibleMs ?? DEFAULT_MIN_VISIBLE_MS

  const [isBusy, setIsBusy] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  let shownAt = 0
  // Mirrors isBusy so createEffect apply avoids Solid 2 STRICT_READ_UNTRACKED.
  let visible = false

  function setVisible(next: boolean) {
    if (visible === next) return
    visible = next
    setIsBusy(next)
  }

  function show() {
    shownAt = Date.now()
    setVisible(true)
  }

  function clearTimer() {
    if (timer !== undefined) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  createEffect(loading, (isLoading) => {
    if (isLoading) {
      if (visible) {
        clearTimer()
        return
      }
      if (timer !== undefined) return

      if (delayMs <= 0) {
        show()
        return
      }

      timer = setTimeout(() => {
        timer = undefined
        show()
      }, delayMs)
      return
    }

    if (!visible) {
      clearTimer()
      return
    }
    if (timer !== undefined) return

    const remaining = minVisibleMs - Math.max(0, Date.now() - shownAt)
    if (remaining <= 0) {
      setVisible(false)
      return
    }

    timer = setTimeout(() => {
      timer = undefined
      setVisible(false)
    }, remaining)
  })

  onCleanup(clearTimer)

  return isBusy
}
