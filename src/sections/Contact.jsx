import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import TodoFlag from '../components/TodoFlag'
import { socials } from '../components/SocialLinks'
import { profile } from '../data/profile'
import { isPlaceholder } from '../utils/asset'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please tell me your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'A message of at least 10 characters, please.'
  return errors
}

/**
 * Contact form without a backend: after validation it opens the visitor's
 * email app with a pre-filled message to your address (mailto:). To use a
 * form service instead (Formspree, Web3Forms…), replace `handleSubmit`.
 */
function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }
    const subject = encodeURIComponent(`Hello from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field =
    'w-full rounded-2xl border bg-white px-4 py-3.5 text-[16px] outline-none transition-colors placeholder:text-muted/70 focus:border-ink'

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-[28px] bg-cloud p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { id: 'name', label: 'Name', type: 'text', autoComplete: 'name', placeholder: 'Your name' },
          { id: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@domain.com' },
        ].map((f) => (
          <div key={f.id}>
            <label htmlFor={`contact-${f.id}`} className="label-mono mb-2 block text-[11px] text-muted">
              {f.label}
            </label>
            <input
              id={`contact-${f.id}`}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              value={values[f.id]}
              onChange={update(f.id)}
              aria-invalid={Boolean(errors[f.id])}
              aria-describedby={errors[f.id] ? `contact-${f.id}-error` : undefined}
              className={`${field} ${errors[f.id] ? 'border-rose' : 'border-ink/10'}`}
            />
            {errors[f.id] && (
              <p id={`contact-${f.id}-error`} className="mt-1.5 text-[13px] text-rose">
                {errors[f.id]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="label-mono mb-2 block text-[11px] text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about your project or idea…"
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${field} resize-y ${errors.message ? 'border-rose' : 'border-ink/10'}`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-[13px] text-rose">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <motion.button
          type="submit"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white"
        >
          Send message <Send size={16} aria-hidden="true" />
        </motion.button>
        <AnimatePresence>
          {sent && (
            <motion.p
              role="status"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-[14px] text-ink-soft"
            >
              <Check size={16} className="text-mint" aria-hidden="true" /> Your email app should open with the message.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading index="07" label="Contact" kicker="say hi!" title="Let's build something." />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-xl leading-relaxed text-ink-soft">
              Have a project, an internship or an idea worth building? My inbox is open, and I usually reply quickly.
            </p>

            <div className="relative mt-8 inline-flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="break-all text-2xl font-bold tracking-tight underline decoration-ink/20 decoration-2 underline-offset-[6px] hover:decoration-sun md:text-3xl"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="grid size-9 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink"
              >
                {copied ? <Check size={15} className="text-mint" /> : <Copy size={15} />}
              </button>
              <span role="status" className="sr-only">
                {copied ? 'Email copied' : ''}
              </span>
              {isPlaceholder(profile.email) && <TodoFlag className="absolute -right-4 -top-3" />}
            </div>

            <ul className="mt-10 border-t border-ink/10">
              {socials.map(({ id, label, href, Icon }) => (
                <li key={id} className="relative border-b border-ink/10">
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    className="group flex items-center gap-4 py-5"
                  >
                    <Icon size={20} />
                    <span className="flex-1 text-xl font-semibold tracking-tight">{label}</span>
                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                  {isPlaceholder(href) && <TodoFlag className="absolute right-10 top-1/2 -translate-y-1/2" />}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
