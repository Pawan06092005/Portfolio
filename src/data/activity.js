/**
 * ─── Hero: learning activity heatmap + photo ───────────────────────────
 *
 * HEATMAP
 *  `days` is a list of { date: 'YYYY-MM-DD', count: number } for the range
 *  you want to show (count = problems solved, commits, hours… your choice).
 *  Active days, current streak, longest streak and total contributions are
 *  calculated from it automatically.
 *
 *  Until you paste your real data, a sample is generated for Jul–Oct 2026
 *  that matches your current numbers (104 active days, 42-day max streak).
 *  The individual squares in the sample are illustrative, not your real days,
 *  so "current streak" and "contributions" stay hidden until real data is in.
 */
export const heatmap = {
  start: '2026-07-01',
  end: '2026-10-31',
  days: null, // TODO: replace with your real [{ date, count }] data
}

/** Your photo for the hero card (file lives in /public). */
export const heroPhoto = {
  src: 'assets/profile/pawan-hero.jpg', // TODO: swap for a higher-resolution original
  alt: 'Pawan presenting at a workshop',
}

/* ── helpers ─────────────────────────────────────────────────────────── */

const DAY = 86400000
const toDate = (s) => new Date(`${s}T00:00:00Z`)
const iso = (d) => d.toISOString().slice(0, 10)

/** Every date between start and end (inclusive). */
export function dateRange(start, end) {
  const out = []
  for (let t = toDate(start).getTime(); t <= toDate(end).getTime(); t += DAY) out.push(iso(new Date(t)))
  return out
}

/** Small seeded random, so the sample looks the same on every load. */
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/**
 * Sample data with exactly `active` active days and a longest streak of
 * `streak` days. Used only while `heatmap.days` is null.
 */
function sampleDays(start, end, active = 104, streak = 42) {
  const dates = dateRange(start, end)
  const rand = seeded(7)
  const on = new Set()
  const streakStart = 48
  for (let i = 0; i < streak; i++) on.add(streakStart + i)
  const blocked = new Set([streakStart - 1, streakStart + streak]) // keep the streak exactly `streak` long
  const pool = dates.map((_, i) => i).filter((i) => !on.has(i) && !blocked.has(i))
  // shuffle and add days, rejecting any that would create a longer streak
  pool.sort(() => rand() - 0.5)
  for (const i of pool) {
    if (on.size >= active) break
    on.add(i)
    if (longestRun(dates.map((_, j) => on.has(j))) > streak) on.delete(i)
  }
  return dates.map((date, i) => ({ date, count: on.has(i) ? 1 + Math.floor(rand() * 6) : 0 }))
}

function longestRun(flags) {
  let best = 0
  let run = 0
  for (const f of flags) {
    run = f ? run + 1 : 0
    best = Math.max(best, run)
  }
  return best
}

/** Days with activity counted back from the most recent day in the data. */
function trailingRun(flags) {
  let run = 0
  for (let i = flags.length - 1; i >= 0 && flags[i]; i--) run++
  return run
}

/**
 * Final data for the heatmap, plus its stats. `isSample` is true while the
 * squares are generated; stats that depend on individual days are null then.
 */
export function getHeatmap() {
  const isSample = !heatmap.days
  const days = heatmap.days ?? sampleDays(heatmap.start, heatmap.end)
  const flags = days.map((d) => d.count > 0)
  return {
    days,
    isSample,
    totalActive: flags.filter(Boolean).length,
    maxStreak: longestRun(flags),
    currentStreak: isSample ? null : trailingRun(flags),
    contributions: isSample ? null : days.reduce((sum, d) => sum + d.count, 0),
  }
}
