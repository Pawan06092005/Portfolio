import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { asset } from '../utils/asset'

/**
 * <img> with a loading shimmer and a graceful fallback when the file is
 * missing (handy while you are still swapping in your own images).
 * `draggable={false}` stops the browser's native image drag, which would
 * otherwise fight the canvas drag.
 */
export default function SmartImage({ src, alt, className = '', imgClassName = '', fit = 'cover', ...props }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error')

  return (
    <div className={`relative overflow-hidden bg-cloud ${className}`}>
      {status === 'loading' && <div className="absolute inset-0 animate-pulse bg-cloud" aria-hidden="true" />}
      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-muted">
          <ImageOff size={22} aria-hidden="true" />
          <span className="font-mono text-[11px] leading-tight">{alt || 'Image unavailable'}</span>
        </div>
      ) : (
        <img
          src={asset(src)}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full transition-opacity duration-500 ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...props}
        />
      )}
    </div>
  )
}
