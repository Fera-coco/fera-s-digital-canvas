import {useState} from 'react'

export type MKey = 'shoulder' | 'bust' | 'underbust' | 'waist' | 'hips' | 'length' | 'sleeve' | 'arm'

export const MEASURES: {key: MKey; label: string; how: string[]}[] = [
  {key: 'shoulder', label: 'Shoulder', how: ['Stand straight with your arms down.', 'Measure across your back, from the tip of one shoulder to the tip of the other.']},
  {key: 'bust', label: 'Bust', how: ['Wrap the measuring tape around the fullest part of your chest.', 'Keep it level under your arms and across your back.']},
  {key: 'underbust', label: 'Under bust', how: ['Wrap the tape around your ribs, just under your bust.', 'Keep it level and snug.']},
  {key: 'waist', label: 'Waist', how: ['Find your natural waist, the narrowest part of your body, above your belly button.', 'Wrap the tape around it. Breathe normally, don\'t hold your stomach in.']},
  {key: 'hips', label: 'Hips', how: ['Stand with your feet together.', 'Wrap the tape around the fullest part of your hips and bum.']},
  {key: 'length', label: 'Full length', how: ['Start at the top of your shoulder, close to your neck.', 'Measure straight down to where you want the outfit to end. Wear the shoes you plan to wear.']},
  {key: 'sleeve', label: 'Sleeve length', how: ['Start at the tip of your shoulder.', 'Measure down your arm to where you want the sleeve to end.']},
  {key: 'arm', label: 'Round arm', how: ['Wrap the tape around the fullest part of your upper arm.', 'Leave a little room so the sleeve is comfortable.']},
]

/** Dress-form drawing with the chosen measurement highlighted. */
export function Figure({k, className = ''}: {k: MKey; className?: string}) {
  const on = (x: MKey) => (x === k ? '#c8962e' : 'transparent')
  const w = 5
  return (
    <svg viewBox="0 0 260 420" className={className} aria-hidden="true">
      <path d="M108 26h44v22c4 10 36 14 48 22 6 26 4 44 0 58-5 24-20 36-22 54 0 22 26 40 30 62 6 44 6 86 6 116H44c0-30 0-72 6-116 4-22 30-40 30-62-2-18-17-30-22-54-4-14-6-32 0-58 12-8 44-12 48-22Z" fill="#fff" stroke="#1a1512" strokeWidth="1.5" />
      <path d="M200 70c10 4 18 30 24 60l14 48" fill="none" stroke="#1a1512" strokeWidth="1.5" strokeDasharray="3 4" />
      <rect x="124" y="366" width="12" height="34" fill="#1a1512" />
      <rect x="94" y="400" width="72" height="6" fill="#1a1512" />
      <line x1="58" y1="70" x2="202" y2="70" stroke={on('shoulder')} strokeWidth={w} strokeLinecap="round" />
      <ellipse cx="130" cy="112" rx="72" ry="10" stroke={on('bust')} strokeWidth={w} fill="none" />
      <ellipse cx="130" cy="146" rx="62" ry="8" stroke={on('underbust')} strokeWidth={w} fill="none" />
      <ellipse cx="130" cy="182" rx="50" ry="8" stroke={on('waist')} strokeWidth={w} fill="none" />
      <ellipse cx="130" cy="248" rx="82" ry="11" stroke={on('hips')} strokeWidth={w} fill="none" />
      <path d="M150 50 L150 364" stroke={on('length')} strokeWidth={w} strokeLinecap="round" />
      <path d="M202 72c10 4 18 30 24 60l12 44" fill="none" stroke={on('sleeve')} strokeWidth={w} strokeLinecap="round" />
      <ellipse cx="216" cy="102" rx="14" ry="6" transform="rotate(-70 216 102)" stroke={on('arm')} strokeWidth={w} fill="none" />
    </svg>
  )
}

/** The full measuring guide. Each card has its own link, so O.S.Y can send customers straight to it. */
export function MeasureGuide() {
  const [copied, setCopied] = useState('')
  const copy = async (key: MKey) => {
    const url = `${location.origin}${location.pathname}#m-${key}`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      /* clipboard not available */
    }
    setCopied(key)
    setTimeout(() => setCopied(''), 1800)
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {MEASURES.map((m) => (
        <article key={m.key} id={`m-${m.key}`} className="flex scroll-mt-32 flex-col rounded-[24px] bg-white p-5 target:ring-4 target:ring-gold">
          <div className="grid h-40 place-items-center rounded-[18px] bg-cream">
            <Figure k={m.key} className="h-36 w-auto" />
          </div>
          <h3 className="mt-4 font-chunky text-xl font-bold">{m.label}</h3>
          <ol className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-muted">
            {m.how.map((h, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-soft text-[11px] font-bold text-ink">{i + 1}</span>
                {h}
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => copy(m.key)} title="Copy a link to this measurement, to send on WhatsApp" className="mt-auto flex items-center gap-1.5 self-start pt-4 text-xs font-semibold text-muted hover:text-ink">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>
            {copied === m.key ? 'Link copied' : 'Copy link'}
          </button>
        </article>
      ))}
    </div>
  )
}
