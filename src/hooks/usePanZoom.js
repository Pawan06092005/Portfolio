import { useCallback, useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'

export const MIN_SCALE = 0.1
export const MAX_SCALE = 2.5
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/**
 * Camera for the canvas.
 *
 * The world is a plain <div> transformed with
 *   translate(view.x, view.y) scale(view.scale)
 * so a world point (wx, wy) appears on screen at
 *   (view.x + wx * scale, view.y + wy * scale).
 *
 * `viewRef` always holds the latest value so pointer handlers, which fire
 * many times per second, never read a stale view from a closure.
 */
export function usePanZoom(viewportRef, { reducedMotion = false } = {}) {
  const [view, setViewState] = useState({ x: 0, y: 0, scale: 1 })
  const viewRef = useRef(view)
  const animRef = useRef(null)

  const setView = useCallback((next) => {
    const value = typeof next === 'function' ? next(viewRef.current) : next
    viewRef.current = value
    setViewState(value)
  }, [])

  const stopAnimation = useCallback(() => {
    animRef.current?.stop()
    animRef.current = null
  }, [])

  /** Smoothly move the camera to a target view (instant with reduced motion). */
  const animateTo = useCallback(
    (target) => {
      stopAnimation()
      if (reducedMotion) {
        setView(target)
        return
      }
      const from = viewRef.current
      animRef.current = animate(0, 1, {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (t) =>
          setView({
            x: from.x + (target.x - from.x) * t,
            y: from.y + (target.y - from.y) * t,
            scale: from.scale + (target.scale - from.scale) * t,
          }),
      })
    },
    [reducedMotion, setView, stopAnimation],
  )

  const size = useCallback(() => {
    const el = viewportRef.current
    return el ? { w: el.clientWidth, h: el.clientHeight } : { w: window.innerWidth, h: window.innerHeight }
  }, [viewportRef])

  /** Zoom by `factor`, keeping the screen point (px, py) fixed under the cursor. */
  const zoomAt = useCallback(
    (px, py, factor, { animated = false } = {}) => {
      const v = viewRef.current
      const scale = clamp(v.scale * factor, MIN_SCALE, MAX_SCALE)
      const k = scale / v.scale
      const target = { scale, x: px - (px - v.x) * k, y: py - (py - v.y) * k }
      animated ? animateTo(target) : setView(target)
    },
    [animateTo, setView],
  )

  /** Zoom around the centre of the viewport (toolbar buttons, keyboard). */
  const zoomBy = useCallback(
    (factor) => {
      const { w, h } = size()
      zoomAt(w / 2, h / 2, factor, { animated: true })
    },
    [size, zoomAt],
  )

  /** Fit a world-space rectangle into the viewport. */
  const fitBounds = useCallback(
    (b, { padding = 64, maxScale = 1, animated = true } = {}) => {
      const { w, h } = size()
      // Leave room for the header and toolbar overlays.
      const top = 72
      const bottom = 88
      const availW = Math.max(100, w - padding * 2)
      const availH = Math.max(100, h - top - bottom - padding)
      const scale = clamp(Math.min(availW / b.width, availH / b.height, maxScale), MIN_SCALE, MAX_SCALE)
      const target = {
        scale,
        x: w / 2 - (b.x + b.width / 2) * scale,
        y: top + padding / 2 + availH / 2 - (b.y + b.height / 2) * scale,
      }
      animated ? animateTo(target) : setView(target)
    },
    [animateTo, setView, size],
  )

  /** Centre a world point on screen at a given scale. */
  const centerOn = useCallback(
    (wx, wy, scale = viewRef.current.scale, { animated = true } = {}) => {
      const { w, h } = size()
      const s = clamp(scale, MIN_SCALE, MAX_SCALE)
      const target = { scale: s, x: w / 2 - wx * s, y: h / 2 - wy * s }
      animated ? animateTo(target) : setView(target)
    },
    [animateTo, setView, size],
  )

  useEffect(() => stopAnimation, [stopAnimation])

  return { view, viewRef, setView, stopAnimation, zoomAt, zoomBy, fitBounds, centerOn }
}

export { clamp }
