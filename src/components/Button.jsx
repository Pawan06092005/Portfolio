import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium text-[15px] leading-none transition-colors duration-200 select-none disabled:opacity-50 disabled:pointer-events-none'

const variants = {
  primary: 'bg-ink text-white hover:bg-ink-soft px-6 h-12',
  secondary: 'bg-white text-ink border border-ink/15 hover:border-ink px-6 h-12',
  sun: 'bg-sun text-ink hover:bg-[#f4c24d] px-6 h-12',
  ghost: 'text-ink hover:bg-cloud px-4 h-10',
  small: 'bg-white text-ink border border-ink/15 hover:border-ink px-4 h-9 text-[13px]',
}

/**
 * One button for links and actions.
 * Pass `href` to render an <a>, otherwise a <button> is rendered.
 * External links (http…) automatically open in a new tab.
 */
export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }

  if (href) {
    const external = /^https?:/.test(href)
    return (
      <motion.a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  )
}
