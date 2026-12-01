import {useMemo, useState} from 'react'
import {ADDRESS, HOURS, waLink, WhatsAppIcon} from './parts'

/* Ask for a fitting at the shop: a simple request sent to WhatsApp. O.S.Y replies if she's available. */
export function BookFitting() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('Morning (9am – 12pm)')
  const [reason, setReason] = useState('Measurements')
  const [tried, setTried] = useState(false)
  const today = useMemo(() => new Date().toISOString().slice(0, 10), [])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!name.trim() || !date) return
    const nice = new Date(date + 'T12:00:00').toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'})
    window.open(
      waLink(`Hello O.S.Y Fashion Home! I'd like to come to the shop.\n\nName: ${name.trim()}\nFor: ${reason}\nDate: ${nice}\nTime: ${time}\n\nAre you available then?`),
      '_blank',
      'noopener',
    )
  }

  return (
    <form onSubmit={send} noValidate className="flex h-full flex-col rounded-[28px] bg-white p-7">
      <span className="kicker">At the shop · Open {HOURS}</span>
      <h3 className="mt-4 font-chunky text-3xl font-bold tracking-tight">Come in for a fitting</h3>
      <p className="mt-2 text-sm text-muted">Tell us when you'd like to come. We'll reply on WhatsApp to let you know if we're available.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-semibold">Your name</span>
          <input className="field" placeholder="e.g. Adaeze" value={name} onChange={(e) => setName(e.target.value)} />
          {tried && !name.trim() && <span className="mt-1 block text-sm text-[#a33a3a]">Please add your name.</span>}
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Date you'd like</span>
          <input type="date" min={today} className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          {tried && !date && <span className="mt-1 block text-sm text-[#a33a3a]">Please pick a date.</span>}
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Time</span>
          <select className="field" value={time} onChange={(e) => setTime(e.target.value)}>
            {['Morning (9am – 12pm)', 'Afternoon (12pm – 3pm)', 'Evening (3pm – 6pm)'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mb-2 mt-4 text-sm font-semibold">What is it for?</p>
      <div className="flex flex-wrap gap-2">
        {['Measurements', 'Try on my outfit', 'Pick up my outfit'].map((r) => (
          <button type="button" key={r} className="option" data-on={reason === r} onClick={() => setReason(r)}>
            {r}
          </button>
        ))}
      </div>
      <button type="submit" className="btn mt-6 md:mt-auto">
        <WhatsAppIcon className="h-4 w-4" /> Ask if you're available
      </button>
    </form>
  )
}

/* Measure on a WhatsApp video call. */
export function VideoMeasure({photo}: {photo: {src: string; srcSet: string}}) {
  return (
    <div id="video" className="flex h-full scroll-mt-32 flex-col rounded-[28px] bg-gold p-7 text-ink">
      <div className="flex items-center gap-3 rounded-[20px] bg-ink p-2.5">
        <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-[14px]">
          <img {...photo} sizes="80px" alt="" className="h-full w-full object-cover object-[50%_20%]" />
          <span className="absolute left-1.5 top-1.5 h-2 w-2 animate-pulse rounded-full bg-[#e0453a]" />
          <span className="measure absolute inset-x-2 top-[56%] h-2 rounded-sm bg-gold-soft [background-image:repeating-linear-gradient(90deg,#1a1512_0_1px,transparent_1px_6px)]" />
        </div>
        <div className="text-[13px] text-cream">
          <b className="block font-chunky text-base text-gold-soft">Video fitting</b>Live with O.S.Y
          <div className="mt-2 flex flex-wrap gap-1">
            {['Bust', 'Waist', 'Hips', 'Length'].map((t, i) => (
              <span key={t} className={`rounded-full px-2 py-0.5 text-[11px] ${i === 1 ? 'bg-gold font-bold text-ink' : 'bg-ink-2'}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <h3 className="mt-6 font-chunky text-3xl font-bold leading-[1.05] tracking-tight">Can't come in? We'll measure you on video.</h3>
      <p className="mt-2 text-ink/80">Get a measuring tape and someone to help, and we'll guide you through each measurement on WhatsApp.</p>
      <ul className="mb-6 mt-5 space-y-2 text-sm font-semibold">
        {['A measuring tape', 'Light, fitted clothing', 'Someone to hold the tape'].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-gold-soft">✓</span>
            {t}
          </li>
        ))}
      </ul>
      <a
        href={waLink("Hello O.S.Y Fashion Home! I'd like to do my measurements on a video call. When are you free?")}
        target="_blank"
        rel="noopener"
        className="btn mt-6 w-full md:mt-auto"
      >
        <WhatsAppIcon className="h-4 w-4" /> Set up a video call
      </a>
    </div>
  )
}

const FAQ = [
  {q: 'What fabrics do you work with?', a: 'Bring your own fabric, or tell us the look you want and we will help you choose. Ask us on WhatsApp about the fabrics we have at the shop.'},
  {q: 'How long does sewing take?', a: 'It depends on the style and how busy we are. We agree your date on WhatsApp before we start, so you always know when your outfit will be ready.'},
  {q: 'How do I pay?', a: 'Once we agree your price and date on WhatsApp, we share how to pay.'},
  {q: 'Do you deliver?', a: 'You can pick up your outfit from the shop. For delivery, message us on WhatsApp and we will tell you the options for your area.'},
  {q: 'Can you sew a style from a picture?', a: 'Yes. Send us any picture you love and we will make it in your fabric, to your measurements.'},
  {q: 'Which measurements do you need?', a: 'It depends on your style. Once you send it, we tell you exactly which measurements we need. Our measuring guide shows how to take each one, or we can measure you at the shop or on a WhatsApp video call.'},
  {q: 'Where is your shop?', a: `We are at ${ADDRESS}. We are open ${HOURS}.`},
]

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-line overflow-hidden rounded-[28px] bg-white">
      {FAQ.map((f, i) => (
        <div key={f.q}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={open === i}>
            <span className="font-chunky text-lg font-bold tracking-tight">{f.q}</span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg font-bold transition ${open === i ? 'rotate-45 bg-ink text-gold-soft' : 'bg-card text-ink'}`}>+</span>
          </button>
          {open === i && <p className="-mt-1 px-6 pb-6 leading-relaxed text-muted">{f.a}</p>}
        </div>
      ))}
    </div>
  )
}
