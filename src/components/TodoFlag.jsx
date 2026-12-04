import { IS_DEV } from '../utils/asset'

/**
 * Tiny yellow flag marking placeholder content. Only rendered during
 * `npm run dev`, so production visitors never see it.
 */
export default function TodoFlag({ label = 'TODO', className = '' }) {
  if (!IS_DEV) return null
  return (
    <span
      title="Placeholder: replace this in src/data"
      className={`pointer-events-none z-10 rounded-full bg-note px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-ink ring-1 ring-ink/20 ${className}`}
    >
      {label}
    </span>
  )
}
