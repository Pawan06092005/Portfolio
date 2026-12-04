import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, MapPin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import TodoFlag from '../components/TodoFlag'
import { experience } from '../data/experience'
import { IS_DEV, asset } from '../utils/asset'

/**
 * Scroll-driven sideways row only where it works well: wide, tall-enough
 * screens without reduced motion. Everywhere else the row is swipeable.
 */
const PIN_QUERY = '(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)'

/** Rows [header, body] are shared by every card (subgrid), so headers line up. */
const ROW_CLASS = 'grid grid-flow-col grid-rows-[auto_1fr]'

const arrowClass =
  'grid size-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white'

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

function MetaRow({ Icon, children }) {
  return (
    <p className="flex items-center gap-2.5 text-[15px] text-ink-soft">
      <Icon size={16} className="shrink-0 text-muted" aria-hidden="true" />
      {children}
    </p>
  )
}

function ExperienceCard({ item, index: i }) {
  return (
    <motion.li
      key={item.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ delay: 0.06 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      // Subgrid keeps the header blocks in a row the same height.
      className={`group row-span-2 grid snap-start grid-rows-subgrid gap-y-0 overflow-hidden rounded-[24px] border border-ink/10 bg-white transition-[border-color,box-shadow] duration-200 hover:border-ink/25 hover:shadow-[0_12px_40px_-16px_rgba(17,18,18,0.18)] ${
        item.sample ? 'opacity-60' : ''
      }`}
    >
      {/* Header block; an optional cover image sits behind it under a dark tint. */}
      <div
        className={`relative border-b border-ink/10 px-6 pb-6 pt-5 text-center md:px-7 ${
          item.cover ? 'bg-ink bg-cover bg-center' : 'bg-cloud'
        }`}
        style={item.cover ? { backgroundImage: `url(${asset(item.cover)})` } : undefined}
      >
        {item.cover && <span aria-hidden="true" className="absolute inset-0 bg-ink/55" />}
        <div className="relative flex items-center justify-center gap-2">
          <span className="rounded-full border border-ink/10 bg-white px-2.5 py-0.5 label-mono text-[10px] text-ink-soft">
            {item.type}
          </span>
          {item.sample && <TodoFlag label="sample" />}
        </div>
        <h3 className={`relative mt-4 text-2xl font-bold leading-tight tracking-tight ${item.cover ? 'text-white' : ''}`}>
          {item.title}
        </h3>
        {item.org && (
          <p className={`relative mt-1 text-[15px] font-medium ${item.cover ? 'text-white/80' : 'text-ink-soft'}`}>
            {item.org}
          </p>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-5 px-6 py-6 md:px-7">
        {(item.period || item.location) && (
          <div className="space-y-2">
            {item.period && <MetaRow Icon={Calendar}>{item.period}</MetaRow>}
            {item.location && <MetaRow Icon={MapPin}>{item.location}</MetaRow>}
          </div>
        )}

        {item.description && <p className="text-[15px] leading-relaxed text-ink-soft">{item.description}</p>}

        {item.achievements?.length > 0 && (
          <div>
            <h4 className="text-[15px] font-bold">{item.achievementsTitle || 'Key Achievements'}</h4>
            <ul className="mt-3 space-y-2.5">
              {item.achievements.map((text) => (
                <li key={text} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full bg-cloud"
                  >
                    <span className="size-1.5 rounded-full bg-ink/70" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.skills?.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Skills used">
            {item.skills.map((skill) => (
              <li key={skill} className="rounded-full border border-ink/10 bg-cloud px-2.5 py-0.5 font-mono text-[11px] text-ink-soft">
                {skill}
              </li>
            ))}
          </ul>
        )}

        {item.links?.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-1">
            {item.links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {link.label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

      </div>
    </motion.li>  )
}

/**
 * Desktop: the section pins while you scroll, and vertical scroll slides the
 * cards sideways. The pinned area is exactly as tall as the sideways
 * distance, so the page carries on as soon as the last card is in view.
 */
function PinnedRow({ entries }) {
  const areaRef = useRef(null)
  const frameRef = useRef(null)
  const rowRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const dist = useMotionValue(0)

  useEffect(() => {
    const measure = () => {
      const d = Math.max(0, rowRef.current.offsetWidth - frameRef.current.clientWidth)
      dist.set(d)
      setDistance(d)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(rowRef.current)
    ro.observe(frameRef.current)
    return () => ro.disconnect()
  }, [dist])

  const { scrollYProgress } = useScroll({ target: areaRef, offset: ['start start', 'end end'] })
  const x = useTransform(() => -scrollYProgress.get() * dist.get())
  const smoothX = useSpring(x, { stiffness: 140, damping: 30, mass: 0.3 })

  return (
    <div ref={areaRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-8">
          <div ref={frameRef}>
            <motion.ul ref={rowRef} style={{ x: smoothX }} className={`${ROW_CLASS} w-max auto-cols-[min(500px,38vw)] gap-x-6`}>
              {entries.map((item, i) => (
                <ExperienceCard key={item.id} item={item} index={i} />
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Phones, tablets and reduced motion: a native swipeable row with arrows. */
function SwipeRow({ entries }) {
  const rowRef = useRef(null)

  // Scroll the row by one card (card width + gap).
  const scroll = (dir) => {
    const row = rowRef.current
    const card = row?.querySelector('li')
    if (!row || !card) return
    row.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 md:px-8">
      <div className="mb-5 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous roles" className={arrowClass}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next roles" className={arrowClass}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <ul
        ref={rowRef}
        className={`${ROW_CLASS} no-scrollbar snap-x snap-mandatory auto-cols-[88%] gap-x-5 overflow-x-auto pb-2 sm:auto-cols-[400px] lg:auto-cols-[430px]`}
      >
        {entries.map((item, i) => (
          <ExperienceCard key={item.id} item={item} index={i} />
        ))}
      </ul>
    </div>
  )
}

export default function Experience() {
  // Sample entries are templates: visible while developing, hidden in production.
  const entries = experience.filter((e) => IS_DEV || !e.sample)
  const pinned = useMediaQuery(PIN_QUERY)
  if (entries.length === 0) return null

  return (
    <section id="experience" className="pb-24 pt-24 md:pb-32 md:pt-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <SectionHeading index="05" label="Experience" kicker="along the way" title="Roles & activities." />
      </div>
      {pinned ? <PinnedRow entries={entries} /> : <SwipeRow entries={entries} />}
    </section>
  )
}
