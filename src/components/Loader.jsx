import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

/**
 * Full-screen loading screen.
 *
 * The counter runs to 100% over a short minimum time, but holds at ~92%
 * until fonts and the page have actually finished loading (with a safety
 * timeout), so it never sits at 100% while things are still popping in.
 * Then it calls `onDone`; App removes it and it slides up off the screen.
 */
/* Four long faces of the box, in roll order. Each shows the same command. */
const FACES = [
  { transform: 'translateZ(calc(var(--h) / 2))', cls: 'bg-ink text-white', prompt: 'text-mint' },
  { transform: 'rotateX(90deg) translateZ(calc(var(--h) / 2))', cls: 'bg-sun text-ink', prompt: 'text-ink/50' },
  { transform: 'rotateX(180deg) translateZ(calc(var(--h) / 2))', cls: 'bg-sky text-ink', prompt: 'text-ink/50' },
  { transform: 'rotateX(-90deg) translateZ(calc(var(--h) / 2))', cls: 'bg-mint text-ink', prompt: 'text-ink/50' },
]

/**
 * A rectangular "dice" in 3D: a long box with "npm run portfolio" on every
 * side. It rolls a quarter turn, pauses, rolls again, and gently sways left
 * and right so you can see it's a solid box. Pure CSS 3D transforms.
 * Box size comes from --w (length) and --h (height = depth).
 */
function DiceBox({ reducedMotion }) {
  return (
    <div
      className="mx-auto [--h:58px] [--w:min(300px,82vw)] sm:[--w:420px] md:[--h:84px] md:[--w:560px]"
      style={{ perspective: 1200 }}
      aria-hidden="true"
    >
      {/* outer: slow side-to-side sway */}
      <motion.div
        style={{ transformStyle: 'preserve-3d', rotateX: -12 }}
        animate={reducedMotion ? undefined : { rotateY: [-16, 16, -16] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* inner: dice roll, quarter turn then pause */}
        <motion.div
          className="relative h-[var(--h)] w-[var(--w)]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={reducedMotion ? undefined : { rotateX: [0, -90, -90, -180, -180, -270, -270, -360, -360] }}
          transition={{
            duration: 5.6,
            repeat: Infinity,
            ease: [0.7, 0, 0.3, 1],
            times: [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1],
          }}
        >
          {FACES.map((face, i) => (
            <div
              key={i}
              className={`absolute inset-0 flex items-center justify-center gap-3 rounded-md border-2 border-ink font-mono text-[17px] font-medium sm:text-[22px] md:text-[30px] ${face.cls}`}
              style={{ transform: face.transform, backfaceVisibility: 'hidden' }}
            >
              <span className={face.prompt}>$</span>
              <span>npm run portfolio</span>
              <span className="inline-block h-[0.9em] w-[0.5em] animate-pulse bg-current" />
            </div>
          ))}
          {/* end caps */}
          {[-90, 90].map((deg) => (
            <div
              key={deg}
              className="absolute left-1/2 top-0 h-[var(--h)] w-[var(--h)] -translate-x-1/2 rounded-md border-2 border-ink bg-ink"
              style={{ transform: `rotateY(${deg}deg) translateZ(calc(var(--w) / 2))` }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Loader({ onDone }) {
  const reducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    let ready = false
    let raf = 0
    let finishTimer = 0
    const minTime = reducedMotion ? 500 : 2400
    const start = performance.now()

    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })
    Promise.all([pageLoaded, document.fonts?.ready]).then(() => {
      ready = true
    })
    const safety = setTimeout(() => {
      ready = true
    }, 7000)

    let value = 0
    const tick = (now) => {
      const t = Math.min(1, (now - start) / minTime)
      let target = (1 - Math.pow(1 - t, 3)) * 100 // ease-out
      if (!ready) target = Math.min(target, 92)
      value += (target - value) * 0.12
      if (target === 100 && value > 99.6) value = 100
      setProgress(value)
      if (value >= 100) {
        finishTimer = setTimeout(() => doneRef.current?.(), 450)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(safety)
      clearTimeout(finishTimer)
      document.body.style.overflow = overflow
    }
  }, [reducedMotion])

  const pct = Math.round(progress)

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-paper p-5 md:p-10"
      style={{ backgroundImage: 'var(--grid-lines)', backgroundSize: 'var(--grid-size) var(--grid-size)' }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="-rotate-3 font-hand text-3xl text-rose md:text-4xl"
        >
          hold on, setting up my desk…
        </motion.p>
        <p className="label-mono hidden text-right text-[12px] text-muted sm:block">
          {profile.name}
          <br />
          {profile.role}
        </p>
      </div>

      {/* Centre: tumbling "npm run portfolio" box */}
      <DiceBox reducedMotion={reducedMotion} />

      {/* Bottom row: big counter */}
      <div className="flex items-end justify-between gap-4">
        <p className="heading-tight font-extrabold tabular-nums text-[clamp(96px,24vw,300px)]" aria-hidden="true">
          {pct}
          <span className="text-sun">%</span>
        </p>
        <p className="label-mono mb-3 whitespace-nowrap text-right text-[12px] text-muted md:mb-6">
          {pct < 100 ? 'loading' : 'ready'}
          <br />
          <span className="text-ink">{pct < 60 ? 'warming up' : pct < 100 ? 'almost there' : "let's go"}</span>
        </p>
      </div>
    </motion.div>
  )
}
