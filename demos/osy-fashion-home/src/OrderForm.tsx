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
    <form onSubmit={send} className="grid gap-10 lg:grid-cols-[1.15fr_1fr]" noValidate>
      <div className="space-y-8">
        <Step n={1} title="Who is it for?">
          <input className="field" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" />
          {tried && !name.trim() && <Err>Please add your name.</Err>}
        </Step>

        <Step n={2} title="What are we making?">
          <div className="flex flex-wrap gap-2">
            {OUTFITS.map((o) => (
              <button type="button" key={o} className="chip" data-on={outfit === o} onClick={() => setOutfit(o)}>
                {o}
              </button>
            ))}
          </div>
          {tried && !outfit && <Err>Pick the closest one. You can explain more in the notes.</Err>}
        </Step>

        <Step n={3} title="Your style">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="chip" data-on={effectiveFrom === 'picture'} onClick={() => { setStyleFrom('picture'); setLook('') }}>
              I have a picture
            </button>
            <button type="button" className="chip" data-on={effectiveFrom === 'look'} onClick={() => setStyleFrom('look')}>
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
            <p className="mt-3 text-sm text-stone">You'll attach your style picture in the WhatsApp chat that opens.</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="chip" data-on={fabric === 'have'} onClick={() => setFabric('have')}>
              I have my fabric
            </button>
            <button type="button" className="chip" data-on={fabric === 'help'} onClick={() => setFabric('help')}>
              Help me choose fabric
            </button>
          </div>
        </Step>

        <Step n={4} title="When do you need it?">
          <div className="grid gap-3 sm:grid-cols-2">
            <input type="date" className="field [color-scheme:dark]" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Event date" />
            <input className="field" placeholder="Occasion (wedding, birthday…)" value={occasion} onChange={(e) => setOccasion(e.target.value)} aria-label="Occasion" />
          </div>
          {daysLeft !== null && daysLeft < 0 && <Err>That date has passed. Please check it.</Err>}
          {daysLeft !== null && daysLeft >= 0 && daysLeft < 14 && (
            <p className="mt-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold-soft">
              Your date is close. Send it anyway and we'll tell you on WhatsApp if we can make it in time.
            </p>
          )}
        </Step>

        <Step n={5} title="Your measurements">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="chip" data-on={mode === 'type'} onClick={() => setMode('type')}>
              I'll type them
            </button>
            <button type="button" className="chip" data-on={mode === 'shop'} onClick={() => setMode('shop')}>
              I'll come to the shop
            </button>
            <button type="button" className="chip" data-on={mode === 'video'} onClick={() => setMode('video')}>
              Measure me on video call
            </button>
          </div>
          {mode === 'type' && (
            <>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-stone">Tap a box to see where to measure.</p>
                <div className="flex rounded-full border border-white/15 p-0.5 text-xs">
                  {(['in', 'cm'] as const).map((u) => (
                    <button type="button" key={u} onClick={() => setUnit(u)} className={`rounded-full px-3 py-1 ${unit === u ? 'bg-gold text-ink' : 'text-ivory/70'}`}>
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
                  <label key={x.key} className={`rounded-xl border px-3 py-2 transition ${active === x.key ? 'border-gold bg-gold/10' : 'border-white/15'}`}>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold">{x.label}</span>
                    <input
                      inputMode="decimal"
                      className="w-full bg-transparent text-lg text-ivory outline-none placeholder:text-stone/50"
                      placeholder={unit === 'in' ? '00' : '000'}
                      value={m[x.key]}
                      onFocus={() => setActive(x.key)}
                      onChange={(e) => setM({...m, [x.key]: e.target.value.replace(/[^\d.]/g, '')})}
                    />
                  </label>
                ))}
              </div>
            </>
          )}
          {mode === 'video' && <p className="mt-3 text-sm text-stone">Keep a soft tape measure close. We'll guide you through each one on a quick video call.</p>}
          {mode === 'shop' && <p className="mt-3 text-sm text-stone">We'll take your measurements properly when you come in.</p>}
        </Step>

        <Step n={6} title="Anything else?">
          <textarea className="field min-h-24" placeholder="Colour, length, how you like it to fit…" value={notes} onChange={(e) => setNotes(e.target.value)} aria-label="Notes" />
        </Step>

        <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 font-semibold text-ink transition hover:bg-gold-soft sm:w-auto">
          <WhatsAppIcon /> Send my style on WhatsApp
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
  const on = (k: Key) => (mode === 'type' && active === k ? 'var(--color-tape)' : 'rgba(201,162,74,.35)')
  const w = (k: Key) => (mode === 'type' && active === k ? 5 : 2)
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className={`rounded-[28px] border border-gold/25 bg-coal ${compact ? 'flex items-center gap-4 p-4' : 'p-6'}`}>
        {!compact && <p className="eyebrow">Measuring guide</p>}
        <svg viewBox="0 0 260 420" className={compact ? 'h-40 w-auto shrink-0' : 'mx-auto mt-4 h-72 w-auto sm:h-80'} aria-hidden="true">
          <path
            d="M108 26h44v22c4 10 36 14 48 22 6 26 4 44 0 58-5 24-20 36-22 54 0 22 26 40 30 62 6 44 6 86 6 116H44c0-30 0-72 6-116 4-22 30-40 30-62-2-18-17-30-22-54-4-14-6-32 0-58 12-8 44-12 48-22Z"
            fill="#2b2720"
            stroke="rgba(201,162,74,.45)"
            strokeWidth="1.5"
          />
          <rect x="124" y="366" width="12" height="34" fill="#2b2720" />
          <rect x="94" y="400" width="72" height="8" rx="4" fill="#2b2720" />
          <line x1="58" y1="70" x2="202" y2="70" stroke={on('shoulder')} strokeWidth={w('shoulder')} strokeDasharray="6 5" />
          <ellipse cx="130" cy="122" rx="76" ry="10" stroke={on('bust')} strokeWidth={w('bust')} fill="none" />
          <ellipse cx="130" cy="182" rx="50" ry="8" stroke={on('waist')} strokeWidth={w('waist')} fill="none" />
          <ellipse cx="130" cy="248" rx="82" ry="11" stroke={on('hips')} strokeWidth={w('hips')} fill="none" />
          <line x1="232" y1="70" x2="232" y2="364" stroke={on('length')} strokeWidth={w('length')} />
          <path d="M232 70h-8M232 364h-8" stroke={on('length')} strokeWidth={w('length')} />
          <path d="M202 72 L246 176" stroke={on('sleeve')} strokeWidth={w('sleeve')} strokeDasharray="6 5" />
        </svg>
        {compact ? (
          <div>
            <p className="font-display text-2xl text-gold-soft">{item.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-ivory/80">{item.tip}</p>
          </div>
        ) : mode === 'type' ? (
          <div className="mt-4">
            <p className="font-display text-2xl text-gold-soft">{item.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-ivory/80">{item.tip}</p>
          </div>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-ivory/80">
            {mode === 'shop' ? 'No tape at home? No problem. Come to the shop and we will measure you.' : 'We will show you exactly where to place the tape, one measurement at a time.'}
          </p>
        )}
        {!compact && <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-stone">
          Tips: use a soft tape, measure over light clothing, keep the tape snug but not tight, and ask someone to help you.
        </p>}
      </div>
    </aside>
  )
}

function Step({n, title, children}: {n: number; title: string; children: React.ReactNode}) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full border border-gold/60 font-display text-sm text-gold">{n}</span>
        <span className="font-display text-2xl text-ivory">{title}</span>
      </legend>
      {children}
    </fieldset>
  )
}

function Err({children}: {children: React.ReactNode}) {
  return <p className="mt-2 text-sm text-[#f0a3a3]">{children}</p>
}
