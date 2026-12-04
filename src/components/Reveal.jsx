import { motion } from 'framer-motion'

/**
 * Fades + lifts its children into view once, when scrolled into the viewport.
 * Reduced-motion users get the content without movement (handled globally by
 * <MotionConfig reducedMotion="user"> in App.jsx).
 */
export default function Reveal({ as = 'div', delay = 0, y = 24, className = '', children, ...props }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Component>
  )
}
