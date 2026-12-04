import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Crosshair, Maximize, Minus, Plus, RotateCcw, X } from 'lucide-react'
import CanvasObject, { isPreviewable } from './CanvasObject'
import CertificateModal from './CertificateModal'
import { categoryMeta } from './canvasData'
import { usePanZoom } from '../hooks/usePanZoom'
import { useFocusTrap } from '../hooks/useFocusTrap'

/** Bounding box (world units) around items at the given positions. */
function computeBounds(items, positions) {
  if (!items.length) return { x: 0, y: 0, width: 1000, height: 800 }
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const item of items) {
    const p = positions[item.id] ?? { x: item.initialX, y: item.initialY }
    minX = Math.min(minX, p.x)
    minY = Math.min(minY, p.y)
    maxX = Math.max(maxX, p.x + item.width)
    maxY = Math.max(maxY, p.y + item.height)
  }
  const pad = 24 // room for rotation + selection labels
  return { x: minX - pad, y: minY - pad - 24, width: maxX - minX + pad * 2, height: maxY - minY + pad * 2 + 24 }
}

function ToolButton({ label, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid h-10 min-w-10 place-items-center rounded-full px-2.5 text-ink transition-colors hover:bg-cloud ${className}`}
    >
      {children}
    </button>
  )
}

/**
 * Full-screen interactive workspace.
 *
 * Interaction model
 *  - Drag a card ............ move it (handled in CanvasObject)
 *  - Drag empty space ....... pan the camera
 *  - Two fingers ............ pinch-zoom + pan (touch)
 *  - Ctrl/⌘ + wheel, pinch .. zoom toward the cursor (trackpad pinch sends ctrl+wheel)
 *  - Wheel / two-finger swipe pan
 *  - Click a card ........... select + bring to front; certificates open a preview
 *  - Click empty space ...... deselect
 *  - Esc .................... close preview → deselect → close canvas
 */
export default function CanvasView({ items, layout, onClose, focusId }) {
  const reducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const viewportRef = useRef(null)
  const closeRef = useRef(null)
  const { view, viewRef, setView, stopAnimation, zoomAt, zoomBy, fitBounds, centerOn } = usePanZoom(viewportRef, {
    reducedMotion,
  })
  const { positions, order, moveTo, bringToFront, reset, isModified } = layout

  const [selectedId, setSelectedId] = useState(focusId ?? null)
  const [previewId, setPreviewId] = useState(null)
  const [isPanning, setIsPanning] = useState(false)

  const itemsById = useMemo(() => Object.fromEntries(items.map((i) => [i.id, i])), [items])
  const previewables = useMemo(() => items.filter(isPreviewable), [items])
  const positionsRef = useRef(positions)
  positionsRef.current = positions

  const fitAll = useCallback(
    (animated = true) => fitBounds(computeBounds(items, positionsRef.current), { animated }),
    [fitBounds, items],
  )

  const recenter = useCallback(() => {
    const b = computeBounds(items, positionsRef.current)
    centerOn(b.x + b.width / 2, b.y + b.height / 2, 1)
  }, [centerOn, items])

  const resetLayout = useCallback(() => {
    reset()
    setSelectedId(null)
    // Fit the *initial* arrangement, since state has not re-rendered yet.
    fitBounds(computeBounds(items, {}), { animated: true })
  }, [fitBounds, items, reset])

  // ── Initial camera: fit everything, or fly to a requested item ──────────
  useLayoutEffect(() => {
    fitAll(false)
    // On small screens "fit everything" can be too tiny to read. Start zoomed
    // in on the first note instead; "Fit all" still shows the whole space.
    const startItem = items.find((i) => i.category === 'note') ?? items[0]
    const target = (focusId && itemsById[focusId]) || (viewRef.current.scale < 0.3 ? startItem : null)
    if (target) {
      const p = positionsRef.current[target.id]
      const { innerWidth: w, innerHeight: h } = window
      const scale = Math.min(focusId ? 1 : 0.6, (w - 48) / (target.width + 80), (h - 200) / (target.height + 80))
      requestAnimationFrame(() => centerOn(p.x + target.width / 2, p.y + target.height / 2, scale))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── Lock page scroll and focus the close button. (App restores focus to
  //    the opener on exit, because the page is inert while this is open.) ──
  useEffect(() => {
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true, focusVisible: false })
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  useFocusTrap(rootRef, !previewId)

  // ── Wheel: must be a non-passive native listener to call preventDefault ─
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      stopAnimation()
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1
      const rect = el.getBoundingClientRect()
      if (e.ctrlKey || e.metaKey) {
        // Trackpad pinch arrives as ctrl+wheel with small deltas.
        zoomAt(e.clientX - rect.left, e.clientY - rect.top, Math.exp(-Math.max(-60, Math.min(60, e.deltaY * unit)) * 0.006))
      } else {
        const v = viewRef.current
        const dx = (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * unit
        const dy = (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * unit
        setView({ ...v, x: v.x - dx, y: v.y - dy })
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setView, stopAnimation, viewRef, zoomAt])

  // ── Pointer handling: pan with one pointer, pinch with two ─────────────
  //
  // Every pointer is recorded in the *capture* phase, before a card sees it,
  // so a pinch works even when the fingers land on cards. Cards call
  // `isMultiTouch()` and cancel their own drag while two fingers are down.
  // Pointer events bubble even while a card holds pointer capture, so the
  // viewport still receives every move and up for those fingers.
  const pointers = useRef(new Map())
  const gesture = useRef(null)
  const isMultiTouch = useCallback(() => pointers.current.size > 1, [])

  const startPan = (pointer) => {
    const v = viewRef.current
    gesture.current = { type: 'pan', startX: pointer.x, startY: pointer.y, viewX: v.x, viewY: v.y, moved: false }
  }

  const startPinch = () => {
    const [a, b] = [...pointers.current.values()]
    const v = viewRef.current
    const rect = viewportRef.current.getBoundingClientRect()
    const mid = { x: (a.x + b.x) / 2 - rect.left, y: (a.y + b.y) / 2 - rect.top }
    gesture.current = {
      type: 'pinch',
      startDist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      startScale: v.scale,
      // world point under the fingers' midpoint stays under the midpoint
      worldX: (mid.x - v.x) / v.scale,
      worldY: (mid.y - v.y) / v.scale,
    }
  }

  // Capture phase: runs for presses on cards *and* on empty space.
  const onPointerDownCapture = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 1) return
    stopAnimation()
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) {
      startPinch()
      setIsPanning(true)
    }
  }

  // Bubble phase: only presses on empty space get here (cards stop propagation).
  const onPointerDown = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    e.currentTarget.setPointerCapture(e.pointerId)
    if (pointers.current.size === 1) startPan({ x: e.clientX, y: e.clientY })
    setIsPanning(true)
  }

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const g = gesture.current
    if (!g) return

    if (g.type === 'pan') {
      const dx = e.clientX - g.startX
      const dy = e.clientY - g.startY
      if (!g.moved && Math.hypot(dx, dy) > 3) g.moved = true
      setView({ ...viewRef.current, x: g.viewX + dx, y: g.viewY + dy })
    } else if (g.type === 'pinch' && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()]
      const rect = viewportRef.current.getBoundingClientRect()
      const mid = { x: (a.x + b.x) / 2 - rect.left, y: (a.y + b.y) / 2 - rect.top }
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      const scale = Math.min(2.5, Math.max(0.1, g.startScale * (dist / g.startDist)))
      setView({ scale, x: mid.x - g.worldX * scale, y: mid.y - g.worldY * scale })
    }
  }

  const onPointerUp = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    const g = gesture.current
    pointers.current.delete(e.pointerId)

    // A tap on empty space (no movement) clears the selection.
    if (g?.type === 'pan' && !g.moved && e.type === 'pointerup') setSelectedId(null)

    if (pointers.current.size === 1) {
      // Lifting one finger of a pinch: continue as a pan with the other.
      const [remaining] = pointers.current.values()
      startPan(remaining)
      gesture.current.moved = true
    } else if (pointers.current.size === 0) {
      gesture.current = null
      setIsPanning(false)
    }
  }

  // ── Object callbacks (stable, so memoised cards don't re-render on pan) ─
  const getScale = useCallback(() => viewRef.current.scale, [viewRef])
  const handleSelect = useCallback(
    (id) => {
      setSelectedId(id)
      bringToFront(id)
    },
    [bringToFront],
  )
  const handleActivate = useCallback((item) => {
    if (isPreviewable(item)) setPreviewId(item.id)
  }, [])

  // ── Preview navigation ─────────────────────────────────────────────────
  const previewIndex = previewables.findIndex((i) => i.id === previewId)
  const stepPreview = useCallback(
    (dir) => {
      if (previewIndex < 0) return
      const next = previewables[(previewIndex + dir + previewables.length) % previewables.length]
      setPreviewId(next.id)
      setSelectedId(next.id)
    },
    [previewIndex, previewables],
  )

  // ── Keyboard shortcuts ─────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (previewId) setPreviewId(null)
        else if (selectedId) setSelectedId(null)
        else onClose()
        return
      }
      if (previewId) {
        if (e.key === 'ArrowLeft') stepPreview(-1)
        if (e.key === 'ArrowRight') stepPreview(1)
        return
      }
      if (e.target.closest?.('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === '+' || e.key === '=') zoomBy(1.25)
      else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.25)
      else if (e.key === '0') fitAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fitAll, onClose, previewId, selectedId, stepPreview, zoomBy])

  // Dot grid follows the camera; spacing grows coarser when zoomed far out.
  // Grid cells are 125 canvas units, so the grid zooms with the cards.
  // When zoomed far out, cells merge so the lines never get too dense.
  let grid = 125 * view.scale
  while (grid < 40) grid *= 2

  const previewItem = previewId ? itemsById[previewId] : null
  const zIndexOf = (id) => order.indexOf(id) + 1
  const counts = items.reduce((acc, i) => ({ ...acc, [i.category]: (acc[i.category] ?? 0) + 1 }), {})

  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive canvas of certificates, achievements and projects"
      className="fixed inset-0 z-50 overflow-hidden bg-white text-ink"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <p id="canvas-object-help" className="sr-only">
        Press Enter to select or open. Use arrow keys to move, hold Shift to move faster.
      </p>

      {/* ── Viewport: receives pan / pinch / wheel ── */}
      <div
        ref={viewportRef}
        onPointerDownCapture={onPointerDownCapture}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`absolute inset-0 select-none ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{
          touchAction: 'none', // we handle every touch gesture ourselves
          overscrollBehavior: 'none',
          backgroundImage: 'var(--grid-lines)',
          backgroundSize: `${grid}px ${grid}px`,
          backgroundPosition: `${view.x}px ${view.y}px`,
        }}
      >
        {/* ── World: everything inside moves with the camera ── */}
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})` }}
        >
          {items.map((item, index) => (
            <CanvasObject
              key={item.id}
              item={item}
              index={index}
              position={positions[item.id]}
              zIndex={zIndexOf(item.id)}
              selected={selectedId === item.id}
              getScale={getScale}
              isMultiTouch={isMultiTouch}
              onMove={moveTo}
              onSelect={handleSelect}
              onActivate={handleActivate}
            />
          ))}
        </div>

        {items.length === 0 && (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <div>
              <p className="font-hand text-4xl">nothing here yet!</p>
              <p className="mt-2 font-mono text-[13px] text-muted">Add items in src/canvas/canvasData.js</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Header ── */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 md:p-5">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-ink/10 bg-white/90 py-1.5 pl-1.5 pr-4 shadow-sm backdrop-blur">
          <span className="grid size-8 place-items-center rounded-full bg-ink font-mono text-[12px] text-white">ps</span>
          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-tight">Canvas</p>
            <p className="hidden font-mono text-[11px] text-muted sm:block">
              {items.length} items · drag to arrange
            </p>
          </div>
        </div>

        <p className="pointer-events-none mt-2 hidden rounded-full bg-white/70 px-4 py-2 font-mono text-[11px] text-muted backdrop-blur lg:block">
          drag cards · drag space to pan · ctrl / ⌘ + scroll to zoom · click to preview
        </p>

        <motion.button
          ref={closeRef}
          type="button"
          onClick={onClose}
          whileTap={{ scale: 0.95 }}
          className="pointer-events-auto flex h-11 items-center gap-2 rounded-full bg-ink pl-4 pr-2 text-white shadow-[0_8px_30px_rgb(17_18_18/0.2)]"
          aria-label="Close canvas and return to the portfolio"
        >
          <span className="label-mono text-[12px]">Close</span>
          <span className="grid size-7 place-items-center rounded-full bg-white/10">
            <X size={15} />
          </span>
        </motion.button>
      </div>

      {/* ── Legend (desktop) ── */}
      <ul className="pointer-events-none absolute bottom-5 left-5 hidden flex-col gap-1.5 font-mono text-[11px] text-muted xl:flex">
        {Object.entries(counts).map(([cat, n]) => (
          <li key={cat} className="flex items-center gap-2">
            <span className="size-2 rounded-full" style={{ background: categoryMeta[cat]?.color }} />
            {categoryMeta[cat]?.label ?? cat} · {n}
          </li>
        ))}
      </ul>

      {/* ── Toolbar ── */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 p-3 md:p-5">
        <AnimatePresence>
          {isModified && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur"
            >
              <Check size={12} className="text-mint" aria-hidden="true" /> layout saved in this browser
            </motion.p>
          )}
        </AnimatePresence>

        <div
          role="toolbar"
          aria-label="Canvas controls"
          className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-ink/10 bg-white p-1 shadow-[0_12px_40px_rgb(17_18_18/0.14)]"
        >
          <ToolButton label="Zoom out" onClick={() => zoomBy(1 / 1.25)}>
            <Minus size={17} />
          </ToolButton>
          <button
            type="button"
            onClick={recenter}
            title="Reset zoom to 100%"
            aria-label={`Zoom ${Math.round(view.scale * 100)} percent. Reset to 100 percent`}
            className="h-10 w-14 rounded-full font-mono text-[12px] tabular-nums transition-colors hover:bg-cloud"
          >
            {Math.round(view.scale * 100)}%
          </button>
          <ToolButton label="Zoom in" onClick={() => zoomBy(1.25)}>
            <Plus size={17} />
          </ToolButton>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <ToolButton label="Fit all objects" onClick={() => fitAll()} className="gap-1.5 sm:flex sm:px-3">
            <Maximize size={16} />
            <span className="hidden text-[13px] font-medium sm:inline">Fit all</span>
          </ToolButton>
          <ToolButton label="Recenter canvas" onClick={recenter} className="gap-1.5 sm:flex sm:px-3">
            <Crosshair size={16} />
            <span className="hidden text-[13px] font-medium sm:inline">Recenter</span>
          </ToolButton>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <ToolButton
            label="Reset arrangement"
            onClick={resetLayout}
            className={`gap-1.5 sm:flex sm:px-3 ${isModified ? '' : 'text-muted'}`}
          >
            <RotateCcw size={16} />
            <span className="hidden text-[13px] font-medium sm:inline">Reset</span>
          </ToolButton>
        </div>
      </div>

      {/* ── Preview modal ── */}
      <AnimatePresence>
        {previewItem && (
          <CertificateModal
            item={previewItem}
            onClose={() => setPreviewId(null)}
            onPrev={previewables.length > 1 ? () => stepPreview(-1) : undefined}
            onNext={previewables.length > 1 ? () => stepPreview(1) : undefined}
            position={`${previewIndex + 1} / ${previewables.length}`}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
