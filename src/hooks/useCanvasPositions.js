import { useCallback, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'pawan-portfolio:canvas-layout:v1'

function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null // private mode, blocked storage or corrupt JSON
  }
}

function writeSaved(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    /* storage unavailable: positions still live in memory for this session */
  }
}

/**
 * Owns where every canvas object sits and which one is on top.
 *
 * - Positions start from `initialX/initialY` in canvasData.js.
 * - With `persist`, they are saved to localStorage and restored on reload.
 * - Each saved position remembers the initial position it was based on. If
 *   you later change an item's initialX/initialY in the config, the stale
 *   saved position is ignored so your new layout shows up.
 *
 * This hook lives in App (not inside the canvas) so the arrangement also
 * survives closing and reopening the canvas, even with persistence off.
 */
export function useCanvasPositions(items, { persist = true } = {}) {
  const initial = useMemo(
    () => Object.fromEntries(items.map((i) => [i.id, { x: i.initialX ?? 0, y: i.initialY ?? 0 }])),
    [items],
  )

  const [state, setState] = useState(() => {
    const saved = persist ? readSaved() : null
    const positions = { ...initial }
    for (const item of items) {
      const s = saved?.positions?.[item.id]
      const valid = s && Number.isFinite(s.x) && Number.isFinite(s.y)
      if (valid && s.ix === item.initialX && s.iy === item.initialY) positions[item.id] = { x: s.x, y: s.y }
    }
    // Keep saved stacking order, drop removed ids, append new ones.
    const ids = items.map((i) => i.id)
    const savedOrder = Array.isArray(saved?.order) ? saved.order.filter((id) => ids.includes(id)) : []
    const order = [...savedOrder, ...ids.filter((id) => !savedOrder.includes(id))]
    return { positions, order }
  })

  // Save (debounced) whenever the layout changes.
  useEffect(() => {
    if (!persist) return
    const t = setTimeout(() => {
      const positions = {}
      for (const item of items) {
        const p = state.positions[item.id]
        if (p) positions[item.id] = { x: Math.round(p.x), y: Math.round(p.y), ix: item.initialX, iy: item.initialY }
      }
      writeSaved({ positions, order: state.order })
    }, 200)
    return () => clearTimeout(t)
  }, [state, items, persist])

  const moveTo = useCallback((id, x, y) => {
    setState((s) => ({ ...s, positions: { ...s.positions, [id]: { x, y } } }))
  }, [])

  const bringToFront = useCallback((id) => {
    setState((s) =>
      s.order[s.order.length - 1] === id ? s : { ...s, order: [...s.order.filter((o) => o !== id), id] },
    )
  }, [])

  const reset = useCallback(() => {
    setState({ positions: { ...initial }, order: items.map((i) => i.id) })
  }, [initial, items])

  const isModified = items.some((i) => {
    const p = state.positions[i.id]
    return p && (p.x !== initial[i.id].x || p.y !== initial[i.id].y)
  })

  return { positions: state.positions, order: state.order, moveTo, bringToFront, reset, isModified }
}
