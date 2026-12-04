import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Code2, Zap } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CodeCard from '../components/CodeCard'
import { about, profile } from '../data/profile'
import { asset } from '../utils/asset'

/** Small square sticker that sits inline with the lead text. */
function InlineTile({ className = '', rotate = 0, children }) {
  return (
    <span
      className={`mx-[0.15em] inline-grid size-[0.9em] translate-y-[0.1em] place-items-center overflow-hidden rounded-[0.2em] align-baseline ${className}`}
      style={{ rotate: `${rotate}deg` }}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}

/** The four little square handles on the corners of a selected frame. */
function FrameHandles() {
  const pos = ['-left-[6px] -top-[6px]', '-right-[6px] -top-[6px]', '-left-[6px] -bottom-[6px]', '-right-[6px] -bottom-[6px]']
  return pos.map((p) => (
    <span key={p} className={`absolute ${p} size-[11px] border border-sun bg-white`} aria-hidden="true" />
  ))
}

export default function About() {
  const frameRef = useRef(null)
  const leadWords = about.leadEnd.trim().split(' ')
  const leadLast = leadWords.pop()
  const leadStart = leadWords.join(' ')
  const drag = {
    drag: true,
    dragConstraints: frameRef,
    dragElastic: 0.15,
    dragMomentum: false,
    whileDrag: { scale: 1.04, rotate: 0, zIndex: 30, cursor: 'grabbing' },
  }

  return (
    <section id="about" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index="01" label="About" kicker="about me!" title="What's up." />

        <Reveal className="relative mx-auto mt-6 max-w-[1080px]">
          {/* frame label, like a Figma frame name */}
          <span className="absolute -top-7 left-0 bg-sun px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
            about me
          </span>

          <div ref={frameRef} className="relative border border-sun px-5 py-8 sm:px-10 md:px-14 md:py-14">
            <FrameHandles />

            {/* Lead sentence with inline stickers */}
            <p className="max-w-[880px] text-[30px] font-medium leading-[1.15] tracking-tight sm:text-[40px] md:text-[48px]">
              I'm {profile.firstName}
             
              {' '}{about.leadMiddle}
              
              {leadStart}{' '}
              {/* last word + sticker + full stop never split across lines */}
              <span className="whitespace-nowrap">
                {leadLast}
                <InlineTile rotate={-10} className="bg-rose text-white">
                  <Code2 size="0.62em" strokeWidth={2.6} />
                </InlineTile>
                .
              </span>
            </p>

            <div className="mt-8 max-w-[760px] space-y-4 text-[16px] leading-relaxed text-ink-soft md:mt-10 md:text-[17px]">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Notes + polaroid */}
            <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-6">
              <div className="relative md:col-span-8">
                {about.notes.map((note, i) => (
                  <motion.p
                    key={i}
                    {...drag}
                    initial={{ opacity: 0, y: 20, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 3 : -1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.15 * i }}
                    className={`relative max-w-[420px] cursor-grab touch-none select-none bg-[#f5dda1] p-5 text-[15px] leading-relaxed text-ink shadow-[0_10px_24px_-12px_rgb(17_18_18/0.35)] md:text-[16px] ${
                      i % 2 ? 'mt-5 sm:ml-[28%]' : ''
                    }`}
                  >
                    {note}
                  </motion.p>
                ))}
              </div>

              <div className="flex flex-col items-center gap-8 md:col-span-4">
                <CodeCard code={about.code} tilt={-4} className="max-w-[300px]" />
                <motion.figure
                  {...drag}
                  initial={{ opacity: 0, y: 20, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 4 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.3 }}
                  className="w-[190px] cursor-grab touch-none select-none bg-white p-2.5 pb-3 shadow-[0_16px_34px_-12px_rgb(17_18_18/0.4)] ring-1 ring-ink/5 md:w-[220px]"
                >
                  <img
                    src={asset(about.photo)}
                    alt={`Photo of ${profile.name}`}
                    className="aspect-square w-full bg-cloud object-cover"
                    draggable={false}
                  />
                  <figcaption className="mt-2 text-center font-hand text-2xl leading-none">it's me</figcaption>
                </motion.figure>
              </div>
            </div>

            <p className="pointer-events-none mt-8 text-right font-mono text-[11px] text-muted md:absolute md:bottom-3 md:right-4 md:mt-0">
              psst, the notes and photo are draggable
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
