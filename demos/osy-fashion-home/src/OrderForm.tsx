import {useMemo, useState} from 'react'
import {waLink, WhatsAppIcon} from './parts'

export const LOOKS = [
  'The white kaftan',
  'The sweetheart bodycon',
  'Colour-pop lace',
  'Ankara with fringe',
  'Lace and gele',
  'Adire two-piece',
]

const OUTFITS = ['Dress', 'Gown', 'Skirt and blouse', 'Two-piece set', 'Kaftan', 'Something else']

type Key = 'bust' | 'waist' | 'hips' | 'shoulder' | 'length' | 'sleeve'
const MEASURES: {key: Key; label: string; tip: string}[] = [
  {key: 'bust', label: 'Bust', tip: 'Around the fullest part of your chest. Keep the tape level.'},
  {key: 'waist', label: 'Waist', tip: 'Around your natural waist, the narrowest part.'},
  {key: 'hips', label: 'Hips', tip: 'Around the fullest part of your hips.'},
  {key: 'shoulder', label: 'Shoulder', tip: 'Across your back, from one shoulder tip to the other.'},
  {key: 'length', label: 'Full length', tip: 'From your shoulder down to where you want the outfit to end.'},
  {key: 'sleeve', label: 'Sleeve', tip: 'From your shoulder tip down to where you want the sleeve to end.'},
]

type MeasureMode = 'type' | 'shop' | 'video'

export function OrderForm({look, setLook}: {look: string; setLook: (l: string) => void}) {
  const [name, setName] = useState('')
  const [outfit, setOutfit] = useState('')
  const [styleFrom, setStyleFrom] = useState<'picture' | 'look'>(look ? 'look' : 'picture')
  const [fabric, setFabric] = useState<'have' | 'help'>('have')
  const [date, setDate] = useState('')
  const [occasion, setOccasion] = useState('')
  const [mode, setMode] = useState<MeasureMode>('type')
  const [unit, setUnit] = useState<'in' | 'cm'>('in')
  const [m, setM] = useState<Record<Key, string>>({bust: '', waist: '', hips: '', shoulder: '', length: '', sleeve: ''})
  const [active, setActive] = useState<Key>('bust')
  const [notes, setNotes] = useState('')
  const [tried, setTried] = useState(false)

  const effectiveFrom = look ? 'look' : styleFrom

  const daysLeft = useMemo(() => {
    if (!date) return null
    const ms = new Date(date + 'T12:00:00').getTime() - Date.now()
    return Math.ceil(ms / 86400000)
  }, [date])

  const ready = name.trim() && outfit

  const message = useMemo(() => {
    const lines = [
      'Hello O.S.Y Fashion Home! I would like to make an outfit.',
      '',
      `Name: ${name.trim()}`,
      `Outfit: ${outfit}`,
      effectiveFrom === 'look' && look ? `Style: like your "${look}"` : 'Style: I will send my style picture here',
      `Fabric: ${fabric === 'have' ? 'I have my fabric' : 'Please help me choose fabric'}`,
    ]
    if (date) lines.push(`Event date: ${new Date(date + 'T12:00:00').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})}${occasion ? ` (${occasion})` : ''}`)
    else if (occasion) lines.push(`Occasion: ${occasion}`)
    if (mode === 'type') {
      const filled = MEASURES.filter((x) => m[x.key].trim())
      if (filled.length) {
        lines.push('', `Measurements (${unit === 'in' ? 'inches' : 'cm'}):`)
        filled.forEach((x) => lines.push(`- ${x.label}: ${m[x.key].trim()}`))
      } else lines.push('Measurements: I will send them here')
    }
    if (mode === 'shop') lines.push('Measurements: I will come to the shop')
    if (mode === 'video') lines.push('Measurements: please measure me on a WhatsApp video call')
    if (notes.trim()) lines.push('', `Notes: ${notes.trim()}`)
    return lines.join('\n')
  }, [name, outfit, effectiveFrom, look, fabric, date, occasion, mode, unit, m, notes])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!ready) return
    window.open(waLink(message), '_blank', 'noopener')
  }

  return (
    <form onSubmit={send} className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr]" noValidate>
      <div className="space-y-9 rounded-[28px] border border-line bg-white p-6 shadow-[0_20px_50px_-30px_rgba(194,24,91,.35)] sm:p-10">
        <Row n={1} title="Your name">
          <input className="field" placeholder="e.g. Adaeze" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" />
          {tried && !name.trim() && <Err>Please add your name.</Err>}
        </Row>

        <Row n={2} title="What are we making?">
          <div className="flex flex-wrap gap-2">
            {OUTFITS.map((o) => (
              <button type="button" key={o} className="option" data-on={outfit === o} onClick={() => setOutfit(o)}>
                {o}
              </button>
            ))}
          </div>
          {tried && !outfit && <Err>Pick the closest one. You can explain more in the notes.</Err>}
        </Row>

        <Row n={3} title="Your style">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="option" data-on={effectiveFrom === 'picture'} onClick={() => { setStyleFrom('picture'); setLook('') }}>
              I have a picture
            </button>
            <button type="button" className="option" data-on={effectiveFrom === 'look'} onClick={() => setStyleFrom('look')}>
              One of your looks
            </button>
          </div>
          {effectiveFrom === 'look' ? (
            <select className="field mt-3" value={look} onChange={(e) => setLook(e.target.value)} aria-label="Choose a look">
              <option value="">Choose a look</option>
              {LOOKS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          ) : (
            <p className="mt-3 text-sm text-muted">You'll attach your picture in the WhatsApp chat that opens.</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="option" data-on={fabric === 'have'} onClick={() => setFabric('have')}>
              I have my fabric
            </button>
            <button type="button" className="option" data-on={fabric === 'help'} onClick={() => setFabric('help')}>
              Help me choose fabric
            </button>
          </div>
        </Row>

        <Row n={4} title="When do you need it?">
          <div className="grid gap-3 sm:grid-cols-2">
            <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Event date" />
            <input className="field" placeholder="Occasion (wedding, birthday…)" value={occasion} onChange={(e) => setOccasion(e.target.value)} aria-label="Occasion" />
          </div>
          {daysLeft !== null && daysLeft < 0 && <Err>That date has passed. Please check it.</Err>}
          {daysLeft !== null && daysLeft >= 0 && daysLeft < 14 && (
            <p className="mt-3 rounded-xl border-l-4 border-orange bg-linen px-4 py-3 text-sm text-ink">Your date is close. Send it anyway and we'll tell you on WhatsApp if we can make it in time.</p>
          )}
        </Row>

        <Row n={5} title="Your measurements">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="option" data-on={mode === 'type'} onClick={() => setMode('type')}>
              I'll add them
            </button>
            <button type="button" className="option" data-on={mode === 'shop'} onClick={() => setMode('shop')}>
              I'll come to the shop
            </button>
            <button type="button" className="option" data-on={mode === 'video'} onClick={() => setMode('video')}>
              Measure me on video call
            </button>
          </div>
          {mode === 'type' && (
            <>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-muted">Tap a box to see where to measure.</p>
                <div className="flex overflow-hidden rounded-full border border-line text-xs">
                  {(['in', 'cm'] as const).map((u) => (
                    <button type="button" key={u} onClick={() => setUnit(u)} className={`px-3 py-1.5 font-semibold ${unit === u ? 'bg-pine text-white' : 'text-muted'}`}>
                      {u === 'in' ? 'inches' : 'cm'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 lg:hidden">
                <MeasureGuide active={active} mode={mode} compact />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {MEASURES.map((x) => (
                  <label key={x.key} className={`rounded-xl border px-3 py-2 transition ${active === x.key ? 'border-pine bg-blush/40' : 'border-line'}`}>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-pine">{x.label}</span>
                    <input
                      inputMode="decimal"
                      className="w-full bg-transparent text-lg text-ink outline-none placeholder:text-muted/40"
                      placeholder="0"
                      value={m[x.key]}
                      onFocus={() => setActive(x.key)}
                      onChange={(e) => setM({...m, [x.key]: e.target.value.replace(/[^\d.]/g, '')})}
                    />
                  </label>
                ))}
              </div>
            </>
          )}
          {mode === 'video' && <p className="mt-3 text-sm text-muted">Keep a soft tape measure close. We'll guide you through each one on a quick video call.</p>}
          {mode === 'shop' && <p className="mt-3 text-sm text-muted">We'll take your measurements properly when you come in.</p>}
        </Row>

        <Row n={6} title="Anything else?">
          <textarea className="field min-h-24" placeholder="Colour, length, how you like it to fit…" value={notes} onChange={(e) => setNotes(e.target.value)} aria-label="Notes" />
        </Row>

        <button type="submit" className="btn w-full sm:w-auto">
          <WhatsAppIcon className="h-4 w-4" /> Send my order on WhatsApp
        </button>
      </div>

      <div className="hidden lg:block">
        <MeasureGuide active={active} mode={mode} />
      </div>
    </form>
  )
}

function MeasureGuide({active, mode, compact}: {active: Key; mode: MeasureMode; compact?: boolean}) {
  const item = MEASURES.find((x) => x.key === active)!
  const on = (k: Key) => (mode === 'type' && active === k ? 'var(--color-gold)' : '#c9d3cf')
  const w = (k: Key) => (mode === 'type' && active === k ? 5 : 2)
  return (
    <aside className="lg:sticky lg:top-24">
      <div className={`rounded-[28px] bg-blush ${compact ? 'flex items-center gap-4 p-4' : 'p-8'}`}>
        {!compact && <p className="kicker">Measuring guide</p>}
        <svg viewBox="0 0 260 420" className={compact ? 'h-36 w-auto shrink-0' : 'mx-auto mt-5 h-80 w-auto'} aria-hidden="true">
          <path
            d="M108 26h44v22c4 10 36 14 48 22 6 26 4 44 0 58-5 24-20 36-22 54 0 22 26 40 30 62 6 44 6 86 6 116H44c0-30 0-72 6-116 4-22 30-40 30-62-2-18-17-30-22-54-4-14-6-32 0-58 12-8 44-12 48-22Z"
            fill="#fff"
            stroke="#c2185b"
            strokeWidth="1.5"
          />
          <rect x="124" y="366" width="12" height="34" fill="#c2185b" />
          <rect x="94" y="400" width="72" height="6" fill="#c2185b" />
          <line x1="58" y1="70" x2="202" y2="70" stroke={on('shoulder')} strokeWidth={w('shoulder')} strokeDasharray="6 5" />
          <ellipse cx="130" cy="122" rx="76" ry="10" stroke={on('bust')} strokeWidth={w('bust')} fill="none" />
          <ellipse cx="130" cy="182" rx="50" ry="8" stroke={on('waist')} strokeWidth={w('waist')} fill="none" />
          <ellipse cx="130" cy="248" rx="82" ry="11" stroke={on('hips')} strokeWidth={w('hips')} fill="none" />
          <line x1="232" y1="70" x2="232" y2="364" stroke={on('length')} strokeWidth={w('length')} />
          <path d="M232 70h-8M232 364h-8" stroke={on('length')} strokeWidth={w('length')} />
          <path d="M202 72 L246 176" stroke={on('sleeve')} strokeWidth={w('sleeve')} strokeDasharray="6 5" />
        </svg>
        {mode === 'type' || compact ? (
          <div className={compact ? '' : 'mt-5'}>
            <p className="font-chunky text-2xl font-extrabold text-pine">{item.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/80">{item.tip}</p>
          </div>
        ) : (
          <p className="mt-5 text-sm leading-relaxed text-ink/80">
            {mode === 'shop' ? 'No tape at home? No problem. Come to the shop and we will measure you.' : 'We will show you exactly where to place the tape, one measurement at a time.'}
          </p>
        )}
        {!compact && (
          <ul className="mt-6 space-y-1.5 border-t border-line pt-5 text-sm text-muted">
            <li>· Use a soft tape measure</li>
            <li>· Measure over light clothing</li>
            <li>· Snug, not tight</li>
            <li>· Ask someone to help you</li>
          </ul>
        )}
      </div>
    </aside>
  )
}

function Row({n, title, children}: {n: number; title: string; children: React.ReactNode}) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-baseline gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-soft font-chunky text-sm font-extrabold text-ink">{n}</span>
        <span className="font-chunky text-2xl font-extrabold tracking-tight text-pine">{title}</span>
      </legend>
      {children}
    </fieldset>
  )
}

function Err({children}: {children: React.ReactNode}) {
  return <p className="mt-2 text-sm text-[#a33a3a]">{children}</p>
}
