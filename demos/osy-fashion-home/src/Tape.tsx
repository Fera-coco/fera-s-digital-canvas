import {useLayoutEffect, useRef, useState} from 'react'

/* A tailor's tape measure drawn along any SVG path.
   Layers: soft shadow, gold tape, edge ticks, long ticks, numbers. */
type TapeProps = {
  d: string
  viewBox: string
  width?: number
  start?: number
  className?: string
  /** units between numbers */
  step?: number
}

export function Tape({d, viewBox, width = 40, start = 1, step = 46, className}: TapeProps) {
  const ref = useRef<SVGPathElement>(null)
  const [len, setLen] = useState(0)

  useLayoutEffect(() => {
    if (ref.current) setLen(ref.current.getTotalLength())
  }, [d])

  const minor = step / 5
  const count = len ? Math.floor((len - step / 2) / step) : 0
  const edge = width * 0.62

  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid meet">
      <path d={d} stroke="rgba(60,30,20,.18)" strokeWidth={width + 6} strokeLinecap="butt" transform="translate(0 6)" />
      <path ref={ref} d={d} stroke="var(--color-tape)" strokeWidth={width} />
      {/* short ticks on both edges: draw dashes full width, then cover the middle with tape */}
      <path d={d} stroke="#1a1408" strokeWidth={width} strokeDasharray={`1.2 ${minor - 1.2}`} />
      <path d={d} stroke="var(--color-tape)" strokeWidth={edge} />
      {/* long ticks */}
      <path d={d} stroke="#1a1408" strokeWidth={width} strokeDasharray={`1.6 ${step - 1.6}`} />
      <path d={d} stroke="var(--color-tape)" strokeWidth={width * 0.3} strokeDasharray={`2.4 ${step - 2.4}`} />
      {Array.from({length: count}, (_, i) => (
        <text
          key={i}
          fontFamily="var(--font-sans)"
          fontWeight={800}
          fontSize={width * 0.34}
          fill={(start + i) % 10 === 0 ? '#9b1c1c' : '#1a1408'}
          dominantBaseline="central"
          textAnchor="middle"
        >
          <textPath href={`#${pathId(d)}`} startOffset={i * step + step / 2}>
            {start + i}
          </textPath>
        </text>
      ))}
      <defs>
        <path id={pathId(d)} d={d} />
      </defs>
    </svg>
  )
}

function pathId(d: string) {
  let h = 0
  for (let i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) | 0
  return `tape-${(h >>> 0).toString(36)}`
}

/** A short straight piece of tape, used like sticky tape on the photo cards. */
export function TapeBit({className, start = 12}: {className?: string; start?: number}) {
  return <Tape d="M0 22 H150" viewBox="0 0 150 46" width={30} step={30} start={start} className={className} />
}
