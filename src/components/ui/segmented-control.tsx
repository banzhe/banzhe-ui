import * as RadioGroup from '@kobalte/core/radio-group'
import { type JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, For, omit } from 'solid-js'
import { cn } from '@/lib/cn'
import { type ControlSize, useControlSize } from '@/components/ui/styles'

export interface SegmentedControlOption<T extends string = string> {
  value: T
  label: JSX.Element
  disabled?: boolean
}

export type SegmentedControlProps<T extends string = string> = Omit<
  RadioGroup.RadioGroupRootProps<'div'>,
  'value' | 'defaultValue' | 'onChange' | 'orientation'
> &
  Omit<JSX.HTMLAttributes<HTMLDivElement>, 'onChange'> & {
    options: readonly SegmentedControlOption<T>[]
    value?: T
    defaultValue?: T
    onChange?: (value: T) => void
    size?: ControlSize
    /** Stretch the control to fill its container with equal-width segments. */
    fullWidth?: boolean
    class?: string
    itemClass?: string
  }

const ROOT_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'h-7 rounded-lg p-0.5',
  sm: 'h-8 rounded-lg p-1',
  md: 'h-9 rounded-xl p-1',
  lg: 'h-11 rounded-xl p-1',
}

const TRACK_GAP_CLASSES: Record<ControlSize, string> = {
  xs: 'gap-0.5',
  sm: 'gap-0.5',
  md: 'gap-1',
  lg: 'gap-1',
}

const INDICATOR_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'rounded-md',
  sm: 'rounded-md',
  md: 'rounded-lg',
  lg: 'rounded-lg',
}

const ITEM_LABEL_SIZE_CLASSES: Record<ControlSize, string> = {
  xs: 'gap-1 rounded-md px-2 text-xs [&_svg]:size-3.5',
  sm: 'gap-1.5 rounded-md px-2.5 text-sm [&_svg]:size-3.5',
  md: 'gap-1.5 rounded-lg px-3 text-sm [&_svg]:size-4',
  lg: 'gap-2 rounded-lg px-4 text-base [&_svg]:size-5',
}

interface SegmentedControlTrackProps<T extends string> {
  options: readonly SegmentedControlOption<T>[]
  size: ControlSize
  fullWidth: boolean
  itemClass?: string
}

function SegmentedControlTrack<T extends string>(props: SegmentedControlTrackProps<T>) {
  const group = RadioGroup.useRadioGroupContext()
  const [trackEl, setTrackEl] = createSignal<HTMLDivElement>()
  const [indicatorEl, setIndicatorEl] = createSignal<HTMLDivElement>()

  const selectedIndex = createMemo(() =>
    props.options.findIndex((option) => group.isSelectedValue(option.value)),
  )

  let hasPositioned = false
  let prevIndex = -1
  let currentIndex = -1

  const syncIndicator = (
    track: HTMLDivElement,
    indicator: HTMLDivElement,
    index: number,
    animate: boolean,
  ) => {
    if (index < 0) {
      indicator.style.opacity = '0'
      hasPositioned = false
      return
    }

    const items = track.querySelectorAll<HTMLElement>('[data-segment-item]')
    const target = items[index]
    if (!target) {
      indicator.style.opacity = '0'
      hasPositioned = false
      return
    }

    const left = target.offsetLeft
    const width = target.offsetWidth
    if (width === 0) {
      indicator.style.opacity = '0'
      return
    }

    if (!animate || !hasPositioned) {
      indicator.style.transition = 'none'
      indicator.style.width = `${width}px`
      indicator.style.transform = `translateX(${left}px)`
      indicator.style.opacity = '1'
      // Force layout flush so the initial/resize placement paints without sliding.
      void indicator.offsetWidth
      indicator.style.transition = ''
      hasPositioned = true
      return
    }

    indicator.style.width = `${width}px`
    indicator.style.transform = `translateX(${left}px)`
    indicator.style.opacity = '1'
  }

  createEffect(
    () => ({
      track: trackEl(),
      indicator: indicatorEl(),
      index: selectedIndex(),
      size: props.size,
      fullWidth: props.fullWidth,
      count: props.options.length,
    }),
    ({ track, indicator, index }) => {
      currentIndex = index
      if (!track || !indicator) return
      const shouldAnimate = hasPositioned && prevIndex !== -1 && prevIndex !== index
      syncIndicator(track, indicator, index, shouldAnimate)
      prevIndex = index
    },
  )

  createEffect(
    () => ({
      track: trackEl(),
      indicator: indicatorEl(),
      count: props.options.length,
    }),
    ({ track, indicator }) => {
      if (!track || !indicator) return
      let disposed = false
      const resync = () => {
        if (!disposed) syncIndicator(track, indicator, currentIndex, false)
      }

      let ro: ResizeObserver | undefined
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(resync)
        ro.observe(track)
        for (const item of track.querySelectorAll<HTMLElement>('[data-segment-item]')) {
          ro.observe(item)
        }
      }

      const fontSet = typeof document !== 'undefined' ? document.fonts : undefined
      const watchLoadingFaces = () => {
        if (!fontSet) return
        for (const face of fontSet) {
          if (face.status === 'loading') {
            void face.loaded.then(resync, () => {})
          }
        }
      }
      watchLoadingFaces()
      fontSet?.addEventListener?.('loading', watchLoadingFaces)
      fontSet?.addEventListener?.('loadingdone', resync)
      void fontSet?.ready?.then(resync)

      return () => {
        disposed = true
        ro?.disconnect()
        fontSet?.removeEventListener?.('loading', watchLoadingFaces)
        fontSet?.removeEventListener?.('loadingdone', resync)
      }
    },
  )

  return (
    <div
      ref={setTrackEl}
      class={cn(
        'relative h-full items-center',
        props.fullWidth ? 'grid w-full auto-cols-fr grid-flow-col' : 'inline-flex',
        TRACK_GAP_CLASSES[props.size],
      )}
    >
      <div
        ref={setIndicatorEl}
        aria-hidden="true"
        style={{ opacity: '0' }}
        class={cn(
          'pointer-events-none absolute inset-y-0 left-0 z-0 bg-surface shadow-card',
          'transition-[transform,width] duration-200 ease-out motion-reduce:transition-none',
          INDICATOR_SIZE_CLASSES[props.size],
        )}
      />
      <For each={props.options}>
        {(option) => (
          <RadioGroup.Item
            value={option.value}
            disabled={Boolean(option.disabled)}
            data-segment-item=""
            class="relative z-10 flex h-full min-w-0 items-center justify-center"
          >
            <RadioGroup.ItemInput class="peer" />
            <RadioGroup.ItemLabel
              class={cn(
                'inline-flex h-full w-full cursor-pointer items-center justify-center font-medium whitespace-nowrap text-ink-muted select-none',
                'transition-colors duration-200 ease-out hover:text-ink',
                'peer-focus-visible:shadow-focus',
                'data-[checked]:text-ink data-[readonly]:cursor-default',
                'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:hover:text-ink-muted',
                props.fullWidth && 'truncate',
                ITEM_LABEL_SIZE_CLASSES[props.size],
                props.itemClass,
              )}
            >
              {option.label}
            </RadioGroup.ItemLabel>
          </RadioGroup.Item>
        )}
      </For>
    </div>
  )
}

/**
 * Single-select segmented control built on Kobalte RadioGroup.
 * Uses layout-space (`offsetLeft` / `offsetWidth`) indicator positioning so it stays
 * aligned inside scaled overlays (e.g. Dialog pop-in) and supports variable-width labels.
 */
export function SegmentedControl<T extends string = string>(props: SegmentedControlProps<T>) {
  const size = useControlSize(() => props.size)
  const rest = omit(props, 'options', 'size', 'fullWidth', 'class', 'itemClass', 'onChange')

  return (
    <RadioGroup.Root
      {...rest}
      orientation="horizontal"
      onChange={(next) => props.onChange?.(next as T)}
      class={cn(
        'relative items-center bg-surface-subtle ring-1 ring-border ring-inset',
        'data-[disabled]:opacity-50',
        props.fullWidth ? 'flex w-full' : 'inline-flex',
        ROOT_SIZE_CLASSES[size()],
        props.class,
      )}
    >
      <SegmentedControlTrack
        options={props.options}
        size={size()}
        fullWidth={Boolean(props.fullWidth)}
        itemClass={props.itemClass}
      />
    </RadioGroup.Root>
  )
}
