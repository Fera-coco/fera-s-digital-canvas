import {useMemo, useState} from 'react'
import {waLink, WhatsAppIcon} from './parts'

const OUTFITS = ['Dress', 'Gown', 'Skirt and blouse', 'Two-piece set', 'Kaftan', 'Something else']

type MeasureMode = 'self' | 'shop' | 'video'

export function OrderForm() {
  const [name, setName] = useState('')
  const [outfit, setOutfit] = useState('')
  const [fabric, setFabric] = useState<'own' | 'buy'>('own')
  const [date, setDate] = useState('')
  const [occasion, setOccasion] = useState('')
  const [mode, setMode] = useState<MeasureMode>('self')
  const [notes, setNotes] = useState('')
  const [tried, setTried] = useState(false)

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
      'Style: I will send my style picture here',
      `Fabric: ${fabric === 'own' ? 'I will send my own fabric' : 'Please get the fabric for me'}`,
    ]
    if (date) lines.push(`Event date: ${new Date(date + 'T12:00:00').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'})}${occasion ? ` (${occasion})` : ''}`)
    else if (occasion) lines.push(`Occasion: ${occasion}`)
    if (mode === 'self') lines.push('Measurements: please tell me which ones you need and I will send them')
    if (mode === 'shop') lines.push('Measurements: I will come to the shop')
    if (mode === 'video') lines.push('Measurements: please measure me on a WhatsApp video call')
    if (notes.trim()) lines.push('', `Notes: ${notes.trim()}`)
    return lines.join('\n')
  }, [name, outfit, fabric, date, occasion, mode, notes])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!ready) return
    window.open(waLink(message), '_blank', 'noopener')
  }

  return (
    <form onSubmit={send} className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]" noValidate>
      <div className="space-y-9 rounded-[28px] bg-white p-6 sm:p-10">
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

          <p className="mt-3 text-sm text-muted">You'll send a picture of your style in the WhatsApp chat that opens.</p>
        </Row>

        <Row n={3} title="Your fabric">
          <p className="mb-3 text-sm text-muted">Will you send us your own fabric, or should we get it for you?</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="option" data-on={fabric === 'own'} onClick={() => setFabric('own')}>
              I'll send my own fabric
            </button>
            <button type="button" className="option" data-on={fabric === 'buy'} onClick={() => setFabric('buy')}>
              Please get the fabric for me
            </button>
          </div>
          {fabric === 'buy' && <p className="mt-3 text-sm text-muted">We'll tell you the fabric options and price on WhatsApp.</p>}
        </Row>

        <Row n={4} title="When do you need it?">
          <div className="grid gap-3 sm:grid-cols-2">
            <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Event date" />
            <input className="field" placeholder="Occasion (wedding, birthday…)" value={occasion} onChange={(e) => setOccasion(e.target.value)} aria-label="Occasion" />
          </div>
          {daysLeft !== null && daysLeft < 0 && <Err>That date has passed. Please check it.</Err>}
          {daysLeft !== null && daysLeft >= 0 && daysLeft < 14 && (
            <p className="mt-3 rounded-xl border-l-4 border-gold bg-cream px-4 py-3 text-sm text-ink">Your date is close. Send it anyway and we'll tell you on WhatsApp if we can make it in time.</p>
          )}
        </Row>

        <Row n={5} title="Your measurements">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="option" data-on={mode === 'self'} onClick={() => setMode('self')}>
              I'll measure myself
            </button>
            <button type="button" className="option" data-on={mode === 'shop'} onClick={() => setMode('shop')}>
              I'll come to the shop
            </button>
            <button type="button" className="option" data-on={mode === 'video'} onClick={() => setMode('video')}>
              Measure me on video call
            </button>
          </div>
          <p className="mt-3 text-sm text-muted">
            {mode === 'self' && (
              <>
                We'll tell you which measurements we need for your style. Our <a href="#measure" className="font-semibold text-ink underline underline-offset-2">measuring guide</a> shows you how to take each one.
              </>
            )}
            {mode === 'shop' && "We'll take your measurements properly when you come in."}
            {mode === 'video' && "Keep a measuring tape close. We'll guide you through each one on a WhatsApp video call."}
          </p>
        </Row>

        <Row n={6} title="Anything else?">
          <textarea className="field min-h-24" placeholder="Colour, length, how you like it to fit…" value={notes} onChange={(e) => setNotes(e.target.value)} aria-label="Notes" />
        </Row>

        <button type="submit" className="btn w-full sm:w-auto">
          <WhatsAppIcon className="h-4 w-4" /> Send my order on WhatsApp
        </button>
      </div>

      <aside className="rounded-[28px] bg-ink p-7 text-cream lg:sticky lg:top-28">
        <p className="font-chunky text-2xl font-bold">What happens next</p>
        <ol className="mt-5 space-y-5">
          {[
            ['Send your style', 'Your order opens in WhatsApp. Add a picture of the style you want.'],
            ['We reply', "We confirm your price and date, and tell you exactly which measurements we need."],
            ['Send your measurements', 'Use our measuring guide, come to the shop, or measure with us on a video call.'],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold font-bold text-ink">{i + 1}</span>
              <span>
                <b className="block">{t}</b>
                <span className="text-sm text-[#bfb3a5]">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </aside>
    </form>
  )
}

function Row({n, title, children}: {n: number; title: string; children: React.ReactNode}) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-baseline gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gold font-chunky text-sm font-bold text-ink">{n}</span>
        <span className="font-chunky text-2xl font-bold tracking-tight text-ink">{title}</span>
      </legend>
      {children}
    </fieldset>
  )
}

function Err({children}: {children: React.ReactNode}) {
  return <p className="mt-2 text-sm text-[#a33a3a]">{children}</p>
}
