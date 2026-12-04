import { ArrowUp, ArrowUpRight } from 'lucide-react'
import SocialLinks from './SocialLinks'
import { profile } from '../data/profile'

const EXPLORE = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

const ELSEWHERE = [
  { href: profile.github, label: 'GitHub' },
  { href: profile.linkedin, label: 'LinkedIn' },
  { href: `mailto:${profile.email}`, label: 'Email' },
]

const linkClass = 'text-[16px] text-white/70 transition-colors duration-200 hover:text-white hover:underline underline-offset-4'
const headingClass = 'font-mono text-[12px] font-medium uppercase tracking-wider text-white'

/**
 * Full-width dark footer: a short blurb with socials, two link columns, an
 * email call-to-action, the copyright row, and the name as a giant wordmark
 * whose letters float and zoom on hover (styles in global.css).
 */
export default function Footer({ onOpenCanvas }) {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-4 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="max-w-sm text-[17px] leading-relaxed text-white/75">
              {profile.role} from {profile.location}. {profile.tagline}
            </p>
            <SocialLinks size="sm" tone="dark" className="mt-6" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <p className={headingClass}>Explore</p>
              <ul className="mt-4 space-y-2.5">
                {EXPLORE.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={headingClass}>Elsewhere</p>
              <ul className="mt-4 space-y-2.5">
                {ELSEWHERE.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className={linkClass}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                {onOpenCanvas && (
                  <li>
                    <button type="button" onClick={() => onOpenCanvas()} className={linkClass}>
                      Canvas
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </nav>

          <div className="md:col-span-2 lg:col-span-4">
            <p className="text-2xl font-bold uppercase tracking-tight">Let's build something</p>
            <p className="mt-2 text-[15px] text-white/65">Internships, collaborations or just a hello. My inbox is open.</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-5 flex h-12 items-center justify-between rounded-full border-2 border-white/30 px-5 font-mono text-[14px] text-white transition-colors duration-200 hover:border-white"
            >
              <span className="truncate">{profile.email}</span>
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 flex h-12 items-center justify-center rounded-full border-2 border-ink bg-sun font-mono text-[14px] font-semibold uppercase tracking-wider text-ink shadow-[4px_4px_0_var(--color-white)] transition-[transform,box-shadow] duration-200 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-white)]"
            >
              Say hello
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[12px] text-white/60">
            © {new Date().getFullYear()}, {profile.name}.
          </p>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-mono text-[12px] text-white/80 transition-colors duration-200 hover:border-white hover:bg-white hover:text-ink"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Giant wordmark, sized to span the full width; each letter floats and zooms on hover */}
      <p
        className="mt-10 flex select-none pb-[2vw] justify-center whitespace-nowrap font-display text-[11.4vw] uppercase leading-none"
        aria-hidden="true"
      >
        {[...profile.name].map((ch, i) =>
          ch === ' ' ? (
            <span key={i} className="w-[0.25em]" />
          ) : (
            <span key={i} className="wobble-char" style={{ animationDelay: `${i * 0.18}s` }}>
              <span className="wobble-inner">{ch}</span>
            </span>
          ),
        )}
      </p>
    </footer>
  )
}
