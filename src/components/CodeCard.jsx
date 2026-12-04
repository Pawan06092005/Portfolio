import { motion } from 'framer-motion'

/*
 * Tiny syntax colouring for short JS snippets, matching the hero sticker:
 * comments grey, keywords lilac, strings yellow, function calls mint.
 */
const TOKEN = /('[^']*'|"[^"]*")|\b(const|let|var|return|function)\b|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*|\s+|[^\sA-Za-z_$'"]+)/g

function highlightLine(line, key) {
  if (/^\s*\/\//.test(line)) {
    return (
      <span key={key} className="text-white/40">
        {line}
      </span>
    )
  }
  const parts = []
  let match
  let i = 0
  TOKEN.lastIndex = 0
  while ((match = TOKEN.exec(line))) {
    const [text, str, keyword, fn] = match
    const cls = str ? 'text-note' : keyword ? 'text-lilac' : fn ? 'text-mint' : undefined
    parts.push(
      <span key={i++} className={cls}>
        {text}
      </span>,
    )
  }
  return <span key={key}>{parts}</span>
}

/**
 * A tilted dark code card. `code` is a plain multi-line string; leading
 * indentation is kept, so you can line things up however you like.
 */
export default function CodeCard({ code, tilt = -3, className = '' }) {
  if (!code) return null
  const lines = code.replace(/^\n+|\s+$/g, '').split('\n')

  return (
    <motion.figure
      initial={{ rotate: tilt }}
      whileHover={{ rotate: 0, y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`w-full max-w-[340px] rounded-[0_16px_16px_16px] bg-ink p-4 shadow-[0_18px_40px_rgb(17_18_18/0.28)] ${className}`}
      aria-label="Code snippet"
    >
      <pre className="overflow-hidden whitespace-pre font-mono text-[12px] leading-[1.65] text-white">
        <code>
          {lines.map((line, n) => (
            <span key={n} className="block">
              {line ? highlightLine(line, n) : ' '}
            </span>
          ))}
        </code>
      </pre>
    </motion.figure>
  )
}
