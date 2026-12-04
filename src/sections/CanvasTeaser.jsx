import { motion } from 'framer-motion'
import { ArrowRight, Hand, Move, ZoomIn } from 'lucide-react'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { canvasItems, categoryMeta } from '../canvas/canvasData'

/**
 * In-page invitation to the canvas. Shows a tiny, static "desk" preview of
 * the real canvas items and a button that opens the full workspace.
 */
export default function CanvasTeaser({ onOpenCanvas }) {
  const SHOWN = ['certificate', 'achievement', 'project']
  const counts = canvasItems.reduce((acc, item) => {
    if (SHOWN.includes(item.category)) acc[item.category] = (acc[item.category] ?? 0) + 1
    return acc
  }, {})
  // Pick image items round-robin across categories so the preview is varied.
  const byCategory = SHOWN.map((c) => canvasItems.filter((i) => i.category === c && i.image))
  const previews = []
  for (let round = 0; previews.length < 5 && byCategory.some((list) => list[round]); round++) {
    for (const list of byCategory) if (list[round] && previews.length < 5) previews.push(list[round])
  }
  const slots = [
    { left: '6%', top: '14%', rotate: -6 },
    { left: '34%', top: '6%', rotate: 4 },
    { left: '62%', top: '18%', rotate: -3 },
    { left: '18%', top: '52%', rotate: 3 },
    { left: '52%', top: '56%', rotate: -5 },
  ]

  return (
    <section aria-labelledby="canvas-teaser-title" className="px-4 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-ink text-white">
          <div className="grid lg:grid-cols-2">
            <div className="relative z-10 p-8 md:p-12 lg:p-16">
              <p className="label-mono text-white/50">The canvas</p>
              <p className="mt-6 -rotate-2 font-hand text-3xl text-sun md:text-4xl">my desk, but online</p>
              <h2 id="canvas-teaser-title" className="heading-tight mt-2 text-5xl font-bold md:text-7xl">
                Certificates, wins &amp; snapshots.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
                Instead of a gallery, everything lives on an open workspace. Drag things around, zoom in, and click any
                certificate to see it up close.
              </p>

              <ul className="mt-8 flex flex-wrap gap-2 font-mono text-[12px]">
                {Object.entries(counts).map(([cat, n]) => (
                  <li key={cat} className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5">
                    <span className="size-2 rounded-full" style={{ background: categoryMeta[cat]?.color ?? '#fff' }} />
                    {n} {categoryMeta[cat]?.label.toLowerCase() ?? cat}
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                onClick={onOpenCanvas}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-sun px-6 text-[15px] font-semibold text-ink"
              >
                Open the canvas <ArrowRight size={16} aria-hidden="true" />
              </motion.button>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-white/50">
                <li className="flex items-center gap-1.5">
                  <Hand size={14} aria-hidden="true" /> drag cards
                </li>
                <li className="flex items-center gap-1.5">
                  <Move size={14} aria-hidden="true" /> pan the space
                </li>
                <li className="flex items-center gap-1.5">
                  <ZoomIn size={14} aria-hidden="true" /> pinch or ctrl + scroll
                </li>
              </ul>
            </div>

            {/* Mini desk preview (decorative; the button opens the real one) */}
            <button
              type="button"
              onClick={onOpenCanvas}
              tabIndex={-1}
              aria-hidden="true"
              className="relative min-h-[320px] cursor-pointer overflow-hidden bg-[#1c1c1c] lg:min-h-[520px]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgb(255 255 255 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.07) 1px, transparent 1px)',
                backgroundSize: '90px 90px',
              }}
            >
              {previews.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: slots[i].rotate }}
                  whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.1 * i }}
                  className="absolute w-[38%] rounded-xl bg-white p-1.5 shadow-[0_20px_40px_rgb(0_0_0/0.4)]"
                  style={{ left: slots[i].left, top: slots[i].top }}
                >
                  <SmartImage src={item.image} alt="" className="aspect-[4/3] rounded-lg" />
                </motion.div>
              ))}
              <span className="absolute bottom-5 right-5 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[11px] text-white/70 backdrop-blur">
                click to open ↗
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
