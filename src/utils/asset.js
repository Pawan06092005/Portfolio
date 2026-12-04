/**
 * Resolve a path inside /public so it also works when the site is deployed
 * under a sub-path (e.g. GitHub Pages). Absolute URLs pass through untouched.
 *   asset('assets/certificates/foo.png') -> '/assets/certificates/foo.png'
 */
export function asset(path) {
  if (!path) return ''
  if (/^(https?:|mailto:|data:|blob:)/.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

/** True when a link has been filled in at all. Empty links hide their button. */
export function hasLink(url) {
  return typeof url === 'string' && url.trim() !== ''
}

/**
 * Placeholder values contain "your-" or "example.com". In development they get
 * a small TODO flag so they are easy to spot. Production visitors never see it.
 */
export function isPlaceholder(value) {
  return typeof value === 'string' && /your-|example\.com/i.test(value)
}

export const IS_DEV = import.meta.env.DEV
