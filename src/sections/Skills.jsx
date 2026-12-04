import { useState } from 'react'
import { motion } from 'framer-motion'
import { Binary, Cloud, Code2, Database, KeyRound, Monitor, Server, Webhook, Wrench } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { skillGroups } from '../data/skills'

const ICONS = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  programming: Code2,
  tools: Wrench,
  others: Cloud,
}

// Small lucide icons for skills that have no devicon logo.
const FALLBACK_ICONS = {
  api: Webhook,
  key: KeyRound,
  sql: Database,
  dsa: Binary,
}

const DEVICON_CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons'

function SkillLogo({ logo }) {
  const [failed, setFailed] = useState(false)
  const Fallback = FALLBACK_ICONS[logo]

  if (Fallback || failed) {
    const Icon = Fallback ?? Code2
    return <Icon size={16} strokeWidth={2.2} aria-hidden="true" className="text-ink-soft" />
  }
  return (
    <img
      src={`${DEVICON_CDN}/${logo}.svg`}
      alt=""
      width={18}
      height={18}
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-[18px] object-contain"
    />
  )
}

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          index="02"
          label="Tech Stack"
          kicker="my toolbox"
          title="Tools I build with."
          intro="A collection of technologies I use to turn ideas into real products, from frontend interfaces to backend systems and everything in between."
        />

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.icon] ?? Code2
            return (
              <motion.li
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ delay: 0.06 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col rounded-[28px] border border-ink/10 bg-white p-6 transition-shadow duration-300 hover:shadow-[0_12px_40px_-16px_rgba(17,18,18,0.18)] md:p-7"
              >
                <span className="grid size-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-[transform,background-color,color,border-color] duration-300 group-hover:-rotate-6 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{group.title}</h3>
                {group.description && (
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-soft">{group.description}</p>
                )}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.li
                      key={skill.name}
                      whileHover={{ y: -3, rotate: -2 }}
                      className="flex cursor-default items-center gap-2 rounded-full border border-ink/10 bg-cloud py-1.5 pl-2.5 pr-3.5 text-[14px] font-medium transition-colors hover:border-ink hover:bg-white"
                    >
                      <SkillLogo logo={skill.logo} />
                      {skill.name}
                    </motion.li>
                  ))}
                </ul>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
