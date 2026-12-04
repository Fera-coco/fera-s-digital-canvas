import {useEffect, useMemo, useRef, useState} from 'react'
import {Crown, Icon, WhatsAppIcon} from './icons'
import {FAQ, LAGOS_AREAS, ROOMS, SERVICES, SPACES, WHEN, wa} from './content'
import {DemoBanner, Watermark} from './Watermark'

const NAV = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['How it works', '#how'],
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

function Logo({light = false}: {light?: boolean}) {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label="BizQueen Cleaning Services, home">
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${light ? 'bg-white text-royal' : 'bg-royal text-white'} shadow-sm transition group-hover:rotate-[-6deg]`}>
        <Crown className="h-4 w-6" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
          Biz<span className={light ? 'text-sky' : 'text-royal'}>Queen</span>
        </span>
        <span className={`mt-0.5 block text-[0.6rem] font-bold tracking-[0.28em] ${light ? 'text-white/70' : 'text-muted'}`}>CLEANING SERVICES</span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, {passive: true})
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`sticky top-0 z-50 transition ${scrolled ? 'bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur' : 'bg-white'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 text-[0.95rem] font-semibold text-ink/80 transition hover:bg-ice hover:text-royal">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#quote" className="hidden rounded-full bg-royal px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_var(--color-royal)] transition hover:bg-royal-deep sm:inline-flex">
            Get a free quote
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full bg-ice text-ink lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-white px-5 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-3.5 font-display text-lg font-bold">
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

function Bubbles() {
  const list = useMemo(
    () => Array.from({length: 16}, (_, i) => ({left: (i * 61) % 100, size: 14 + ((i * 37) % 46), dur: 9 + ((i * 7) % 11), delay: -((i * 13) % 17)})),
    [],
  )
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {list.map((b, i) => (
        <span key={i} className="bubble" style={{left: `${b.left}%`, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s`}} />
      ))}
    </div>
  )
}

function Sparkle({className}: {className: string}) {
  return (
    <svg viewBox="0 0 24 24" className={`sparkle absolute ${className}`} aria-hidden="true">
      <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z" fill="currentColor" />
    </svg>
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
    <div id="quote" className="relative rounded-[28px] bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgba(7,26,77,.55)] sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-xl font-extrabold">Get your free quote</p>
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

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[radial-gradient(120%_90%_at_10%_0%,#2f6bff_0%,#1446f5_42%,#0a2a9e_100%)] text-white">
      <Bubbles />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="relative">
          <Sparkle className="-left-1 -top-6 h-6 w-6 text-crown" />
          <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/25 backdrop-blur">
            <Icon name="pin" className="h-4 w-4 text-aqua" /> Lagos and outside Lagos
          </p>
          <h1 className="mt-6 font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[4.6rem]">
            Clean spaces,
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">queen-level</span>
              <svg viewBox="0 0 300 20" className="absolute -bottom-1 left-0 z-0 h-4 w-full text-aqua" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 14C60 4 140 2 297 10" stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" />
              </svg>
            </span>{' '}
            finish.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            BizQueen handles <strong className="text-white">deep cleaning</strong> and <strong className="text-white">industrial cleaning</strong> for homes, offices, factories and new buildings. Tell us about your space and get your quote on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#services" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-royal transition hover:bg-sky">
              See our services <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={wa('Hello BizQueen! I would like to ask about your cleaning services.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10">
              <WhatsAppIcon className="h-5 w-5" /> Chat with us
            </a>
          </div>
          <ul className="mt-10 hidden max-w-lg grid-cols-3 gap-3 text-sm sm:grid">
            {[
              ['spray', 'Deep cleaning'],
              ['factory', 'Industrial cleaning'],
              ['chat', 'Quotes on WhatsApp'],
            ].map(([i, t]) => (
              <li key={t} className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur">
                <Icon name={i} className="mb-2 h-5 w-5 text-aqua" />
                <span className="font-semibold leading-snug">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <Sparkle className="-right-2 -top-5 z-10 h-8 w-8 text-crown" />
          <Sparkle className="-bottom-4 -left-3 z-10 h-5 w-5 text-white [animation-delay:1.2s]" />
          <QuoteBuilder />
        </div>
      </div>
      <svg viewBox="0 0 1440 60" className="relative block h-10 w-full text-white sm:h-14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40c240-40 480-40 720-10s480 30 720-10v40H0z" fill="currentColor" />
      </svg>
    </section>
  )
}

function Marquee() {
  const words = ['Deep cleaning', 'Industrial cleaning', 'Homes', 'Offices', 'Factories', 'Warehouses', 'New buildings', 'Lagos', 'Outside Lagos']
  return (
    <div className="overflow-hidden border-y border-line bg-ice py-4" aria-hidden="true">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-xl font-bold text-ink/80">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w} <Crown className="h-3 w-5 text-royal" />
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionHead({kicker, title, sub}: {kicker: string; title: React.ReactNode; sub?: string}) {
  return (
    <div data-reveal className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted">{sub}</p>}
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHead kicker="What we do" title="Two services. Done properly." sub="Whether it's your home or a whole factory floor, we come with the right team and the right tools." />
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {SERVICES.map((s, i) => (
          <article
            key={s.id}
            data-reveal
            style={{transitionDelay: `${i * 120}ms`}}
            className={`group relative overflow-hidden rounded-[32px] p-7 sm:p-10 ${i === 0 ? 'bg-ice' : 'bg-ink text-white'}`}
          >
            <div className={`absolute -right-10 -top-10 h-48 w-48 rounded-full ${i === 0 ? 'bg-sky' : 'bg-royal/40'} transition duration-700 group-hover:scale-125`} aria-hidden="true" />
            <div className="relative">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${i === 0 ? 'bg-royal text-white' : 'bg-white text-royal'}`}>
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{s.name}</h3>
              <p className={`mt-3 max-w-md text-[1.05rem] ${i === 0 ? 'text-muted' : 'text-white/75'}`}>{s.line}</p>
              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {s.included.map((t) => (
                  <li key={t} className="flex gap-3 text-[0.95rem] font-medium">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-royal text-white' : 'bg-aqua text-ink'}`}>
                      <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={wa(`Hello BizQueen! I'd like a quote for ${s.name.toLowerCase()}.`)}
                target="_blank"
                rel="noreferrer"
                className={`mt-9 inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold transition ${i === 0 ? 'bg-royal text-white hover:bg-royal-deep' : 'bg-white text-ink hover:bg-sky'}`}
              >
                Ask about {s.name.toLowerCase()} <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div data-reveal className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SPACES.slice(0, 5).map((s) => (
          <div key={s.id} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-4 font-semibold">
            <Icon name={s.icon} className="h-5 w-5 text-royal" /> {s.id === 'Factory or warehouse' ? 'Factories' : s.id === 'Shop or business' ? 'Shops' : s.id === 'New building' ? 'New buildings' : `${s.id}s`}
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-2xl border border-line px-4 py-4 font-semibold">
          <Icon name="factory" className="h-5 w-5 text-royal" /> Warehouses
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
    <section className="bg-ice py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="lg:sticky lg:top-28">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">The BizQueen checklist</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl">No corner left behind.</h2>
          <p className="mt-4 max-w-md text-lg text-muted">Pick a space and see exactly what a BizQueen deep clean covers. No guessing, no "we forgot that part".</p>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Spaces">
            {ROOMS.map((r, i) => (
              <button
                key={r.name}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${tab === i ? 'bg-royal text-white shadow-[0_10px_22px_-10px_var(--color-royal)]' : 'bg-white text-ink hover:bg-sky'}`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
        <div data-reveal className="relative rounded-[32px] bg-white p-6 shadow-[0_30px_60px_-36px_rgba(7,26,77,.45)] sm:p-9" role="tabpanel">
          <div className="flex items-center justify-between border-b border-line pb-5">
            <p className="font-display text-2xl font-extrabold">{room.name}</p>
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
          <Sparkle className="-right-3 -top-3 h-7 w-7 text-crown" />
        </div>
      </div>
    </section>
  )
}

/* ---------- Before / after: drag to compare (illustrated until her photos arrive) ---------- */
function Scene({dirty}: {dirty?: boolean}) {
  return (
    <svg viewBox="0 0 800 480" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id={dirty ? 'tileD' : 'tileC'} width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill={dirty ? '#d9d1bd' : '#f5f9ff'} />
          <path d="M0 0H80V80" fill="none" stroke={dirty ? '#7d6e52' : '#c9d8f6'} strokeWidth={dirty ? 5 : 3} />
        </pattern>
        <pattern id={dirty ? 'floorD' : 'floorC'} width="120" height="60" patternUnits="userSpaceOnUse">
          <rect width="120" height="60" fill={dirty ? '#9b8a6b' : '#d6e4ff'} />
          <path d="M0 0H120M0 0V60" stroke={dirty ? '#5f533d' : '#ffffff'} strokeWidth="3" />
        </pattern>
      </defs>
      <rect width="800" height="330" fill={`url(#${dirty ? 'tileD' : 'tileC'})`} />
      <rect x="520" y="40" width="200" height="150" rx="6" fill={dirty ? '#a9b2a8' : '#bfe5ff'} stroke={dirty ? '#5e5644' : '#ffffff'} strokeWidth="10" />
      <path d="M620 40v150M520 115h200" stroke={dirty ? '#5e5644' : '#ffffff'} strokeWidth="8" />
      <rect y="330" width="800" height="150" fill={`url(#${dirty ? 'floorD' : 'floorC'})`} />
      <rect x="60" y="200" width="380" height="130" rx="8" fill={dirty ? '#8a8270' : '#1446f5'} />
      <rect x="60" y="188" width="400" height="22" rx="6" fill={dirty ? '#b7ad94' : '#ffffff'} />
      <rect x="110" y="232" width="120" height="80" rx="6" fill="none" stroke={dirty ? '#6c6553' : '#5d86ff'} strokeWidth="5" />
      <rect x="260" y="232" width="120" height="80" rx="6" fill="none" stroke={dirty ? '#6c6553' : '#5d86ff'} strokeWidth="5" />
      <path d="M300 150v38M300 150h40" stroke={dirty ? '#6c6553' : '#c9d8f6'} strokeWidth="8" strokeLinecap="round" />
      {dirty ? (
        <g>
          <g fill="#4b3a1e" opacity=".35">
            <ellipse cx="170" cy="120" rx="70" ry="28" />
            <ellipse cx="400" cy="90" rx="40" ry="60" />
            <ellipse cx="120" cy="400" rx="110" ry="30" />
            <ellipse cx="460" cy="420" rx="90" ry="22" />
            <ellipse cx="660" cy="380" rx="70" ry="18" />
            <ellipse cx="230" cy="195" rx="60" ry="10" />
          </g>
          <g fill="#2d2312" opacity=".55">
            <circle cx="380" cy="380" r="16" />
            <circle cx="560" cy="440" r="10" />
            <circle cx="90" cy="70" r="8" />
            <circle cx="700" cy="250" r="12" />
          </g>
          <path d="M730 0c-10 30-40 50-70 52M760 0c0 40-20 70-60 90M700 0l40 60" stroke="#5d5341" strokeWidth="2" fill="none" opacity=".7" />
          <path d="M520 190c20 6 40 4 60-4s40-6 60 2 40 6 80-2" stroke="#4b3a1e" strokeWidth="10" opacity=".3" fill="none" />
          <rect width="800" height="480" fill="#6b5528" opacity=".18" />
        </g>
      ) : (
        <g fill="#ffffff">
          {[
            [180, 110, 18],
            [420, 80, 12],
            [640, 70, 22],
            [240, 380, 14],
            [560, 410, 18],
            [700, 300, 10],
          ].map(([x, y, s], i) => (
            <path key={i} className="sparkle" style={{transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.35}s`}} d={`M${x} ${y - s}c${s * 0.12} ${s * 0.6} ${s * 0.4} ${s * 0.88} ${s} ${s}c-${s * 0.6} ${s * 0.12}-${s * 0.88} ${s * 0.4}-${s} ${s}c-${s * 0.12}-${s * 0.6}-${s * 0.4}-${s * 0.88}-${s}-${s}c${s * 0.6}-${s * 0.12} ${s * 0.88}-${s * 0.4} ${s}-${s}z`} />
          ))}
        </g>
      )}
    </svg>
  )
}

function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef(false)
  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (r) setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHead kicker="Before and after" title="See the difference." sub="Drag the handle. This is what we do to stains, grease and dust." />
      <div
        data-reveal
        ref={box}
        className="relative mt-12 aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-[32px] bg-sky shadow-[0_40px_70px_-40px_rgba(7,26,77,.6)] sm:aspect-[16/8]"
        onPointerDown={(e) => {
          drag.current = true
          ;(e.target as Element).setPointerCapture?.(e.pointerId)
          move(e.clientX)
        }}
        onPointerMove={(e) => drag.current && move(e.clientX)}
        onPointerUp={() => (drag.current = false)}
        onPointerCancel={() => (drag.current = false)}
      >
        <div className="absolute inset-0">
          <Scene />
        </div>
        <div className="absolute inset-0" style={{clipPath: `inset(0 ${100 - pos}% 0 0)`}}>
          <Scene dirty />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-royal px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-white">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(7,26,77,.15)]" style={{left: `${pos}%`}}>
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-royal shadow-xl">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(+e.target.value)} className="absolute inset-x-0 bottom-0 h-10 w-full cursor-ew-resize opacity-0" aria-label="Compare before and after" />
      </div>
    </section>
  )
}

function How() {
  const steps = [
    {icon: 'chat', title: 'Tell us about the space', text: 'Use the quote form or send us a WhatsApp message: what needs cleaning, how big it is and where.'},
    {icon: 'calendar', title: 'Get your quote and a date', text: 'We reply on WhatsApp with your price and agree a day that works for you.'},
    {icon: 'sparkle', title: 'We clean it, queen-level', text: 'Our team arrives with the equipment and products and leaves your space spotless.'},
  ]
  return (
    <section id="how" className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-royal/40 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-aqua/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-aqua">How it works</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl">From message to spotless in three steps.</h2>
        </div>
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{transitionDelay: `${i * 120}ms`}} className="relative rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10 backdrop-blur">
              <span className="font-display text-7xl font-extrabold leading-none text-white/10">0{i + 1}</span>
              <span className="absolute right-7 top-7 grid h-12 w-12 place-items-center rounded-2xl bg-royal">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
        <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-ink transition hover:bg-sky">
            Start step one <Icon name="arrow" className="h-4 w-4" />
          </a>
          <span className="text-sm text-white/60">It takes about a minute.</span>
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
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">Where we work</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl">All over Lagos, and beyond it.</h2>
          <p className="mt-4 max-w-md text-lg text-muted">Type your area to check. If you're outside Lagos, we still come to you. Just tell us where.</p>
          <div className="relative mt-8 max-w-md">
            <Icon name="search" className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. Ikeja, Lekki, Ibadan"
              className="w-full rounded-full border border-line bg-white py-4 pl-12 pr-5 text-base font-medium outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10"
              aria-label="Check your area"
            />
          </div>
          <div className="mt-4 min-h-[64px] max-w-md" aria-live="polite">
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
        <div data-reveal className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#1446f5,#0a2a9e)] p-7 text-white sm:p-9">
          <svg viewBox="0 0 400 260" className="absolute -right-8 -top-6 h-64 w-96 text-white/10" aria-hidden="true">
            <path d="M10 180c40-30 80-10 120-40s60-70 110-60 80 50 150 30M0 220c60-20 120 10 190-20s110-60 210-40" stroke="currentColor" strokeWidth="18" fill="none" strokeLinecap="round" />
          </svg>
          <p className="relative text-xs font-extrabold uppercase tracking-[0.22em] text-sky">Some of the Lagos areas we cover</p>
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
        <SectionHead kicker="Questions" title="Good to know." />
        <div className="mt-12 space-y-3">
          {FAQ.map((f, i) => (
            <div key={f.q} data-reveal className="overflow-hidden rounded-3xl bg-white">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-bold" aria-expanded={open === i}>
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
      <div data-reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-[radial-gradient(100%_120%_at_0%_0%,#2f6bff,#1446f5_50%,#0a2a9e)] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <Bubbles />
        <Crown className="relative mx-auto h-8 w-12 text-crown" />
        <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">Ready for a space that feels brand new?</h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/80">Send us a message today. Tell us what needs cleaning, and we'll take it from there.</p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <a href="#quote" className="rounded-full bg-white px-7 py-4 font-bold text-royal transition hover:bg-sky">
            Get a free quote
          </a>
          <a href={wa('Hello BizQueen! I would like to book a cleaning.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-wa px-7 py-4 font-bold text-white transition hover:brightness-110">
            <WhatsAppIcon /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-white sm:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-white/65">Deep cleaning and industrial cleaning for homes, offices, factories and new buildings, in Lagos and outside Lagos.</p>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">Pages</p>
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
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-sky">Talk to us</p>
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

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-white/95 p-3 backdrop-blur sm:hidden">
      <a href="#quote" className="flex flex-1 items-center justify-center rounded-full bg-royal py-3.5 font-bold text-white">
        Get a free quote
      </a>
      <a href={wa('Hello BizQueen!')} target="_blank" rel="noreferrer" className="grid h-[52px] w-[52px] place-items-center rounded-full bg-wa text-white" aria-label="Chat on WhatsApp">
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  )
}

function FloatingWa() {
  return (
    <a
      href={wa('Hello BizQueen!')}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 hidden h-16 w-16 place-items-center rounded-full bg-wa text-white shadow-[0_16px_30px_-10px_rgba(18,140,75,.7)] transition hover:scale-105 sm:grid"
      aria-label="Chat on WhatsApp"
    >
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
        <Marquee />
        <Services />
        <Checklist />
        <BeforeAfter />
        <How />
        <Areas />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <MobileBar />
      <FloatingWa />
      <Watermark />
    </>
  )
}
