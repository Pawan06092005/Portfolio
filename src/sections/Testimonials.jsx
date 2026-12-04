import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import TodoFlag from '../components/TodoFlag'
import { testimonials } from '../data/testimonials'
import { IS_DEV, asset } from '../utils/asset'

function Avatar({ item }) {
  const [failed, setFailed] = useState(false)
  if (item.avatar && !failed) {
    return (
      <img
        src={asset(item.avatar)}
        alt=""
        width={60}
        height={60}
        loading="lazy"
        onError={() => setFailed(true)}
        className="size-[60px] shrink-0 rounded-full object-cover"
      />
    )
  }
  const initials = item.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  return (
    <span className="grid size-[60px] shrink-0 place-items-center rounded-full bg-sun font-mono text-[17px] font-medium" aria-hidden="true">
      {initials}
    </span>
  )
}

function TestimonialCard({ item }) {
  return (
    <figure
      className="flex w-[290px] shrink-0 flex-col rounded-[28px] bg-cloud p-5 sm:w-[340px] md:min-h-[480px] md:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <Avatar item={item} />
        {(item.orgLogo || item.org) && (
          <span className="flex h-[52px] max-w-[60%] items-center rounded-full border border-ink/15 px-5">
            {item.orgLogo ? (
              <img src={asset(item.orgLogo)} alt={item.org || ''} className="max-h-6 w-auto object-contain" />
            ) : (
              <span className="truncate text-[15px] font-semibold">{item.org}</span>
            )}
          </span>
        )}
      </div>

      <span aria-hidden="true" className="mt-10 block font-serif text-[40px] leading-none text-sky md:mt-12">
        “
      </span>
      <blockquote className="mb-10 mt-2 text-[24px] leading-[1.2] tracking-tight text-ink md:text-[28px]">{item.quote}</blockquote>

      <figcaption className="mt-auto border-l border-ink/25 pl-4">
        <p className="flex items-center gap-2 text-[15px] font-medium">
          {item.name}
          {item.sample && <TodoFlag label="sample" />}
        </p>
        {item.role && <p className="mt-2 text-[12px] text-ink-soft">{item.role}</p>}
        {item.location && <p className="mt-0.5 text-[12px] text-ink-soft">{item.location}</p>}
      </figcaption>
    </figure>
  )
}

/** Seconds one card takes to scroll past. Raise to slow the marquee down. */
const SECONDS_PER_CARD = 12
/** The marquee repeats the list until it has at least this many cards, so short lists still fill wide screens. */
const MIN_CARDS = 8

export default function Testimonials() {
  // Sample entries are templates: visible while developing, hidden in production.
  const entries = testimonials.filter((t) => IS_DEV || !t.sample)
  if (entries.length === 0) return null

  // One "set" long enough to fill the screen; the track renders it twice and
  // slides by exactly one set, so the loop has no visible seam.
  const repeats = Math.ceil(MIN_CARDS / entries.length)
  const set = Array.from({ length: repeats }, () => entries).flat()
  const duration = `${set.length * SECONDS_PER_CARD}s`

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <SectionHeading index="06" label="Testimonials" kicker="kind words" title="What people say." />
      </div>

      <Reveal className="marquee" style={{ '--marquee-duration': duration }}>
        <ul className="sr-only">
          {entries.map((item) => (
            <li key={item.id}>
              “{item.quote}” {item.name}
              {item.role && `, ${item.role}`}
            </li>
          ))}
        </ul>

        <div className="marquee-track py-2" aria-hidden="true">
          {[0, 1].map((copy) => set.map((item, i) => <TestimonialCard key={`${copy}-${i}`} item={item} />))}
        </div>
      </Reveal>
    </section>
  )
}
