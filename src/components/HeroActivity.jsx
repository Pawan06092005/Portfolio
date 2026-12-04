import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { getHeatmap, heroPhoto } from '../data/activity'
import { asset } from '../utils/asset'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAYS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

/** Restrained green scale; empty days stay neutral. */
const LEVELS = ['#ebedf0', '#c6e9cf', '#7fd19b', '#3fa865', '#21703f']
function level(count) {
  if (!count) return 0
  if (count <= 1) return 1
  if (count <= 3) return 2
  if (count <= 5) return 3
  return 4
}

/** Lay days out as week columns (Sun → Sat), with a month label on the week each month starts. */
function useWeeks(days) {
  return useMemo(() => {
    const first = new Date(`${days[0].date}T00:00:00Z`)
    const cells = [...Array(first.getUTCDay()).fill(null), ...days]
    const weeks = []
    for (let i = 0; i < cells.length; i += 7) {
      const week = cells.slice(i, i + 7)
      const monthStart = week.find((d) => d && (d.date.endsWith('-01') || d === days[0]))
      weeks.push({ days: week, label: monthStart ? MONTHS[Number(monthStart.date.slice(5, 7)) - 1] : '' })
    }
    return weeks
  }, [days])
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="text-[22px] font-bold leading-none tracking-tight lg:text-[26px]">{value}</p>
      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wide text-muted lg:text-[11px]">{label}</p>
    </div>
  )
}

/**
 * Right side of the hero: a contribution-style learning heatmap with the
 * profile photo overlapping its top-right corner. The card's header keeps
 * its right side clear, so the photo never covers stats or squares.
 */
export default function HeroActivity() {
  const { days, totalActive, maxStreak, currentStreak, contributions } = useMemo(getHeatmap, [])
  const weeks = useWeeks(days)

  const stats = [
    { value: totalActive, label: 'Active days' },
    currentStreak != null && { value: currentStreak, label: 'Current streak' },
    { value: maxStreak, label: 'Longest streak' },
    contributions != null && { value: contributions, label: 'Contributions' },
  ].filter(Boolean)

  return (
    <div className="relative pt-[100px] sm:pt-[130px] lg:pt-[150px]">
      <p className="absolute left-1 top-6 -rotate-3 font-hand text-2xl text-rose lg:top-14 lg:text-3xl" aria-hidden="true">
        learning, every day ↘
      </p>

      <motion.figure
        initial={{ opacity: 0, y: 24, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.6 }}
        className="absolute right-1 top-0 z-[2] w-[118px] rounded-[14px] bg-white p-1.5 shadow-[0_14px_30px_-14px_rgb(17_18_18/0.35)] ring-1 ring-ink/10 sm:w-[150px] lg:w-[140px] xl:w-[180px]"
      >
        <img
          src={asset(heroPhoto.src)}
          alt={heroPhoto.alt}
          draggable={false}
          className="aspect-[3/4] w-full rounded-[9px] bg-cloud object-cover object-top"
        />
      </motion.figure>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-[1] rounded-[20px] border border-ink/10 bg-white p-5 lg:p-6"
        role="img"
        aria-label={`Learning streak: ${stats.map((s) => `${s.label.toLowerCase()} ${s.value}`).join(', ')}`}
      >
        {/* Header: right side stays clear for the overlapping photo */}
        <div className="pr-[118px] sm:pr-[150px] lg:pr-[130px] xl:pr-[180px]">
          <p className="inline-block rounded-full bg-ink px-3 py-1 font-mono text-base font-semibold text-white">
            Learning Streak
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 xl:gap-x-8">
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>

        {/* Graph */}
        <div className="mt-6 overflow-x-auto pb-1 no-scrollbar" aria-hidden="true">
          {/* Week columns share the full card width, so the squares grow to fill it. */}
          <div
            className="grid min-w-[300px] gap-[3px] lg:gap-1"
            style={{ gridTemplateColumns: `auto repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            <span />
            {weeks.map((w, i) => (
              <span key={i} className="h-4 whitespace-nowrap font-mono text-[10px] leading-none text-muted">
                {w.label}
              </span>
            ))}
            {WEEKDAYS.map((name, row) => (
              <FragmentRow key={row} name={name} row={row} weeks={weeks} />
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-muted" aria-hidden="true">
          Less
          {LEVELS.map((c) => (
            <span key={c} className="size-[10px] rounded-[2px]" style={{ background: c }} />
          ))}
          More
        </div>
      </motion.div>
    </div>
  )
}

/** One weekday row: its label, then that day's cell in every week. */
function FragmentRow({ name, row, weeks }) {
  return (
    <>
      <span className="flex items-center pr-2 font-mono text-[10px] text-muted">{name}</span>
      {weeks.map((w, i) => {
        const day = w.days[row]
        return (
          <span
            key={i}
            className="aspect-square rounded-[3px]"
            style={{ background: day ? LEVELS[level(day.count)] : 'transparent' }}
            title={day ? `${day.date}: ${day.count}` : undefined}
          />
        )
      })}
    </>
  )
}
