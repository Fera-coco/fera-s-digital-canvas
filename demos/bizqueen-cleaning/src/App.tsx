import {useEffect, useState} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {FAQ, LAGOS_AREAS, ROOMS, SERVICES, SPACES, WHEN, wa} from './content'
import {DemoBanner, Watermark} from './Watermark'

const IMG = (n: string) => `${import.meta.env.BASE_URL}img/${n}.jpg`

const NAV = [
  ['Home', '#home'],
  ['Our work', '#work'],
  ['Services', '#services'],
  ['Areas', '#areas'],
  ['FAQ', '#faq'],
] as const

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      {rootMargin: '0px 0px -8% 0px'},
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* Her logo redrawn as type: white serif BQ with the swash, on her brand blue.
   Swap for the original file once she sends it. */
function Mark({className = 'h-11 w-11'}: {className?: string}) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#004aad" />
      <text x="31" y="41" textAnchor="middle" fontFamily="DM Serif Display, Georgia, serif" fontSize="30" fill="#fff" letterSpacing="-2">BQ</text>
      <path d="M12 44c10 2 26 1 36-8 5-4.5 6-10 2-12" stroke="#ffc20e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Logo({light = false}: {light?: boolean}) {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="BizQueen Cleaning Services, home">
      <Mark />
      <span className="leading-none">
        <span className={`block font-display text-[1.45rem] ${light ? 'text-white' : 'text-ink'}`}>BizQueen</span>
        <span className={`mt-1 block text-[0.58rem] font-bold tracking-[0.3em] ${light ? 'text-crown' : 'text-royal'}`}>CLEANING SERVICES</span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-[0.95rem] font-semibold text-ink/75 transition hover:text-royal">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#quote" className="hidden rounded-full bg-royal px-5 py-2.5 text-sm font-bold text-white transition hover:bg-royal-deep sm:inline-flex">
            Get a free quote
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-cream px-5 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-3.5 font-display text-2xl">
              {label} <Icon name="arrow" className="h-4 w-4 text-royal" />
            </a>
          ))}
          <a href="#quote" onClick={() => setOpen(false)} className="mt-4 flex justify-center rounded-full bg-royal py-3.5 font-bold text-white">
            Get a free quote
          </a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-16">
        <div className="flex flex-col gap-6">
          <div>
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-royal">
            <span className="h-1 w-8 rounded-full bg-crown" /> Deep &amp; industrial cleaning
          </p>
          <h1 className="mt-5 font-display text-[3.1rem] leading-[0.98] tracking-[-0.01em] text-ink sm:text-[4.2rem] lg:text-[5.6rem]">
            We clean what others <em className="text-royal">skip.</em>
          </h1>
          </div>
          <div>
          <p className="max-w-lg text-lg leading-relaxed text-muted lg:text-xl">
            Rusted bathtubs, stained toilets, kitchens buried in dust. BizQueen cleans homes, offices, factories and new buildings, in Lagos and outside Lagos.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-royal px-7 py-4 font-bold text-white transition hover:bg-royal-deep">
              Get a free quote <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-4 font-bold text-ink transition hover:border-royal hover:text-royal">
              See our work
            </a>
          </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] pb-16 lg:h-full lg:pb-0">
          <figure className="relative ml-auto w-[84%] overflow-hidden rounded-[26px] lg:absolute lg:bottom-16 lg:right-0 lg:top-0 shadow-[0_30px_60px_-30px_rgba(11,27,63,.55)]">
            <img src={IMG('kit-after2')} alt="A clean kitchen with orange cabinets after a BizQueen deep clean" className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-full" />
            <span className="absolute right-4 top-4 rounded-full bg-royal px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white">After</span>
          </figure>
          <figure className="absolute bottom-4 left-0 w-[40%] -rotate-[4deg] lg:bottom-2 rounded-md bg-white p-2.5 shadow-[0_24px_40px_-18px_rgba(11,27,63,.55)]">
            <img src={IMG('kit-hero-before')} alt="The same kitchen before cleaning: a ladder and dirt across the floor" className="aspect-[4/5] w-full rounded-sm object-cover" />
            <span className="absolute left-5 top-5 rounded-full bg-ink/85 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-white">Before</span>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Strip() {
  const words = ['Bathtubs', 'Toilets', 'Kitchens', 'Floors', 'Offices', 'Factories', 'New buildings', 'Lagos', 'Outside Lagos']
  return (
    <div className="overflow-hidden bg-royal py-4 text-white" aria-hidden="true">
      <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl italic">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w} <span className="h-1.5 w-1.5 rotate-45 bg-crown" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Real jobs: each card starts dirty and wipes clean ---------- */
const JOBS = [
  {title: 'Bathtub', note: 'Rust, stains and dirt', before: 'tub-before', after: 'tub-after', wide: true},
  {title: 'Toilet', note: 'Bowl, seat and floor', before: 'wc-before', after: 'wc-after', wide: false},
  {title: 'Kitchen', note: 'Floors covered in dirt', before: 'kit-before', after: 'kit-after', wide: false},
]

function JobCard({job, i}: {job: (typeof JOBS)[number]; i: number}) {
  const [clean, setClean] = useState(false)
  const [seen, setSeen] = useState(false)
  const [shown, setShown] = useState(false) // label follows the wipe once it finishes
  useEffect(() => {
    if (!seen) return
    const t = setTimeout(() => setClean(true), 700 + i * 450)
    return () => clearTimeout(t)
  }, [seen, i])
  return (
    <article
      ref={(el) => {
        if (!el || seen) return
        const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), {threshold: 0.5})
        io.observe(el)
      }}
      data-reveal
      style={{transitionDelay: `${i * 100}ms`}}
      className={job.wide ? 'sm:col-span-2' : ''}
    >
      <button type="button" onClick={() => setClean((c) => !c)} className={`relative block w-full overflow-hidden rounded-[22px] bg-ink ${job.wide ? 'aspect-[8/5]' : 'aspect-[4/5]'} lg:aspect-auto lg:h-[28rem]`} aria-label={`${job.title}: show ${clean ? 'before' : 'after'}`}>
        <img src={IMG(job.before)} alt={`${job.title} before cleaning`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <img src={IMG(job.after)} alt={`${job.title} after cleaning`} className={`wipe absolute inset-0 h-full w-full object-cover ${clean ? 'on' : ''}`} loading="lazy" onTransitionEnd={() => setShown(clean)} />
        <span className={`blade pointer-events-none absolute inset-y-0 w-1.5 -translate-x-1/2 bg-white shadow-[0_0_18px_4px_rgba(255,255,255,.8)] ${clean ? 'on' : ''}`} />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-white transition-colors duration-300 ${shown ? 'bg-royal' : 'bg-ink/80'}`}>{shown ? 'After' : 'Before'}</span>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-bold text-ink shadow">
          <Icon name="sparkle" className="h-3.5 w-3.5 text-royal" /> {clean ? 'See before' : 'Clean it'}
        </span>
      </button>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl">{job.title}</h3>
        <p className="text-sm text-muted">{job.note}</p>
      </div>
    </article>
  )
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Our work</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">
            Don't take our word for it. <em className="text-royal">Watch it get clean.</em>
          </h2>
        </div>
        <p className="max-w-xs text-muted">Each photo starts as we found it. Tap any of them to switch between before and after.</p>
      </div>
      <div className="mt-12 grid items-stretch gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {JOBS.map((j, i) => (
          <JobCard key={j.title} job={j} i={i} />
        ))}
        <a href="#quote" data-reveal className="group flex flex-col justify-between gap-8 overflow-hidden rounded-[22px] bg-royal p-7 text-white sm:col-span-2 sm:p-10 lg:h-full">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-crown">Your space next</p>
            <p className="mt-3 max-w-xl font-display text-4xl leading-[1.05] sm:text-5xl">Send us your before. We'll send back the after.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {[
              ['chat', 'Send photos of the space on WhatsApp'],
              ['calendar', 'Get your quote and pick a day'],
              ['sparkle', 'We clean it, top to bottom'],
            ].map(([icon, text]) => (
              <li key={text} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 sm:flex-col sm:items-start">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-crown text-ink">
                  <Icon name={icon} className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="text-[0.95rem] font-semibold leading-snug">{text}</span>
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-white px-6 py-3.5 font-bold text-royal transition group-hover:bg-sky">
            Get a free quote <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" strokeWidth={2.2} />
          </span>
        </a>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-ice py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">What we do</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">Two services, done properly.</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <article key={s.id} data-reveal style={{transitionDelay: `${i * 120}ms`}} className={`flex flex-col overflow-hidden rounded-[28px] ${i === 0 ? 'bg-white' : 'bg-ink text-white'}`}>
              <img src={IMG(i === 0 ? 'wc-room' : 'kit-after')} alt="" className="h-56 w-full object-cover sm:h-64" loading="lazy" />
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <h3 className="font-display text-4xl">{s.name}</h3>
                <p className={`mt-3 max-w-md ${i === 0 ? 'text-muted' : 'text-white/70'}`}>{s.line}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {s.included.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[0.95rem]">
                      <Icon name="check" className={`mt-1 h-4 w-4 shrink-0 ${i === 0 ? 'text-royal' : 'text-crown'}`} strokeWidth={2.6} />
                      {t}
                    </li>
                  ))}
                </ul>
                <a href={wa(`Hello BizQueen! I'd like a quote for ${s.name.toLowerCase()}.`)} target="_blank" rel="noreferrer" className={`mt-auto inline-flex items-center gap-2 self-start whitespace-nowrap pt-8 font-bold underline decoration-2 underline-offset-[6px] ${i === 0 ? 'text-royal decoration-crown' : 'text-white decoration-crown'}`}>
                  Ask about {s.name.toLowerCase()} <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div data-reveal className="mt-6 flex flex-wrap gap-2.5">
          {['Homes', 'Offices', 'Factories', 'Warehouses', 'New buildings', 'Shops'].map((t) => (
            <span key={t} className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Room-by-room checklist ---------- */
function Checklist() {
  const [tab, setTab] = useState(0)
  const room = ROOMS[tab]
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="flex flex-col justify-between gap-8">
          <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">The BizQueen checklist</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-5xl">No corner left behind.</h2>
          <p className="mt-4 max-w-md text-lg text-muted">Pick a space and see exactly what a BizQueen deep clean covers. No guessing, no "we forgot that part".</p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Spaces">
            {ROOMS.map((r, i) => (
              <button
                key={r.name}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${tab === i ? 'bg-royal text-white shadow-[0_10px_22px_-10px_var(--color-royal)]' : 'bg-white text-ink hover:bg-sky'}`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
        <div data-reveal className="relative rounded-[32px] bg-white p-6 shadow-[0_30px_60px_-36px_rgba(7,26,77,.45)] sm:p-9" role="tabpanel">
          <div className="flex items-center justify-between border-b border-line pb-5">
            <p className="font-display text-3xl">{room.name}</p>
            <span className="rounded-full bg-ice px-3 py-1 text-xs font-bold text-royal">{room.items.length} tasks</span>
          </div>
          <ul key={room.name} className="divide-y divide-line">
            {room.items.map((t, i) => (
              <li key={t} className="flex items-center gap-4 py-4 text-[1.02rem] font-semibold">
                <span className="pop grid h-8 w-8 shrink-0 place-items-center rounded-full bg-royal text-white" style={{animationDelay: `${i * 90}ms`}}>
                  <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Quote builder: three short steps, ends in a ready-to-send WhatsApp message ---------- */
function QuoteBuilder() {
  const [step, setStep] = useState(0)
  const [service, setService] = useState('')
  const [space, setSpace] = useState('')
  const [size, setSize] = useState('')
  const [where, setWhere] = useState<'Lagos' | 'Outside Lagos' | ''>('')
  const [place, setPlace] = useState('')
  const [when, setWhen] = useState('')
  const [date, setDate] = useState('')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')

  const sizes = SPACES.find((s) => s.id === space)?.sizes ?? []
  const ok = [service && space, size && where && place.trim(), when && (when !== 'I have a date in mind' || date) && name.trim()]

  const message = [
    `Hello BizQueen! I'd like a quote, please.`,
    ``,
    `Service: ${service || '...'}`,
    `Space: ${space || '...'}${size ? ` (${size})` : ''}`,
    `Location: ${place.trim() || '...'}${where ? `, ${where}` : ''}`,
    `When: ${when === 'I have a date in mind' && date ? new Date(date).toLocaleDateString('en-GB', {day: 'numeric', month: 'long'}) : when || '...'}`,
    note.trim() ? `Notes: ${note.trim()}` : '',
    ``,
    `My name: ${name.trim() || '...'}`,
  ]
    .filter((l, i, a) => l !== '' || a[i - 1] !== '')
    .join('\n')

  const chip = (active: boolean) =>
    `rounded-2xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${active ? 'border-royal bg-royal text-white shadow-[0_8px_18px_-10px_var(--color-royal)]' : 'border-line bg-white text-ink hover:border-royal/50 hover:bg-ice'}`
  const label = 'mb-2.5 block text-xs font-bold uppercase tracking-[0.14em] text-muted'
  const input = 'w-full rounded-2xl border border-line bg-white px-4 py-3 text-[0.95rem] outline-none transition placeholder:text-muted/60 focus:border-royal focus:ring-4 focus:ring-royal/10'

  return (
    <div className="relative rounded-[28px] bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgba(7,26,77,.55)] sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-2xl">Get your free quote</p>
          <p className="text-sm text-muted">Three quick steps. Sent straight to WhatsApp.</p>
        </div>
        <span className="shrink-0 rounded-full bg-ice px-3 py-1 text-xs font-bold text-royal">Step {Math.min(step + 1, 3)} of 3</span>
      </div>
      <div className="mb-6 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i <= step ? 'bg-royal' : 'bg-sky'}`} />
        ))}
      </div>

      {step === 0 && (
        <div key="s0" className="pop space-y-5">
          <fieldset>
            <legend className={label}>What do you need?</legend>
            <div className="grid grid-cols-2 gap-2">
              {['Deep cleaning', 'Industrial cleaning'].map((s) => (
                <button key={s} type="button" onClick={() => setService(s)} className={chip(service === s)} aria-pressed={service === s}>
                  {s}
                </button>
              ))}
              <button type="button" onClick={() => setService('Not sure yet')} className={`${chip(service === 'Not sure yet')} col-span-2 text-center`} aria-pressed={service === 'Not sure yet'}>
                Not sure yet, help me choose
              </button>
            </div>
          </fieldset>
          <fieldset>
            <legend className={label}>What are we cleaning?</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SPACES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSpace(s.id)
                    setSize('')
                  }}
                  className={`${chip(space === s.id)} flex flex-col items-start gap-2`}
                  aria-pressed={space === s.id}
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                  <span className="leading-tight">{s.id}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      {step === 1 && (
        <div key="s1" className="pop space-y-5">
          <fieldset>
            <legend className={label}>How big is it?</legend>
            <div className="grid gap-2">
              {sizes.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)} className={`${chip(size === s)} flex items-center justify-between`} aria-pressed={size === s}>
                  {s}
                  {size === s && <Icon name="check" className="h-4 w-4" strokeWidth={2.6} />}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className={label}>Where is it?</legend>
            <div className="mb-2 grid grid-cols-2 gap-2">
              {(['Lagos', 'Outside Lagos'] as const).map((w) => (
                <button key={w} type="button" onClick={() => setWhere(w)} className={`${chip(where === w)} text-center`} aria-pressed={where === w}>
                  {w}
                </button>
              ))}
            </div>
            <input className={input} value={place} onChange={(e) => setPlace(e.target.value)} placeholder={where === 'Outside Lagos' ? 'Town and state, e.g. Abeokuta, Ogun' : 'Area, e.g. Lekki Phase 1'} aria-label="Area or town" />
          </fieldset>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className="pop space-y-5">
          <fieldset>
            <legend className={label}>When do you need us?</legend>
            <div className="grid grid-cols-2 gap-2">
              {WHEN.map((w) => (
                <button key={w} type="button" onClick={() => setWhen(w)} className={chip(when === w)} aria-pressed={when === w}>
                  {w}
                </button>
              ))}
            </div>
            {when === 'I have a date in mind' && <input type="date" className={`${input} mt-2`} value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} aria-label="Preferred date" />}
          </fieldset>
          <div className="grid gap-2">
            <label className={label} htmlFor="q-name">
              Your name
            </label>
            <input id="q-name" className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mrs. Adebayo" autoComplete="name" />
            <textarea className={`${input} min-h-[76px] resize-none`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything we should know? (optional)" aria-label="Notes" maxLength={300} />
          </div>
        </div>
      )}

      {step === 3 && (
        <div key="s3" className="pop">
          <p className={label}>Your message is ready</p>
          <div className="rounded-2xl bg-[#e9f6ee] p-3">
            <div className="ml-auto max-w-[92%] whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-4 py-3 text-[0.88rem] leading-relaxed text-[#111b21] shadow-sm">{message}</div>
          </div>
          <a href={wa(message)} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2.5 rounded-full bg-wa py-4 font-bold text-white transition hover:brightness-110">
            <WhatsAppIcon /> Send on WhatsApp
          </a>
          <button type="button" onClick={() => setStep(0)} className="mt-3 w-full text-center text-sm font-semibold text-muted underline-offset-4 hover:text-royal hover:underline">
            Change my answers
          </button>
        </div>
      )}

      {step < 3 && (
        <div className="mt-6 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-ink transition hover:bg-ice" aria-label="Back">
              <Icon name="back" />
            </button>
          )}
          <button
            type="button"
            disabled={!ok[step]}
            onClick={() => setStep((s) => s + 1)}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-royal font-bold text-white transition enabled:hover:bg-royal-deep disabled:cursor-not-allowed disabled:bg-sky disabled:text-muted"
          >
            {step === 2 ? 'Preview my message' : 'Continue'} <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}


function Quote() {
  const steps = ['Tell us about the space', 'We send your quote on WhatsApp', 'We come and clean']
  return (
    <section id="quote" className="relative bg-royal py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="flex flex-col justify-between gap-10">
          <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-crown">Free quote</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">Get your quote without the back and forth.</h2>
          </div>
          <ol className="space-y-5">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-5">
                <span className="font-display text-5xl italic leading-none text-crown">{i + 1}</span>
                <span className="text-lg font-semibold">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal>
          <QuoteBuilder />
        </div>
      </div>
    </section>
  )
}

/* ---------- Area checker ---------- */
function Areas() {
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const hit = term.length > 1 ? LAGOS_AREAS.find((a) => a.toLowerCase().includes(term) || term.includes(a.toLowerCase())) : undefined
  const shown = LAGOS_AREAS.filter((a) => a !== 'VI').slice(0, 24)
  return (
    <section id="areas" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid items-stretch gap-12 lg:grid-cols-2">
        <div data-reveal className="flex flex-col justify-between gap-8">
          <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">Where we work</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-5xl">All over Lagos, and beyond it.</h2>
          <p className="mt-4 max-w-md text-lg text-muted">Type your area to check. If you're outside Lagos, we still come to you. Just tell us where.</p>
          </div>
          <div className="relative max-w-md">
            <div className="relative">
            <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. Ikeja, Lekki, Ibadan"
              className="w-full rounded-full border border-line bg-white py-4 pl-12 pr-5 text-base font-medium outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10"
              aria-label="Check your area"
            />
            </div>
          <div className="absolute left-0 right-0 top-full z-10 mt-3" aria-live="polite">
            {term.length > 1 &&
              (hit ? (
                <p key="y" className="pop flex items-start gap-3 rounded-2xl bg-ice p-4 font-semibold">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-royal text-white">
                    <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span>
                    Yes! We cover <span className="text-royal">{hit === 'VI' ? 'Victoria Island' : hit}</span> in Lagos.{' '}
                    <a href="#quote" className="underline underline-offset-4">
                      Get your quote
                    </a>
                  </span>
                </p>
              ) : (
                <p key="n" className="pop flex items-start gap-3 rounded-2xl bg-ice p-4 font-semibold">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-aqua text-ink">
                    <Icon name="pin" className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  <span>
                    We work outside Lagos too.{' '}
                    <a href={wa(`Hello BizQueen! Do you cover ${q.trim()}? I'd like a quote.`)} target="_blank" rel="noreferrer" className="text-royal underline underline-offset-4">
                      Ask us about {q.trim()} on WhatsApp
                    </a>
                  </span>
                </p>
              ))}
          </div>
          </div>
        </div>
        <div data-reveal className="relative overflow-hidden rounded-[32px] bg-royal p-7 text-white sm:p-9">
          <p className="relative text-xs font-extrabold uppercase tracking-[0.22em] text-crown">Some of the Lagos areas we cover</p>
          <ul className="relative mt-5 flex flex-wrap gap-2">
            {shown.map((a) => (
              <li key={a} className="rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/20">
                {a}
              </li>
            ))}
            <li className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-royal">and more</li>
          </ul>
          <div className="relative mt-7 flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-crown text-ink">
              <Icon name="pin" className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <p className="text-sm font-semibold leading-snug">Outside Lagos? We take jobs in other states too. Send your location and we'll plan it with you.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-ice py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div data-reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">FAQ</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">Questions people ask us.</h2>
        </div>
        <div className="mt-12 space-y-3">
          {FAQ.map((f, i) => (
            <div key={f.q} data-reveal className="overflow-hidden rounded-3xl bg-white">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-bold" aria-expanded={open === i}>
                {f.q}
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${open === i ? 'rotate-45 bg-royal text-white' : 'bg-ice text-royal'}`}>
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2.6} />
                </span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


function Cta() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div data-reveal className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[32px] bg-ink text-white md:grid-cols-2">
        <img src={IMG('tub-after')} alt="" className="h-64 w-full object-cover md:h-full" loading="lazy" />
        <div className="p-8 sm:p-12">
          <h2 className=" font-display text-4xl leading-[1.05] sm:text-5xl">Ready for a space that feels brand new?</h2>
          <p className="mt-4 text-white/70">Send us a message today. Tell us what needs cleaning and we'll take it from there.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="rounded-full bg-white px-6 py-3.5 font-bold text-ink transition hover:bg-sky">
              Get a free quote
            </a>
            <a href={wa('Hello BizQueen! I would like to book a cleaning.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3.5 font-bold text-white transition hover:brightness-110">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-16 text-white sm:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-white/65">Deep cleaning and industrial cleaning for homes, offices, factories and new buildings, in Lagos and outside Lagos.</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-crown">Pages</p>
          <ul className="mt-4 space-y-2.5">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="text-white/80 hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-crown">Talk to us</p>
          <a href={wa('Hello BizQueen!')} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-wa px-5 py-3 font-bold transition hover:brightness-110">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <p className="mt-4 flex items-center gap-2 text-white/70">
            <Icon name="pin" className="h-4 w-4" /> Lagos, Nigeria
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/10 px-5 pt-6 text-sm text-white/50 sm:px-8">
        <p>© {new Date().getFullYear()} BizQueen Cleaning Services</p>
        <p>
          Website by{' '}
          <a href="https://ferasstudio.vercel.app" className="text-white/80 underline underline-offset-4 hover:text-white">
            Fera's Studio
          </a>
        </p>
      </div>
    </footer>
  )
}

function FloatingWa() {
  return (
    <a href={wa('Hello BizQueen!')} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-[0_16px_30px_-10px_rgba(18,140,75,.7)] transition hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16" aria-label="Chat on WhatsApp">
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <DemoBanner />
      <Header />
      <main>
        <Hero />
        <Strip />
        <Work />
        <Services />
        <Checklist />
        <Quote />
        <Areas />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <FloatingWa />
      <Watermark />
    </>
  )
}
