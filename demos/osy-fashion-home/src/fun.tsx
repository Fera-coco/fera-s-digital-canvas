import {useId, useLayoutEffect, useRef, useState} from 'react'

/** A thick ribbon carrying a repeated phrase along a curve. */
export function TextRibbon({d, viewBox, phrase, color = '#ffd25c', text = '#2a1f2d', width = 46, className}: {d: string; viewBox: string; phrase: string; color?: string; text?: string; width?: number; className?: string}) {
  const id = useId().replace(/:/g, '')
  const unit = `${phrase}   ✦   `
  const probe = useRef<SVGTextElement>(null)
  const [step, setStep] = useState(0)
  useLayoutEffect(() => {
    if (probe.current) setStep(probe.current.getComputedTextLength())
  }, [unit])
  const still = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid meet">
      <defs>
        <path id={`rb-${id}`} d={d} />
      </defs>
      <text ref={probe} x="-9999" y="-9999" fontFamily="var(--font-chunky)" fontWeight={700} fontSize={width * 0.46} letterSpacing="1" xmlSpace="preserve">
        {unit}
      </text>
      <path d={d} stroke="rgba(42,31,45,.15)" strokeWidth={width + 4} transform="translate(0 6)" />
      <path d={d} stroke={color} strokeWidth={width} />
      <text fontFamily="var(--font-chunky)" fontWeight={700} fontSize={width * 0.46} fill={text} dominantBaseline="central" letterSpacing="1">
        <textPath href={`#rb-${id}`} xmlSpace="preserve">
          {Array(16).fill(unit).join('')}
          {step > 0 && !still && <animate attributeName="startOffset" from="0" to={-step} dur="9s" repeatCount="indefinite" />}
        </textPath>
      </text>
    </svg>
  )
}

/** Round spinning badge with the crown in the middle. */
export function Badge({className, ring = 'MADE TO MEASURE · ELEGANCE REDEFINED · ', bg = '#ffd25c', fg = '#2a1f2d'}: {className?: string; ring?: string; bg?: string; fg?: string}) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={className ?? 'relative'} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="spin h-full w-full">
        <defs>
          <path id={`bd-${id}`} d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill={bg} />
        <text fontFamily="var(--font-chunky)" fontWeight={700} fontSize="15.5" letterSpacing="3" fill={fg}>
          <textPath href={`#bd-${id}`}>{ring}</textPath>
        </text>
      </svg>
      <img src={`${import.meta.env.BASE_URL}brand/crown.svg`} alt="" className="absolute left-1/2 top-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  )
}

/** Little sparkle / star shapes for decoration. */
export function Sparkle({className, color = '#ffd25c'}: {className?: string; color?: string}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 0 C22 14 26 18 40 20 C26 22 22 26 20 40 C18 26 14 22 0 20 C14 18 18 14 20 0Z" fill={color} />
    </svg>
  )
}
