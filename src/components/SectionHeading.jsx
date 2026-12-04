import Reveal from './Reveal'

/**
 * Section title in the reference style: a mono label, an optional
 * handwritten kicker, and a big tight display heading.
 */
export default function SectionHeading({ index, label, kicker, title, intro, className = '' }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex items-center gap-3 text-muted label-mono">
        <span>{label}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <div className="relative mt-8 md:mt-14">
        {kicker && (
          <p
            className="font-hand text-3xl md:text-4xl text-rose -rotate-3 mb-1 md:absolute md:-top-11 md:left-1"
            aria-hidden="true"
          >
            {kicker}
          </p>
        )}
        <h2 className="heading-tight font-bold text-[44px] sm:text-6xl md:text-7xl lg:text-[88px]">{title}</h2>
      </div>
      {intro && <p className="mt-6 max-w-xl text-lg text-ink-soft leading-relaxed">{intro}</p>}
    </Reveal>
  )
}
