import {useEffect, useState} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {ADDRESS, CAC, EMAIL, FAQ, LAGOS_AREAS, PHONE, PHONE_SHOW, REVIEWS, ROOMS, SERVICES, SPACES, WHEN, mail, wa} from './content'

const IMG = (n: string) => `${import.meta.env.BASE_URL}img/${n}.jpg`
const ASSET = (n: string) => `${import.meta.env.BASE_URL}img/${n}`

const NAV = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Our work', '#work'],
  ['Reviews', '#reviews'],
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
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="flex items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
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
        <nav className="border-t border-line bg-white px-5 pb-5 pt-2 lg:hidden" aria-label="Mobile">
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

function Slider() {
  const [pos, setPos] = useState(50)
  return (
    <figure className="relative w-full lg:mx-auto lg:max-w-[34rem]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink shadow-[0_30px_60px_-30px_rgba(11,27,63,.55)] sm:aspect-[5/4] lg:aspect-[4/5] lg:max-h-[calc(100svh-10rem)]">
        <img src={IMG('kit-hero-before')} alt="A BizQueen kitchen before cleaning: a ladder and dirt across the floor" className="absolute inset-0 h-full w-full object-cover object-[30%_60%]" />
        <img src={IMG('kit-after')} alt="The same kitchen after a BizQueen deep clean" className="absolute inset-0 h-full w-full object-cover object-[60%_55%]" style={{clipPath: `inset(0 0 0 ${pos}%)`}} />
        <span className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{left: `${pos}%`}} />
        <span className="pointer-events-none absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg" style={{left: `${pos}%`}}>
          <Icon name="back" className="absolute left-1.5 h-3.5 w-3.5" strokeWidth={2.4} /><Icon name="arrow" className="absolute right-1.5 h-3.5 w-3.5" strokeWidth={2.4} />
        </span>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-white">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-crown px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-ink">After</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Drag to compare before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <div className="absolute -bottom-5 left-4 hidden rounded-2xl bg-ink px-5 py-3 text-white shadow-[0_14px_30px_rgba(11,27,63,.3)] lg:-left-6 lg:block">
        <p className="font-display text-2xl text-crown">Free quote</p>
        <p className="text-xs text-white/75">WhatsApp, email or call</p>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted lg:hidden">A real BizQueen kitchen. Drag to see the difference.</figcaption>
    </figure>
  )
}

const PROMISES = [
  ['badge', 'CAC registered', CAC],
  ['spray', 'Free quotes', 'No fixed prices'],
  ['pin', 'Lagos and beyond', 'Based in Sangotedo, Ajah'],
] as const

function Hero() {
  return (
    <section id="home" className="bg-white">
      <div className="grid items-center gap-8 px-5 pb-14 pt-8 sm:px-8 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:px-12 lg:py-10 xl:px-20">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-royal sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-crown" /> Deep and industrial cleaning
          </p>
          <h1 className="mt-4 font-display text-[3.2rem] leading-[0.98] text-ink sm:text-7xl xl:text-[5.6rem]">
            We clean what<br />others <em className="text-royal">skip.</em>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">Homes, offices, factories and new buildings, in Lagos and outside Lagos. Send a photo, get a free quote.</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#quote" className="inline-flex items-center gap-2.5 rounded-full bg-royal py-1.5 pl-6 pr-1.5 font-bold text-white transition hover:bg-royal-deep">
              Get a free quote <span className="grid h-9 w-9 place-items-center rounded-full bg-crown text-ink"><Icon name="arrow" className="h-4 w-4 -rotate-45" strokeWidth={2.4} /></span>
            </a>
            <a href={wa('Hello BizQueen!')} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border-[1.5px] border-ink px-6 py-3 font-bold transition hover:bg-ink hover:text-white">
              WhatsApp us
            </a>
          </div>
          <ul className="mt-9 grid grid-cols-3 gap-2 rounded-2xl bg-ice p-3.5 lg:flex lg:gap-8 lg:bg-transparent lg:p-0">
            {PROMISES.map(([icon, title, sub]) => (
              <li key={title} className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
                <Icon name={icon} className="h-6 w-6 shrink-0 text-royal" />
                <span className="leading-tight"><b className="block text-[0.8rem] sm:text-sm">{title}</b><span className="text-[0.7rem] text-muted sm:text-xs">{sub}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <Slider />
      </div>
    </section>
  )
}

function Strip() {
  const words = ['Bathtubs', 'Toilets', 'Kitchens', 'Sofas', 'Rugs', 'Floors', 'Offices', 'Factories', 'New buildings']
  return (
    <div className="overflow-hidden bg-crown py-3.5 text-ink" aria-hidden="true">
      <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl italic">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w} <span className="h-1.5 w-1.5 rotate-45 bg-royal" />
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
    <section id="work" className="px-5 lg:px-12 xl:px-20 py-20 sm:px-8 sm:py-28">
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
      <div className="px-5 sm:px-8 lg:px-12 xl:px-20">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Our services</p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">Five ways we <em className="text-royal">clean.</em></h2>
          </div>
          <p className="max-w-sm text-muted">Every space is different, so every job gets its own quote. Tap a service to ask about it.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const dark = i === 0
            return (
              <a key={s.id} href="#quote" data-reveal style={{transitionDelay: `${i * 80}ms`}} className={`group flex gap-4 rounded-[24px] border p-6 transition hover:-translate-y-1 sm:flex-col ${dark ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-royal/40'}`}>
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${dark ? 'bg-crown text-ink' : 'bg-ice text-royal'}`}><Icon name={s.icon} className="h-7 w-7" /></span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl">{s.name}</span>
                  </span>
                  <span className={`mt-1.5 block text-[0.92rem] leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{s.line}</span>
                  <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${dark ? 'text-crown' : 'text-royal'}`}>Get a quote <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </span>
              </a>
            )
          })}
          <a href={wa("Hello BizQueen! I'm not sure which service I need.")} target="_blank" rel="noreferrer" data-reveal className="flex flex-col justify-center gap-3 rounded-[24px] bg-royal p-6 text-white transition hover:bg-royal-deep">
            <span className="font-display text-2xl">Not sure what you need?</span>
            <span className="text-[0.92rem] text-white/80">Send us a photo of the space on WhatsApp and we'll tell you.</span>
            <span className="inline-flex items-center gap-2 font-bold text-crown"><WhatsAppIcon className="h-5 w-5" /> Chat with us</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [play, setPlay] = useState(false)
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12 xl:px-20">
      <div data-reveal className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-royal">Finished spaces</p>
        <h2 className="mt-3 font-display text-4xl leading-[1.05] sm:text-6xl">Spaces we've <em className="text-royal">finished.</em></h2>
      </div>
      <div className="mt-10 grid gap-3 lg:h-[36rem] lg:grid-cols-[1.1fr_1fr_1fr] lg:grid-rows-2">
        <div data-reveal className="relative min-h-0 overflow-hidden rounded-[22px] bg-ink lg:row-span-2">
          {play ? (
            <video src={ASSET('site-cleanup.mp4')} poster={ASSET('site-cleanup.jpg')} controls autoPlay playsInline className="h-[26rem] w-full bg-black object-contain lg:h-full" />
          ) : (
            <button type="button" onClick={() => setPlay(true)} className="group relative grid h-[22rem] w-full place-items-center lg:h-full" aria-label="Play the site clean-up video">
              <img src={ASSET('site-cleanup.jpg')} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 bg-ink/45" />
              <span className="relative flex flex-col items-center gap-3 text-white">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-crown text-ink shadow-[0_0_0_10px_rgba(255,194,14,.3)] transition group-hover:scale-110"><Icon name="play" className="ml-1 h-6 w-6 fill-current" /></span>
                <b className="text-lg">Watch a site clean-up</b>
                <span className="text-sm text-white/80">After-construction job, 2 min</span>
              </span>
            </button>
          )}
        </div>
        <img data-reveal src={IMG('room-bright')} alt="A bright empty room with clean white floor tiles after a BizQueen clean" loading="lazy" className="h-72 min-h-0 w-full rounded-[22px] object-cover lg:row-span-2 lg:h-full" />
        <img data-reveal src={IMG('bath-glass')} alt="A clean bathroom with a glass shower and white tiles" loading="lazy" className="h-56 min-h-0 w-full rounded-[22px] object-cover object-[50%_70%] lg:h-full" />
        <img data-reveal src={IMG('bath-clean')} alt="A clean bathroom with a sink, toilet and bathtub" loading="lazy" className="h-56 min-h-0 w-full rounded-[22px] object-cover lg:h-full" />
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="bg-cream py-20 sm:py-24">
      <div className="px-5 sm:px-8 lg:px-12 xl:px-20">
        <p data-reveal className="text-sm font-bold uppercase tracking-[0.18em] text-royal">What clients say</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <figure key={r.name} data-reveal style={{transitionDelay: `${i * 100}ms`}} className="rounded-[24px] bg-white p-7 sm:p-9">
              <Icon name="quote" className="h-8 w-8 text-crown" strokeWidth={2.4} />
              <blockquote className="mt-3 font-display text-3xl leading-tight sm:text-4xl">“{r.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-sm">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-royal font-bold text-white">{r.name.replace('Mrs ', '')[0]}</span>
                <b>{r.name}</b><span className="text-muted">on WhatsApp</span>
              </figcaption>
            </figure>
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
      <div className="grid items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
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
          <p className="text-sm text-muted">Three quick steps. Send it by WhatsApp, email or a call.</p>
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
              {SERVICES.map((x) => x.name).map((s) => (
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
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted">Send my request by</p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <a href={wa(message)} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1.5 rounded-2xl bg-wa py-3.5 text-sm font-bold text-white transition hover:brightness-110"><WhatsAppIcon /> WhatsApp</a>
            <a href={mail(`Quote request from ${name.trim() || 'the website'}`, message)} className="flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-white py-3.5 text-sm font-bold text-ink transition hover:border-royal"><Icon name="mail" /> Email</a>
            <a href={`tel:${PHONE}`} className="flex flex-col items-center gap-1.5 rounded-2xl bg-crown py-3.5 text-sm font-bold text-ink transition hover:brightness-105"><Icon name="phone" /> Call</a>
          </div>
          <p className="mt-2.5 text-center text-xs text-muted">Calling? Have your answers above ready. {PHONE_SHOW}</p>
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
  const steps = ['Tell us about the space', 'We send your quote', 'We come and clean']
  return (
    <section id="quote" className="relative bg-royal py-20 text-white sm:py-28">
      <div className="grid items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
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
    <section id="areas" className="px-5 lg:px-12 xl:px-20 py-20 sm:px-8 sm:py-28">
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
      <div className="grid gap-10 px-5 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-white/65">Deep cleaning, industrial cleaning, furniture washing and rug cleaning for homes, offices, factories and new buildings, in Lagos and outside Lagos.</p>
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
          <a href={`mailto:${EMAIL}`} className="mt-4 flex items-center gap-2 break-all text-white/80 hover:text-white"><Icon name="mail" className="h-4 w-4 shrink-0" /> {EMAIL}</a>
          <a href={`tel:${PHONE}`} className="mt-2.5 flex items-center gap-2 text-white/80 hover:text-white"><Icon name="phone" className="h-4 w-4 shrink-0" /> {PHONE_SHOW}</a>
          <p className="mt-2.5 flex gap-2 text-white/70"><Icon name="pin" className="mt-1 h-4 w-4 shrink-0" /> {ADDRESS}</p>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 px-5 pt-6 text-sm text-white/50 sm:px-8">
        <p>© {new Date().getFullYear()} BQ Cleaning Services · CAC {CAC}</p>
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
      <Header />
      <main>
        <Hero />
        <Strip />
        <Services />
        <Work />
        <Gallery />
        <Reviews />
        <Checklist />
        <Quote />
        <Areas />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <FloatingWa />
    </>
  )
}
