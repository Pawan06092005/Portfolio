import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import TodoFlag from './TodoFlag'
import { isPlaceholder } from '../utils/asset'

export const socials = [
  { id: 'github', label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { id: 'email', label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

/** Round icon links for GitHub, LinkedIn and email. */
export default function SocialLinks({ className = '', size = 'md', tone = 'light' }) {
  const dims = size === 'sm' ? 'size-9' : 'size-11'
  const toneClass =
    tone === 'dark'
      ? 'border-white/20 text-white hover:bg-white hover:text-ink'
      : 'border-ink/15 text-ink hover:bg-ink hover:text-white hover:border-ink'

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ id, label, href, Icon }) => (
        <li key={id} className="relative">
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            className={`grid place-items-center rounded-full border transition-colors duration-200 ${dims} ${toneClass}`}
          >
            <Icon size={size === 'sm' ? 16 : 18} />
          </a>
          {isPlaceholder(href) && <TodoFlag className="absolute -top-2 -right-2" />}
        </li>
      ))}
    </ul>
  )
}
