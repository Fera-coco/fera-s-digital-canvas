/* Tailoring props: pattern pieces, pins, a woven label, an ankara band, a cut line. */
import {useId} from 'react'
import {img} from './parts'

/** A photo cut out as a sewing-pattern piece, with seam allowance, notches and markings. */
export function PatternPiece({name, alt, label = 'FRONT BODICE', note = 'CUT 1 ON FOLD', className}: {name: string; alt: string; label?: string; note?: string; className?: string}) {
  const id = useId().replace(/:/g, '')
  const body = 'M150 40 Q200 112 250 40 L344 74 C334 136 344 186 366 214 L352 512 L48 512 L34 214 C56 186 66 136 56 74 Z'
  const photo = img(name)
  return (
    <svg viewBox="0 0 400 566" className={className} role="img" aria-label={alt}>
      <defs>
        <clipPath id={`cut-${id}`}>
          <path d={body} />
        </clipPath>
      </defs>
      {/* pattern paper behind */}
      <path d={body} transform="translate(200 280) scale(1.07) translate(-200 -280)" fill="#efe2c6" />
      <path d={body} transform="translate(200 280) scale(1.07) translate(-200 -280)" fill="none" stroke="#2b1f18" strokeWidth="1.5" />
      <image href={photo.src} x="20" y="20" width="360" height="510" preserveAspectRatio="xMidYMid slice" clipPath={`url(#cut-${id})`} />
      <path d={body} fill="none" stroke="#fbf8f2" strokeWidth="2.5" strokeDasharray="9 7" />
      {/* notches */}
      {[
        [34, 300],
        [358, 300],
        [40, 410],
        [355, 410],
      ].map(([x, y], i) => (
        <path key={i} d={x < 200 ? `M${x - 22} ${y - 8} L${x - 10} ${y} L${x - 22} ${y + 8}` : `M${x + 22} ${y - 8} L${x + 10} ${y} L${x + 22} ${y + 8}`} fill="#2b1f18" />
      ))}
      {/* grain line */}
      <g stroke="#2b1f18" strokeWidth="1.6" fill="#2b1f18">
        <line x1="384" y1="150" x2="384" y2="420" />
        <path d="M384 142 l-6 12 h12 Z M384 428 l-6 -12 h12 Z" />
      </g>
      <rect x="58" y="522" width="284" height="34" rx="3" fill="#fbf8f2" stroke="#2b1f18" strokeWidth="1.2" />
      <text x="200" y="545" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="24" fill="#2b1f18">
        {label} · {note}
      </text>
    </svg>
  )
}

/** A sewing pin, drawn pushing into the paper. */
export function Pin({color = '#6e2635', className}: {color?: string; className?: string}) {
  return (
    <svg viewBox="0 0 40 60" className={className} aria-hidden="true">
      <line x1="20" y1="18" x2="27" y2="56" stroke="#8a8a8a" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="20" cy="16" r="11" fill={color} />
      <circle cx="16" cy="12" r="3.5" fill="#fff" opacity=".55" />
    </svg>
  )
}

/** A woven clothing label, stitched on. */
export function WovenLabel({className}: {className?: string}) {
  return (
    <div className={`relative bg-wine px-3 py-3 text-center sm:px-6 sm:py-4 text-cream shadow-[0_14px_30px_-12px_rgba(43,31,24,.55)] ${className ?? ''}`}>
      <div className="pointer-events-none absolute inset-1.5 border border-dashed border-cream/50" />
      <img src={`${import.meta.env.BASE_URL}brand/crown.svg`} alt="" className="mx-auto h-4" />
      <p className="mt-1 font-display text-2xl font-semibold leading-none tracking-[0.2em]">OSY</p>
      <p className="whitespace-nowrap font-script text-lg leading-tight text-[#f1d98f] sm:text-xl">Fashion Home</p>
      <p className="mt-1 whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.18em] text-cream/80 sm:text-[9px] sm:tracking-[0.35em]">Elegance Redefined</p>
    </div>
  )
}

/** Ankara-inspired band in the site's muted colours. */
export function AnkaraBand({className}: {className?: string}) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
      <defs>
        <pattern id={`ak-${id}`} width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="#6e2635" />
          <circle cx="48" cy="48" r="38" fill="#c99a2e" />
          <circle cx="48" cy="48" r="29" fill="#2f5d5a" />
          <circle cx="48" cy="48" r="20" fill="#f5eee2" />
          <circle cx="48" cy="48" r="11" fill="#6e2635" />
          <circle cx="48" cy="48" r="4" fill="#c99a2e" />
          <path d="M0 0 L12 0 L0 12 Z M96 0 L84 0 L96 12 Z M0 96 L12 96 L0 84 Z M96 96 L84 96 L96 84 Z" fill="#f5eee2" />
          <circle cx="0" cy="48" r="6" fill="#f5eee2" />
          <circle cx="96" cy="48" r="6" fill="#f5eee2" />
          <circle cx="48" cy="0" r="6" fill="#f5eee2" />
          <circle cx="48" cy="96" r="6" fill="#f5eee2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#ak-${id})`} />
    </svg>
  )
}

/** A dashed "cut here" line with scissors. */
export function CutLine({className, label = 'cut here'}: {className?: string; label?: string}) {
  return (
    <div className={`flex items-center gap-3 text-espresso/50 ${className ?? ''}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-6 w-6 -rotate-90 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M8.1 8.1 20 20M8.1 15.9 20 4" />
      </svg>
      <div className="h-0 flex-1 border-t-2 border-dashed border-current" />
      <span className="hand text-xl">{label}</span>
    </div>
  )
}

/** Hand-drawn arrow for chalk/pen notes. */
export function Squiggle({className}: {className?: string}) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M4 10 C 40 0, 70 50, 108 40" />
      <path d="M96 30 L110 40 L95 50" />
    </svg>
  )
}
