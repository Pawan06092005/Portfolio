import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { asset, hasLink } from '../utils/asset'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { categoryMeta } from './canvasData'

/**
 * Lightbox for certificates, achievements and project snapshots.
 * Escape closes it, ←/→ step through the other previewable items.
 * (Key handling lives in CanvasView so Escape closes only the top layer.)
 */
export default function CertificateModal({ item, onClose, onPrev, onNext, position }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  useFocusTrap(dialogRef)

  useEffect(() => {
    closeRef.current?.focus()
  }, [item.id])

  const original = hasLink(item.file) ? item.file : hasLink(item.link) ? item.link : item.image
  const originalLabel = hasLink(item.file) ? 'Open original' : hasLink(item.link) ? 'Visit project' : 'Open full image'
  const meta = categoryMeta[item.category]

  return (
    <motion.div
      ref={dialogRef}
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-title"
    >
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl md:flex-row"
      >
        <div className="relative min-h-[220px] flex-1 bg-cloud p-3 sm:p-6 md:min-h-[460px]">
          <SmartImage key={item.image} src={item.image} alt={item.title} fit="contain" className="h-full min-h-[200px] w-full rounded-xl bg-transparent md:min-h-[420px]" />
        </div>

        <aside className="flex w-full shrink-0 flex-col overflow-y-auto p-6 md:w-[320px] md:p-8">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full bg-cloud px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
              <span className="size-2 rounded-full" style={{ background: meta?.color }} />
              {meta?.label.replace(/s$/, '')}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="grid size-10 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          <h2 id="preview-title" className="mt-6 text-3xl font-bold leading-tight tracking-tight">
            {item.title}
          </h2>
          {(item.issuer || item.date) && (
            <dl className="mt-4 space-y-2 font-mono text-[13px]">
              {item.issuer && (
                <div className="flex gap-3">
                  <dt className="w-14 text-muted">Issuer</dt>
                  <dd>{item.issuer}</dd>
                </div>
              )}
              {item.date && (
                <div className="flex gap-3">
                  <dt className="w-14 text-muted">Date</dt>
                  <dd>{item.date}</dd>
                </div>
              )}
            </dl>
          )}
          {item.description && <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{item.description}</p>}

          <div className="mt-8 flex flex-col gap-3 md:mt-auto md:pt-8">
            {original && (
              <a
                href={asset(original)}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
              >
                {originalLabel} <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            {(onPrev || onNext) && (
              <div className="flex items-center justify-between font-mono text-[12px] text-muted">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous item"
                  className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink"
                >
                  <ChevronLeft size={18} />
                </button>
                <span>{position}</span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next item"
                  className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </aside>
      </motion.div>
    </motion.div>
  )
}
