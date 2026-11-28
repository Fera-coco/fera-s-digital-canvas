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
    <form onSubmit={send} className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr]" noValidate>
      {/* the measurement book */}
      <div className="relative">
        <div className="absolute -top-3 left-10 right-10 z-10 flex justify-between" aria-hidden="true">
          {Array.from({length: 9}, (_, i) => (
            <span key={i} className="h-6 w-3 rounded-full border-2 border-espresso/50 bg-cream" />
          ))}
        </div>
        <div className="notebook rotate-[-0.6deg] rounded-[6px] py-10 pl-[72px] pr-6 shadow-[0_30px_60px_-30px_rgba(43,31,24,.5)] sm:pr-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-3xl italic text-wine">Measurement book</p>
            <p className="hand text-xl text-espresso/60">Order no. ____</p>
          </div>

          <div className="mt-6 space-y-7">
            <Line n={1} title="Name">
              <input className="pen" placeholder="write your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" />
              {tried && !name.trim() && <Err>Please write your name.</Err>}
            </Line>

            <Line n={2} title="Making">
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                {OUTFITS.map((o) => (
                  <button type="button" key={o} className="tick" data-on={outfit === o} onClick={() => setOutfit(o)}>
                    {o}
                  </button>
                ))}
              </div>
              {tried && !outfit && <Err>Circle the closest one. Explain more in the notes.</Err>}
            </Line>

            <Line n={3} title="Style">
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                <button type="button" className="tick" data-on={effectiveFrom === 'picture'} onClick={() => { setStyleFrom('picture'); setLook('') }}>
                  my own picture
                </button>
                <button type="button" className="tick" data-on={effectiveFrom === 'look'} onClick={() => setStyleFrom('look')}>
                  one of your looks
                </button>
              </div>
              {effectiveFrom === 'look' ? (
                <select className="pen mt-2 cursor-pointer" value={look} onChange={(e) => setLook(e.target.value)} aria-label="Choose a look">
                  <option value="">choose a look…</option>
                  {LOOKS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              ) : (
                <p className="hand mt-1 text-xl text-espresso/60">(attach it in the WhatsApp chat that opens)</p>
              )}
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
                <button type="button" className="tick" data-on={fabric === 'have'} onClick={() => setFabric('have')}>
                  I have my fabric
                </button>
                <button type="button" className="tick" data-on={fabric === 'help'} onClick={() => setFabric('help')}>
                  help me choose fabric
                </button>
              </div>
            </Line>

            <Line n={4} title="Date">
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="date" className="pen [color-scheme:light]" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Event date" />
                <input className="pen" placeholder="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} aria-label="Occasion" />
              </div>
              {daysLeft !== null && daysLeft < 0 && <Err>That date has passed. Please check it.</Err>}
              {daysLeft !== null && daysLeft >= 0 && daysLeft < 14 && (
                <p className="hand mt-2 -rotate-1 text-2xl text-[#b3261e]">Your date is close! Send it anyway and we'll tell you if we can make it in time.</p>
              )}
            </Line>

            <Line n={5} title="Measure">
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                <button type="button" className="tick" data-on={mode === 'type'} onClick={() => setMode('type')}>
                  I'll write them
                </button>
                <button type="button" className="tick" data-on={mode === 'shop'} onClick={() => setMode('shop')}>
                  I'll come to the shop
                </button>
                <button type="button" className="tick" data-on={mode === 'video'} onClick={() => setMode('video')}>
                  video call
                </button>
              </div>
              {mode === 'type' && (
                <>
                  <div className="mt-3 flex items-center justify-end gap-2 text-sm">
                    {(['in', 'cm'] as const).map((u) => (
                      <button type="button" key={u} onClick={() => setUnit(u)} className={`tick !text-lg ${unit === u ? '' : 'opacity-60'}`} data-on={unit === u}>
                        {u === 'in' ? 'inches' : 'cm'}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 lg:hidden">
                    <MeasureGuide active={active} mode={mode} compact />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                    {MEASURES.map((x) => (
                      <label key={x.key} className="flex items-end gap-2">
                        <span className={`hand shrink-0 text-xl ${active === x.key ? 'text-wine' : 'text-espresso/70'}`}>{x.label} –</span>
                        <input
                          inputMode="decimal"
                          className="pen !text-2xl"
                          placeholder="__"
                          value={m[x.key]}
                          onFocus={() => setActive(x.key)}
                          onChange={(e) => setM({...m, [x.key]: e.target.value.replace(/[^\d.]/g, '')})}
                        />
                      </label>
                    ))}
                  </div>
                </>
              )}
              {mode === 'video' && <p className="hand mt-2 text-xl text-espresso/70">Keep a soft tape close. We'll guide you, one measurement at a time.</p>}
              {mode === 'shop' && <p className="hand mt-2 text-xl text-espresso/70">We'll measure you properly when you come in.</p>}
            </Line>

            <Line n={6} title="Notes">
              <textarea className="pen min-h-20 resize-none" placeholder="colour, length, how you like it to fit…" value={notes} onChange={(e) => setNotes(e.target.value)} aria-label="Notes" />
            </Line>
          </div>

          <button type="submit" className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-wine px-8 py-4 font-semibold text-cream shadow-lg shadow-wine/30 transition hover:bg-wine-soft sm:w-auto">
            <WhatsAppIcon /> Send my order on WhatsApp
          </button>
        </div>
      </div>

      <div className="hidden lg:block">
        <MeasureGuide active={active} mode={mode} />
      </div>
    </form>
  )
}

function MeasureGuide({active, mode, compact}: {active: Key; mode: MeasureMode; compact?: boolean}) {
  const item = MEASURES.find((x) => x.key === active)!
  const on = (k: Key) => (mode === 'type' && active === k ? 'var(--color-tape)' : 'rgba(251,248,242,.6)')
  const w = (k: Key) => (mode === 'type' && active === k ? 6 : 2)
  return (
    <aside className="lg:sticky lg:top-28">
      <div className={`grain relative overflow-hidden rounded-[4px] bg-[#3a2c22] text-cream ${compact ? 'flex items-center gap-4 p-4' : 'rotate-[1deg] p-7'}`}>
        {!compact && <p className="hand text-2xl text-[#f3e7cf]">How to measure ↓</p>}
        <svg viewBox="0 0 260 420" className={compact ? 'h-36 w-auto shrink-0' : 'mx-auto mt-2 h-80 w-auto'} aria-hidden="true">
          <path
            d="M108 26h44v22c4 10 36 14 48 22 6 26 4 44 0 58-5 24-20 36-22 54 0 22 26 40 30 62 6 44 6 86 6 116H44c0-30 0-72 6-116 4-22 30-40 30-62-2-18-17-30-22-54-4-14-6-32 0-58 12-8 44-12 48-22Z"
            fill="none"
            stroke="rgba(251,248,242,.55)"
            strokeWidth="2"
          />
          <rect x="124" y="366" width="12" height="34" fill="rgba(251,248,242,.4)" />
          <rect x="94" y="400" width="72" height="6" rx="3" fill="rgba(251,248,242,.4)" />
          <line x1="58" y1="70" x2="202" y2="70" stroke={on('shoulder')} strokeWidth={w('shoulder')} strokeDasharray="6 5" />
          <ellipse cx="130" cy="122" rx="76" ry="10" stroke={on('bust')} strokeWidth={w('bust')} fill="none" />
          <ellipse cx="130" cy="182" rx="50" ry="8" stroke={on('waist')} strokeWidth={w('waist')} fill="none" />
          <ellipse cx="130" cy="248" rx="82" ry="11" stroke={on('hips')} strokeWidth={w('hips')} fill="none" />
          <line x1="232" y1="70" x2="232" y2="364" stroke={on('length')} strokeWidth={w('length')} />
          <path d="M232 70h-8M232 364h-8" stroke={on('length')} strokeWidth={w('length')} />
          <path d="M202 72 L246 176" stroke={on('sleeve')} strokeWidth={w('sleeve')} strokeDasharray="6 5" />
        </svg>
        {mode === 'type' || compact ? (
          <div className={compact ? '' : 'mt-3'}>
            <p className="hand text-3xl text-tape">{item.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-cream/85">{item.tip}</p>
          </div>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-cream/85">
            {mode === 'shop' ? 'No tape at home? No problem. Come to the shop and we will measure you.' : 'We will show you exactly where to place the tape, one measurement at a time.'}
          </p>
        )}
        {!compact && (
          <p className="hand mt-5 border-t border-dashed border-cream/30 pt-4 text-lg leading-snug text-cream/75">
            Soft tape · light clothing · snug, not tight · ask a friend to help
          </p>
        )}
      </div>
    </aside>
  )
}

function Line({n, title, children}: {n: number; title: string; children: React.ReactNode}) {
  return (
    <fieldset className="relative">
      <legend className="hand absolute -left-[62px] top-0 w-12 text-right text-xl text-[#b3261e]">{n}.</legend>
      <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.25em] text-espresso/55">{title}</p>
      {children}
    </fieldset>
  )
}

function Err({children}: {children: React.ReactNode}) {
  return <p className="hand mt-1 text-xl text-[#b3261e]">{children}</p>
}
