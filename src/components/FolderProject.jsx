import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { ArrowUpRight, Folder, LayoutDashboard, Minus, Square, X } from 'lucide-react'
import SmartImage from './SmartImage'
import CodeCard from './CodeCard'
import { GithubIcon } from './BrandIcons'
import { hasLink } from '../utils/asset'

/** How far each folder sits below the previous one, so earlier tabs stay visible. */
const STACK_OFFSET = 30
/** Tabs step to the right like filing-cabinet dividers (wraps after 5). */
const TAB_STEP = 'min(210px, 19%)'

/**
 * One project as a file folder: a tab on top, a colored body, and the
 * screenshot shown inside a desktop-style window.
 *
 * Every folder is `position: sticky`, so while you scroll they pile on top of
 * each other. The folders underneath shrink slightly (scale is driven by the
 * section's scroll progress) to give the stack some depth.
 */
export default function FolderProject({ project, index, total, progress, onShowOnCanvas }) {
  const reducedMotion = useReducedMotion()
  const tabSlot = index % 5

  // Folder i shrinks from 1 to (1 - remaining * 0.04) as later folders arrive.
  const targetScale = 1 - (total - 1 - index) * 0.04
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])

  return (
    <div className="sticky top-0 flex h-[100svh] items-start justify-center pt-[11vh] md:pt-[12vh]">
      <motion.article
        style={{
          marginTop: index * STACK_OFFSET,
          scale: reducedMotion ? 1 : scale,
          transformOrigin: 'top center',
          color: project.accent,
        }}
        className="relative w-full"
        aria-labelledby={`project-${project.id}-title`}
      >
        {/* ── Tab ── */}
        <div
          className="absolute bottom-full flex h-11 w-[min(220px,34%)] items-end"
          style={{ left: `calc(${tabSlot} * ${TAB_STEP})` }}
          aria-hidden="true"
        >
          <div className="flex h-full flex-1 items-center gap-2 rounded-tl-[16px] bg-current px-4">
            <Folder size={15} className="shrink-0 text-ink" />
            <span className="truncate font-mono text-[12px] text-ink">project</span>
          </div>
          <svg viewBox="0 0 44 44" className="-ml-px h-11 w-11 shrink-0" preserveAspectRatio="none">
            <path d="M0 0 H6 Q14 0 18 8 L34 38 Q37 44 44 44 H0 Z" fill="currentColor" />
          </svg>
        </div>

        {/* ── Folder body ── */}
        <div
          className="relative grid h-[min(700px,calc(100svh-11vh-140px))] min-h-[480px] content-start gap-5 md:content-stretch overflow-hidden rounded-[28px] p-5 text-ink shadow-[0_-12px_40px_-18px_rgb(17_18_18/0.35)] md:grid-cols-12 md:gap-8 md:p-8 lg:p-10"
          style={{ borderTopLeftRadius: tabSlot === 0 ? 0 : 28, backgroundColor: project.accent }}
        >
          {/* faint lighter sheet so the color isn't flat */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 to-transparent" />

          {/* Text */}
          <div className="relative flex min-h-0 flex-col md:col-span-5">
            <div className="flex items-center justify-between gap-3 font-mono text-[12px]">
              <span className="rounded-full bg-white/70 px-3 py-1">{project.category}</span>
            </div>

            <h3
              id={`project-${project.id}-title`}
              className="heading-tight mt-4 text-[34px] font-extrabold md:mt-8 md:text-6xl lg:text-7xl"
            >
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 max-w-md text-[16px] leading-relaxed text-ink/80 md:mt-5 md:line-clamp-none md:text-[17px]">
              {project.description}
            </p>

            {project.metrics?.length > 0 && (
              <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-ink/15 pt-4 md:mt-6 md:gap-5 md:pt-5">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <dt className="mt-2 font-mono text-[10px] uppercase leading-snug tracking-wide text-ink/70 md:text-[11px]">
                      {m.label}
                    </dt>
                    <dd className="order-first text-[28px] font-medium leading-none tracking-tight md:text-[40px]">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-ink/15 bg-white/40 px-3 py-1 font-mono text-[11px]">
                  {tech}
                </li>
              ))}
            </ul>

            {/* Code snippet in the empty space under the stack (only on large screens with enough height, so the buttons never get pushed out) */}
            {/* The metrics row takes this space, so the code card only shows on projects without one. */}
            {!project.metrics?.length && (
              <CodeCard code={project.code} tilt={index % 2 ? 3 : -3} className="mt-7 ml-1 hidden lg:tall:block" />
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-auto md:pt-6">
              {hasLink(project.live) && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
                >
                  View project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {hasLink(project.github) && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/20 bg-white/50 px-4 text-[14px] font-medium transition-colors hover:border-ink"
                >
                  <GithubIcon size={15} /> Code
                </a>
              )}
              {project.canvasId && onShowOnCanvas && (
                <button
                  type="button"
                  onClick={() => onShowOnCanvas(project.canvasId)}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[13px] font-medium text-white transition-colors hover:bg-ink-soft"
                >
                  <LayoutDashboard size={14} aria-hidden="true" /> See on canvas
                </button>
              )}
            </div>
          </div>

          {/* Window with the screenshot */}
          <motion.div
            whileHover={{ y: -6, rotate: index % 2 ? 0.8 : -0.8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative order-first flex h-44 min-h-0 flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_24px_50px_-20px_rgb(17_18_18/0.45)] sm:h-56 md:order-none md:col-span-7 md:h-auto"
          >
            <div className="flex h-9 shrink-0 items-center gap-2 border-b border-ink/10 pl-3" aria-hidden="true">
              <Folder size={14} className="shrink-0" style={{ color: project.accent }} fill="currentColor" />
              <span className="truncate font-mono text-[11px] text-muted">
                C:\projects\{project.id}
              </span>
              <span className="ml-auto flex h-full">
                <span className="grid w-10 place-items-center text-muted">
                  <Minus size={13} />
                </span>
                <span className="grid w-10 place-items-center text-muted">
                  <Square size={11} />
                </span>
                <span className="grid w-10 place-items-center text-muted transition-colors hover:bg-rose hover:text-white">
                  <X size={14} />
                </span>
              </span>
            </div>
            <SmartImage src={project.image} alt={`${project.title} preview`} className="min-h-0 flex-1" imgClassName="object-top" />
          </motion.div>
        </div>
      </motion.article>
    </div>
  )
}
