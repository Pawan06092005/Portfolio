import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, LayoutDashboard, MapPin } from 'lucide-react'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'
import HeroActivity from '../components/HeroActivity'
import { profile } from '../data/profile'

/*
 * Draggable stickers on the hero "desk", a small teaser of the canvas.
 * They live in their own area below the learning heatmap + photo, so they
 * never cover it. x/y are positions inside that area on large screens;
 * mx/my on phones and tablets.
 */
const DEVICON_CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons'

const STICKERS = [
  { label: 'React', logo: 'react/react-original', rotate: -8, x: '2%', y: '22%', mx: '2%', my: '3%' },
  { label: 'Node.js', logo: 'nodejs/nodejs-original', rotate: 6, x: '24%', y: '42%', mx: '36%', my: '10%' },
  { label: 'Express', logo: 'express/express-original', rotate: -4, x: '2%', y: '64%', mx: '2%', my: '36%' },
  { label: 'PostgreSQL', logo: 'postgresql/postgresql-original', rotate: 10, x: '62%', y: '26%', mx: '40%', my: '34%' },
  { label: 'MongoDB', logo: 'mongodb/mongodb-original', rotate: -12, x: '42%', y: '12%', mx: '68%', my: '0%' },
]

function StickerBoard({ constraintsRef }) {
  return (
    <div className="flex w-full flex-col lg:h-full">
      <HeroActivity />

      <div className="relative mt-8 h-[360px] lg:min-h-[320px] lg:flex-1">

        {STICKERS.map((s, i) => (
          <motion.div
            key={s.label}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.15}
            dragMomentum={false}
            whileHover={{ scale: 1.06, rotate: 0 }}
            whileDrag={{ scale: 1.12, rotate: 0, zIndex: 20, cursor: 'grabbing' }}
            initial={{ opacity: 0, scale: 0.6, rotate: s.rotate - 20 }}
            animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.5 + i * 0.08 }}
            style={{ '--x': s.x, '--y': s.y, '--mx': s.mx, '--my': s.my }}
            title={s.label}
            className="absolute left-[var(--mx)] top-[var(--my)] z-[4] grid size-[72px] cursor-grab touch-none select-none place-items-center rounded-full border border-ink/10 bg-white shadow-[0_10px_24px_rgb(17_18_18/0.12)] md:size-20 lg:left-[var(--x)] lg:top-[var(--y)]"
          >
            <img
              src={`${DEVICON_CDN}/${s.logo}.svg`}
              alt={s.label}
              draggable={false}
              className="pointer-events-none size-10 md:size-11"
            />
          </motion.div>
        ))}

        {/* Code-card sticker */}
        <motion.div
          drag
          dragConstraints={constraintsRef}
          dragElastic={0.15}
          dragMomentum={false}
          whileDrag={{ scale: 1.05, rotate: 0, zIndex: 20, cursor: 'grabbing' }}
          initial={{ opacity: 0, y: 30, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.9 }}
          style={{ right: '2%', bottom: 0 }}
          className="absolute z-[4] w-[230px] cursor-grab touch-none select-none rounded-[0_16px_16px_16px] bg-ink p-4 font-mono text-[12px] leading-relaxed text-white shadow-[0_18px_40px_rgb(17_18_18/0.25)] sm:w-[260px]"
        >
          <span className="text-white/40">// pawan.js</span>
          <br />
          <span className="text-lilac">const</span> builds = [<span className="text-note">'web'</span>,{' '}
          <span className="text-note">'mobile'</span>]
          <br />
          <span className="text-lilac">const</span> stack = <span className="text-sky">'MERN'</span>
          <br />
          <span className="text-mint">ship</span>(builds, stack)
        </motion.div>

        <p
          className="pointer-events-none absolute left-[4%] top-0 hidden -rotate-3 font-hand text-2xl text-muted lg:block"
          aria-hidden="true"
        >
          psst, these stickers are draggable ↘
        </p>
      </div>
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Hero({ onOpenCanvas }) {
  const constraintsRef = useRef(null)

  return (
    <section id="home" ref={constraintsRef} className="relative overflow-hidden px-4 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">

      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-1 mt-14 font-hand text-4xl text-rose md:mt-16 md:text-5xl"
            style={{ rotate: -3 }}
          >
            my name is
          </motion.p>

          <h1 className="font-display text-[clamp(56px,16vw,130px)] uppercase leading-[0.95] tracking-[0.01em] [font-synthesis:none] lg:text-[clamp(96px,9.5vw,160px)]">
            <motion.span variants={fadeUp} initial="hidden" animate="show" custom={1} className="block">
              Pawan
            </motion.span>
            <motion.span variants={fadeUp} initial="hidden" animate="show" custom={2} className="block">
              Suthar
            </motion.span>
          </h1>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-10 max-w-xl lg:mt-12">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px] text-ink-soft">
              <span className="rounded-full bg-ink px-3 py-1 text-base font-semibold text-white">{profile.role}</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" /> {profile.location}
              </span>
            </div>

            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight md:text-[28px]">{profile.tagline}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{profile.intro}</p>

            <ul className="mt-6 space-y-1.5 font-mono text-[15px] text-ink-soft md:text-base">
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-mint font " aria-hidden="true" /> Currently · {profile.currentRole}
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-sky" aria-hidden="true" /> Studying · {profile.education}
              </li>
              {profile.status && (
                <li className="flex items-center gap-2">
                  <span className="size-2 animate-pulse rounded-full bg-sun" aria-hidden="true" /> {profile.status}
                </li>
              )}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                Explore My Work <ArrowDown size={16} aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary">
                Contact Me <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SocialLinks />
              <button
                type="button"
                onClick={onOpenCanvas}
                className="group inline-flex items-center gap-2 font-mono text-[13px] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                <LayoutDashboard size={15} aria-hidden="true" />
                open my canvas
              </button>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-6 lg:pt-16">
          <StickerBoard constraintsRef={constraintsRef} />
        </div>
      </div>
    </section>
  )
}
