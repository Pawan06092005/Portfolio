import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LayoutDashboard } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import { profile } from '../data/profile'

export const MENU_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'canvas', label: 'Canvas', isCanvas: true },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = MENU_ITEMS.filter((i) => !i.isCanvas).map((i) => i.id)

/**
 * The only navigation on the page: a compact pill fixed to the top-right
 * that opens a small popover. No traditional navbar.
 */
export default function FloatingMenu({ onOpenCanvas, hidden = false }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const panelRef = useRef(null)
  const buttonRef = useRef(null)

  // Close on Escape / outside click, and move focus into the panel on open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!panelRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onClick)
    panelRef.current?.querySelector('a,button')?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  const go = (item) => (e) => {
    e.preventDefault()
    setOpen(false)
    if (item.isCanvas) {
      onOpenCanvas()
      return
    }
    const el = document.getElementById(item.id)
    if (!el) return
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    // Move keyboard focus to the section for screen-reader / keyboard users.
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
    const base = window.location.pathname + window.location.search
    history.replaceState(null, '', item.id === 'home' ? base : `${base}#${item.id}`)
  }

  if (hidden) return null

  return (
    <div className="fixed right-4 top-4 z-40 flex flex-col items-end md:right-6 md:top-6">
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="floating-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        whileTap={{ scale: 0.95 }}
        className="group flex h-11 items-center gap-3 rounded-full bg-ink pl-5 pr-2 text-white shadow-[0_8px_30px_rgb(17_18_18/0.18)]"
      >
        <span className="label-mono text-[12px]">{open ? 'Close' : 'Menu'}</span>
        <span className="relative grid size-7 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-sun group-hover:text-ink">
          <motion.span
            className="absolute h-[1.5px] w-3 rounded bg-current"
            animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3 }}
          />
          <motion.span
            className="absolute h-[1.5px] w-3 rounded bg-current"
            animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3 }}
          />
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="floating-menu"
            ref={panelRef}
            aria-label="Site sections"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top right' }}
            className="mt-2 w-[min(280px,calc(100vw-2rem))] rounded-[24px] border border-ink/10 bg-white p-2 shadow-[0_24px_60px_rgb(17_18_18/0.18)]"
          >
            <ul>
              {MENU_ITEMS.map((item, i) => {
                const isActive = !item.isCanvas && active === item.id
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                  >
                    <a
                      href={item.isCanvas ? '#canvas' : `#${item.id}`}
                      onClick={go(item)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors ${
                        item.isCanvas ? 'my-1 bg-sun hover:bg-[#f4c24d]' : isActive ? 'bg-cloud' : 'hover:bg-cloud'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-muted group-hover:text-ink">0{i + 1}</span>
                      <span className="flex-1 text-[17px] font-semibold tracking-tight">{item.label}</span>
                      {item.isCanvas ? (
                        <LayoutDashboard size={16} aria-hidden="true" />
                      ) : isActive ? (
                        <span className="size-1.5 rounded-full bg-ink" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight
                          size={15}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </motion.li>
                )
              })}
            </ul>
            <p className="mt-1 border-t border-line px-3 pb-1 pt-3 font-mono text-[11px] text-muted">
              {profile.name} · {profile.role}
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
