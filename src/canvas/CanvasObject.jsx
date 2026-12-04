import { memo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, BadgeCheck, Maximize2, Mail } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import TodoFlag from '../components/TodoFlag'
import { profile } from '../data/profile'
import { categoryMeta } from './canvasData'

/** Distance (screen px) a pointer must travel before a press becomes a drag. */
const DRAG_THRESHOLD = 4
const KEY_STEP = 10

/** Item types that open the large preview when clicked. */
export function isPreviewable(item) {
  return Boolean(item.image) && ['certificate', 'achievement', 'project'].includes(item.category)
}

/* ────────────────────────── Card faces ────────────────────────── */

function CertificateFace({ item }) {
  return (
    <div className="flex h-full flex-col rounded-[18px] bg-white p-2.5 shadow-[0_1px_0_rgb(17_18_18/0.06),0_18px_40px_-12px_rgb(17_18_18/0.25)]">
      <SmartImage src={item.image} alt={item.title} className="min-h-0 flex-1 rounded-xl" />
      <div className="flex items-start justify-between gap-3 px-1.5 pb-1 pt-3">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-bold tracking-tight">{item.title}</p>
          <p className="truncate font-mono text-[11px] text-muted">
            {[item.issuer, item.date].filter(Boolean).join(' · ')}
          </p>
        </div>
        <BadgeCheck size={18} className="mt-0.5 shrink-0 text-sky" aria-hidden="true" />
      </div>
    </div>
  )
}

function AchievementFace({ item }) {
  return (
    <div
      className="flex h-full flex-col rounded-[26px] p-5 shadow-[0_18px_40px_-12px_rgb(17_18_18/0.3)]"
      style={{ background: item.color ?? 'var(--color-sun)' }}
    >
      <div className="flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-full bg-white">
          <Award size={20} aria-hidden="true" />
        </span>
        {item.date && <span className="font-mono text-[11px] text-ink/70">{item.date}</span>}
      </div>
      <p className="mt-4 text-[24px] font-extrabold leading-[1.05] tracking-tight">{item.title}</p>
      {item.issuer && <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink/70">{item.issuer}</p>}
      {item.image ? (
        <SmartImage src={item.image} alt={item.title} className="mt-4 min-h-0 flex-1 rounded-2xl" />
      ) : (
        <p className="mt-auto pt-3 text-[13px] leading-snug text-ink/80">{item.description}</p>
      )}
    </div>
  )
}

function ProjectFace({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-ink/10 bg-white shadow-[0_18px_40px_-12px_rgb(17_18_18/0.28)]">
      <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-ink/10 px-3">
        <span className="size-2.5 rounded-full bg-coral" />
        <span className="size-2.5 rounded-full bg-sun" />
        <span className="size-2.5 rounded-full bg-mint" />
        <span className="ml-2 truncate font-mono text-[11px] text-muted">{item.title}</span>
      </div>
      <SmartImage src={item.image} alt={`${item.title} screenshot`} className="min-h-0 flex-1" />
      <div className="shrink-0 px-4 py-3">
        <p className="text-[16px] font-bold tracking-tight">{item.title}</p>
        <p className="truncate text-[12px] text-muted">{item.description}</p>
      </div>
    </div>
  )
}

function NoteFace({ item }) {
  return (
    <div
      className="relative flex h-full flex-col rounded-[4px] p-6 pt-8 shadow-[0_18px_30px_-14px_rgb(17_18_18/0.35)]"
      style={{ background: item.color ?? 'var(--color-note)' }}
    >
      {/* strip of tape */}
      <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-white/60 shadow-sm" />
      <p className="font-hand text-[34px] leading-none">{item.title}</p>
      <p className="mt-3 font-hand text-[22px] leading-[1.15] text-ink/80">{item.description}</p>
    </div>
  )
}

function LinksFace({ item }) {
  const links = [
    { label: 'GitHub', href: profile.github, Icon: GithubIcon },
    { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
    { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
  ]
  return (
    <div className="flex h-full flex-col rounded-[26px] bg-ink p-5 text-white shadow-[0_18px_40px_-12px_rgb(17_18_18/0.45)]">
      <p className="label-mono text-[11px] text-white/50">{item.title}</p>
      <ul className="mt-3 flex flex-1 flex-col justify-between">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            {/* data-nodrag: pressing a link should follow it, not start a drag */}
            <a
              data-nodrag
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="flex items-center gap-3 rounded-xl px-2 py-2 text-[17px] font-semibold transition-colors hover:bg-white/10"
            >
              <Icon size={18} /> {label}
              <span className="ml-auto text-white/40">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const FACES = {
  certificate: CertificateFace,
  achievement: AchievementFace,
  project: ProjectFace,
  note: NoteFace,
  links: LinksFace,
}

/* ───────────────────────── Canvas object ───────────────────────── */

/**
 * One draggable item on the canvas.
 *
 * Dragging uses raw Pointer Events (mouse, pen and touch in one API):
 *  1. pointerdown captures the pointer on this element, so moves keep
 *     arriving even if the cursor leaves the card or the window.
 *  2. pointermove converts the screen delta to world units by dividing by
 *     the current zoom (getScale), then updates the stored position.
 *  3. pointerup with less than DRAG_THRESHOLD of travel counts as a click
 *     and activates the item (select / open preview).
 * `touch-action: none` on the card stops touch drags from scrolling or
 * zooming the page, and stopPropagation stops the canvas from panning.
 */
function CanvasObject({ item, position, zIndex, index, selected, getScale, isMultiTouch, onMove, onSelect, onActivate }) {
  const drag = useRef(null)
  const [dragging, setDragging] = useState(false)
  const Face = FACES[item.category] ?? CertificateFace
  const rotation = item.rotation ?? 0
  const previewable = isPreviewable(item)

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.stopPropagation() // never pan the canvas when pressing a card
    // A second finger means pinch-zoom (handled by CanvasView), not a drag.
    if (isMultiTouch() || e.target.closest('[data-nodrag]')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.focus({ preventScroll: true })
    onSelect(item.id)
    drag.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: position.x,
      originY: position.y,
      moved: false,
    }
  }

  const handlePointerMove = (e) => {
    const d = drag.current
    if (!d || d.pointerId !== e.pointerId || d.cancelled) return
    if (isMultiTouch()) {
      // Pinch started while this card was held: drop the drag, keep the card put.
      d.cancelled = true
      setDragging(false)
      return
    }
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
      d.moved = true
      setDragging(true)
    }
    const scale = getScale()
    onMove(item.id, d.originX + dx / scale, d.originY + dy / scale)
  }

  const endDrag = (e, cancelled = false) => {
    const d = drag.current
    if (!d || d.pointerId !== e.pointerId) return
    drag.current = null
    setDragging(false)
    if (!cancelled && !d.cancelled && !d.moved) onActivate(item)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(item.id)
      onActivate(item)
      return
    }
    const step = e.shiftKey ? KEY_STEP * 5 : KEY_STEP
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    if (moves[e.key]) {
      e.preventDefault()
      onSelect(item.id)
      onMove(item.id, position.x + moves[e.key][0], position.y + moves[e.key][1])
    }
  }

  const spring = { type: 'spring', stiffness: 380, damping: 30 }
  const meta = categoryMeta[item.category]

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`${meta?.label.replace(/s$/, '') ?? 'Item'}: ${item.title}`}
      aria-pressed={selected}
      aria-describedby="canvas-object-help"
      data-canvas-object
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => endDrag(e)}
      onPointerCancel={(e) => endDrag(e, true)}
      onLostPointerCapture={(e) => endDrag(e, true)}
      onKeyDown={handleKeyDown}
      initial={{ x: position.x, y: position.y, rotate: rotation, opacity: 0, scale: 0.85 }}
      animate={{
        x: position.x,
        y: position.y,
        opacity: 1,
        rotate: dragging ? rotation * 0.4 + 1.5 : rotation,
        scale: dragging ? 1.04 : 1,
      }}
      whileHover={dragging ? undefined : { scale: 1.015 }}
      transition={{
        // While dragging, follow the pointer 1:1. Otherwise spring (reset, arrow keys).
        x: dragging ? { duration: 0 } : spring,
        y: dragging ? { duration: 0 } : spring,
        opacity: { duration: 0.4, delay: index * 0.035 },
        default: spring,
      }}
      style={{ width: item.width, height: item.height, zIndex, touchAction: 'none' }}
      className={`group absolute left-0 top-0 select-none outline-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
    >
      {/* drop shadow that grows while lifted */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-[26px] transition-shadow duration-300 ${
          dragging ? 'shadow-[0_40px_80px_-20px_rgb(17_18_18/0.45)]' : ''
        }`}
      />
      <Face item={item} />

      {/* selection frame + label, Figma style */}
      <div
        className={`pointer-events-none absolute -inset-2 rounded-[30px] border-2 transition-opacity duration-150 ${
          selected ? 'border-ink opacity-100' : 'border-ink/30 opacity-0 group-focus-visible:opacity-100'
        }`}
      />
      {selected && (
        <div className="pointer-events-none absolute -top-9 left-0 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] text-white">
          <span className="size-1.5 rounded-full" style={{ background: meta?.color }} />
          {meta?.label.replace(/s$/, '').toLowerCase()}
          {previewable && (
            <>
              <span className="text-white/40">·</span>
              <Maximize2 size={11} aria-hidden="true" /> click to preview
            </>
          )}
        </div>
      )}
      {item.sample && <TodoFlag label="sample" className="absolute -right-2 -top-2" />}
    </motion.div>
  )
}

export default memo(CanvasObject)
