import {useMemo, useState} from 'react'
import {waLink, WhatsAppIcon} from './parts'

/* Book a fitting at the shop: pick a day and a time, sent to WhatsApp. */
export function BookFitting() {
  const days = useMemo(() => {
    const out: {key: string; label: string; sub: string}[] = []
    const d = new Date()
    for (let i = 1; out.length < 6; i++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i)
      out.push({
        key: x.toISOString().slice(0, 10),
        label: x.toLocaleDateString('en-GB', {weekday: 'short'}),
        sub: x.toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}),
      })
    }
    return out
  }, [])
  const [day, setDay] = useState(days[0].key)
  const [time, setTime] = useState('Morning')
  const [name, setName] = useState('')
  const picked = days.find((x) => x.key === day)!

  const book = () =>
    window.open(
      waLink(
        `Hello O.S.Y Fashion Home! I'd like to book a fitting at the shop.\n\nName: ${name.trim() || '(not given)'}\nDay: ${picked.label} ${picked.sub}\nTime: ${time}\n\nPlease confirm if that works.`,
      ),
      '_blank',
      'noopener',
    )

  return (
    <div className="flex h-full flex-col rounded-[30px] bg-white p-7 shadow-[0_24px_40px_-28px_rgba(42,31,45,.5)]">
      <span className="w-fit rounded-full bg-blush px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-pine">At the shop</span>
      <h3 className="mt-4 font-chunky text-3xl font-extrabold tracking-tight">Book a fitting</h3>
      <p className="mt-2 text-sm text-muted">Pick a day and time. We'll confirm on WhatsApp.</p>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {days.map((x) => (
          <button
            type="button"
            key={x.key}
            onClick={() => setDay(x.key)}
            className={`rounded-2xl border-2 px-1 py-2 text-center transition ${day === x.key ? 'border-pine bg-pine text-white' : 'border-line hover:border-pine'}`}
          >
            <span className="block text-xs font-bold uppercase">{x.label}</span>
            <span className="block text-sm">{x.sub}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {['Morning', 'Afternoon', 'Evening'].map((t) => (
          <button type="button" key={t} className="option" data-on={time === t} onClick={() => setTime(t)}>
            {t}
          </button>
        ))}
      </div>
      <input className="field mt-4" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name for the fitting" />
      <button type="button" onClick={book} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 font-bold text-white transition hover:bg-pine-deep">
        <WhatsAppIcon className="h-4 w-4" /> Book my fitting
      </button>
    </div>
  )
}

/* Measure on a WhatsApp video call. */
export function VideoMeasure() {
  return (
    <div className="flex h-full flex-col rounded-[30px] bg-sky p-7 text-white shadow-[0_24px_40px_-28px_rgba(42,31,45,.5)]">
      <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">From home</span>
      <h3 className="mt-4 font-chunky text-3xl font-extrabold tracking-tight">Measure on a video call</h3>
      <p className="mt-2 text-white/85">Can't come to the shop? Get a soft tape measure and a friend, and we'll guide you through each measurement.</p>
      <ul className="mt-5 space-y-2 text-sm">
        {['A soft tape measure', 'Light, fitted clothing', 'About 10 minutes', 'Someone to hold the tape'].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-gold-soft text-[11px] font-bold text-ink">✓</span>
            {t}
          </li>
        ))}
      </ul>
      <a
        href={waLink("Hello O.S.Y Fashion Home! I'd like to do my measurements on a video call. When are you free?")}
        target="_blank"
        rel="noopener"
        className="mt-auto flex items-center justify-center gap-2 rounded-full bg-gold-soft px-6 py-3.5 font-bold text-ink transition hover:bg-white"
      >
        <WhatsAppIcon className="h-4 w-4" /> Set up a call
      </a>
    </div>
  )
}

const FAQ = [
  {q: 'Do I need to bring my own fabric?', a: 'No. You can bring yours, or tell us what you have in mind and we will help you choose.'},
  {q: 'Can you sew a style from a picture?', a: 'Yes. Send us any picture you love and we will tell you how we will make it in your fabric and to your measurements.'},
  {q: 'How long does an outfit take?', a: 'It depends on the style and how busy we are. We confirm your date on WhatsApp before we start, so you always know when it will be ready.'},
  {q: "I don't know my measurements. What do I do?", a: 'Book a fitting at the shop, or measure with us on a WhatsApp video call. Both take a few minutes.'},
  {q: 'Do you deliver?', a: 'Ask us on WhatsApp and we will tell you the options for your area.'},
  {q: 'How do I pay?', a: 'Once we agree your price and date on WhatsApp, we share how to pay.'},
]

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y-2 divide-line overflow-hidden rounded-[30px] border-2 border-line bg-white">
      {FAQ.map((f, i) => (
        <div key={f.q}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={open === i}>
            <span className="font-chunky text-lg font-extrabold tracking-tight">{f.q}</span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg font-bold transition ${open === i ? 'rotate-45 bg-pine text-white' : 'bg-blush text-pine'}`}>+</span>
          </button>
          {open === i && <p className="-mt-1 px-6 pb-6 leading-relaxed text-muted">{f.a}</p>}
        </div>
      ))}
    </div>
  )
}
