import {useEffect, useState} from 'react'
import {Icon, Mark} from './icons'
import {CATEGORIES, COMPANY_URL, CONTACT_EMAIL, COUNTRIES, FAQ, PILLARS, PROBLEMS, STEPS, WAITLIST_URL, WHY} from './content'
import {NG_DOTS, NG_H, NG_PATH, NG_PINS, NG_W} from './nigeria'
import {DemoBanner, Watermark} from './Watermark'
import {Legal} from './Legal'

const NAV = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Coverage', '#coverage'],
  ['How it works', '#how'],
  ['FAQ', '#faq'],
] as const

function useReveal(dep: unknown) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      {rootMargin: '0px 0px -10% 0px'},
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function useRoute() {
  const read = () => (window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : '')
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => {
      setRoute(read())
      const h = window.location.hash
      if (h.startsWith('#/')) window.scrollTo(0, 0)
      else if (h.length > 1) requestAnimationFrame(() => document.getElementById(h.slice(1))?.scrollIntoView())
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

function Logo({onDark = true}: {onDark?: boolean}) {
  return (
    <a href="#home" className={`flex items-center gap-2.5 ${onDark ? 'text-white' : 'text-navy'}`} aria-label="ALERT NG, home">
      <Mark className="h-8 w-8" />
      <span className="text-lg font-bold tracking-[0.08em]">
        ALERT <span className="text-siren">NG</span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, {passive: true})
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`sticky top-0 z-50 transition-colors ${solid || open ? 'bg-night/90 backdrop-blur-md' : 'bg-night'} border-b border-white/10`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="text-sm font-medium text-white/70 transition hover:text-white">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#waitlist" className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-mist sm:inline-flex">
            Join the waitlist
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-5 pb-5 lg:hidden" aria-label="Mobile">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/10 py-3.5 text-lg font-medium text-white">
              {l} <Icon name="arrow" className="h-4 w-4 text-volt" />
            </a>
          ))}
          <a href="#waitlist" onClick={() => setOpen(false)} className="mt-4 flex justify-center rounded-full bg-siren py-3.5 font-semibold text-white">
            Join the waitlist
          </a>
        </nav>
      )}
    </header>
  )
}

/* Nigeria drawn as a dot grid, with soft signal pulses on a few cities. Purely illustrative. */
function MapViz({className = ''}: {className?: string}) {
  const pulses = ['Lagos', 'Abuja', 'Kano', 'Port Harcourt', 'Enugu']
  return (
    <svg viewBox={`0 0 ${NG_W} ${NG_H}`} className={className} aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3b82ff" stopOpacity=".35" />
          <stop offset="100%" stopColor="#3b82ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={NG_W / 2} cy={NG_H / 2} rx={NG_W / 1.8} ry={NG_H / 1.8} fill="url(#glow)" />
      <path d={NG_PATH} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1.5" />
      {NG_DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.2" fill="rgba(160,190,255,.35)" />
      ))}
      {NG_PINS.filter((p) => pulses.includes(p.name)).map((p, i) => (
        <g key={p.name}>
          <circle className="ring" style={{animationDelay: `${i * 0.5}s`}} cx={p.x} cy={p.y} r="10" fill="none" stroke={i === 0 ? '#ff3b3b' : '#3b82ff'} strokeWidth="2" />
          <circle cx={p.x} cy={p.y} r="4.5" fill={i === 0 ? '#ff3b3b' : '#3b82ff'} />
        </g>
      ))}
    </svg>
  )
}

/* Concept phone: clearly labelled as an illustration, not a real app screen. */
function Phone() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px]">
      <div className="rounded-[44px] border border-white/15 bg-[#0d1530] p-2.5 shadow-[0_50px_100px_-30px_rgba(0,0,0,.8)]">
        <div className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(180deg,#14234d,#0a1230)] px-4 pb-8 pt-12">
          <div className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <p className="text-center font-mono text-[11px] text-white/50">9:41</p>
          <p className="mt-1 text-center text-4xl font-semibold tracking-tight text-white">Saturday</p>
          <div className="notif mt-6 rounded-2xl bg-white/95 p-3.5 text-navy shadow-xl" style={{animationDelay: '.6s'}}>
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-night">
                <Mark className="h-4 w-4 text-white" />
              </span>
              <span className="text-[11px] font-semibold tracking-wide">ALERT NG</span>
              <span className="ml-auto text-[10px] text-slate">now</span>
            </div>
            <p className="mt-2 text-[13px] font-semibold leading-snug">
              <span className="mr-1 inline-block h-2 w-2 rounded-full bg-siren align-middle" /> Security alert in your area
            </p>
            <p className="mt-0.5 text-[12px] leading-snug text-slate">Avoid the reported location and follow updates from trusted sources.</p>
          </div>
          <div className="notif mt-2.5 rounded-2xl bg-white/80 p-3 text-navy" style={{animationDelay: '1.3s'}}>
            <p className="text-[12px] font-semibold">Update</p>
            <p className="text-[11.5px] text-slate">Situation being monitored near you.</p>
          </div>
        </div>
      </div>
      <p className="relative z-10 mx-auto mt-4 w-fit rounded-full bg-night/80 px-3 py-1 text-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">Concept illustration</p>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="grid-bg relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-volt/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
            <span className="blink h-1.5 w-1.5 rounded-full bg-siren" /> Under development · Early access
          </p>
          <h1 className="mt-6 text-[2.9rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]">
            Stay Aware.
            <br />
            Stay Alert.
            <br />
            <span className="text-siren">Stay Safe.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Emergencies don’t always come with warnings. ALERT NG is being developed to help communities stay informed about security threats and emergencies around them through timely, location-relevant alerts.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#waitlist" className="inline-flex items-center gap-2 rounded-full bg-siren px-7 py-4 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(255,59,59,.8)] transition hover:brightness-110">
              Join the Waitlist <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10">
              Discover ALERT NG <Icon name="down" className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="relative">
          <MapViz className="absolute inset-0 m-auto h-full w-full opacity-90" />
          <div className="relative py-6">
            <Phone />
          </div>
        </div>
      </div>
    </section>
  )
}

function Kicker({children, light = false}: {children: React.ReactNode; light?: boolean}) {
  return <p className={`font-mono text-[11px] uppercase tracking-[0.22em] ${light ? 'text-volt' : 'text-volt'}`}>{children}</p>
}

function Problem() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div data-reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <Kicker>The problem</Kicker>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">When every second matters, information matters.</h2>
        </div>
        <p className="max-w-lg text-lg text-slate lg:justify-self-end">
          Many people learn about security incidents through forwarded messages, social media or word of mouth, often when it is already too late to act.
        </p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEMS.map((p, i) => (
          <article key={p.title} data-reveal style={{transitionDelay: `${i * 90}ms`}} className="flex flex-col rounded-3xl border border-line bg-mist p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-navy shadow-sm">
              <Icon name={p.icon} />
            </span>
            <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-[0.95rem] text-slate">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section id="about" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-3xl">
          <Kicker>Introducing ALERT NG</Kicker>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">A smarter approach to emergency awareness.</h2>
          <p className="mt-5 text-lg text-white/65">An intelligent emergency alert and public safety platform designed to keep communities informed and connected during critical situations.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <article key={p.title} data-reveal style={{transitionDelay: `${i * 110}ms`}} className="flex flex-col bg-navy p-7 sm:p-9">
              <span className="font-mono text-xs text-white/40">0{i + 1}</span>
              <span className="mt-6 grid h-12 w-12 place-items-center rounded-2xl bg-volt/15 text-volt ring-1 ring-volt/30">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-white/60">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Coverage() {
  const [active, setActive] = useState(0)
  return (
    <section id="coverage" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div data-reveal className="max-w-2xl">
        <Kicker>What ALERT NG covers</Kicker>
        <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Awareness across different threats.</h2>
        <p className="mt-4 text-lg text-slate">Built for preparedness, not fear. Tap a category to learn more.</p>
      </div>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c, i) => {
          const on = active === i
          return (
            <button
              key={c.title}
              type="button"
              data-reveal
              style={{transitionDelay: `${i * 70}ms`}}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={on}
              className={`group flex flex-col rounded-3xl border p-6 text-left transition-all duration-300 ${on ? 'border-navy bg-navy text-white shadow-[0_24px_50px_-28px_rgba(11,23,54,.8)]' : 'border-line bg-white hover:border-navy/30'}`}
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl transition ${on ? 'bg-siren text-white' : 'bg-mist text-navy'}`}>
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <span className={`font-mono text-[11px] ${on ? 'text-white/40' : 'text-slate/60'}`}>0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{c.title}</h3>
              <p className={`mt-2 text-[0.95rem] transition-colors ${on ? 'text-white/70' : 'text-slate'}`}>{c.text}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function How() {
  return (
    <section id="how" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <Kicker>How it works</Kicker>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Awareness starts with information.</h2>
        </div>
        <div data-reveal className="relative mt-14">
          <div className="track absolute left-14 right-[calc(33%-3.5rem)] top-7 hidden h-px bg-navy/10 md:block" aria-hidden="true">
            <div className="fill h-px bg-[linear-gradient(90deg,#0b1736,#ff3b3b,#0b1736)]" />
          </div>
          <ol className="relative grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative">
                <span className={`relative z-10 grid h-14 w-14 place-items-center rounded-2xl font-mono text-sm font-semibold text-white ${i === 1 ? 'bg-siren' : 'bg-navy'}`}>0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-xs text-slate">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p data-reveal className="mt-12 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-slate">
          <Icon name="eye" className="h-4 w-4 text-volt" /> A conceptual overview of the product vision.
        </p>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="grid-bg relative overflow-hidden bg-night py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div data-reveal>
          <Kicker>Why ALERT NG</Kicker>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Because being informed matters.</h2>
          <ul className="mt-10 space-y-3">
            {WHY.map((w) => (
              <li key={w} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt text-white">
                  <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                </span>
                <span className="text-white/85">{w}</span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative">
          <MapViz className="mx-auto w-full max-w-[560px]" />
          <p className="mt-3 text-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/35">Illustration</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Waitlist ---------- */
function Waitlist() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [form, setForm] = useState({name: '', email: '', country: 'Nigeria', city: '', consent: false, website: ''})
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({...f, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value}))
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
  const ready = form.name.trim().length > 1 && emailOk && form.country && form.consent

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ready || state === 'sending') return
    if (form.website) return setState('done') // bots fill the hidden field
    setState('sending')
    try {
      if (WAITLIST_URL) {
        const body = new URLSearchParams({name: form.name.trim(), email: form.email.trim().toLowerCase(), country: form.country, city: form.city.trim(), consent: 'yes', source: window.location.href})
        await fetch(WAITLIST_URL, {method: 'POST', mode: 'no-cors', body})
      } else {
        await new Promise((r) => setTimeout(r, 900))
      }
      setState('done')
    } catch {
      setState('error')
    }
  }

  const input = 'w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-navy outline-none transition placeholder:text-slate/50 focus:border-volt focus:ring-4 focus:ring-volt/15'
  const label = 'mb-1.5 block text-sm font-medium text-navy'

  return (
    <section id="waitlist" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 overflow-hidden rounded-[32px] border border-line bg-mist p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14">
        <div data-reveal className="flex flex-col justify-between gap-8">
          <div>
            <Kicker>Early access</Kicker>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Be among the first to know.</h2>
            <p className="mt-5 text-lg text-slate">ALERT NG is currently under development. Join our early-access waitlist to receive product updates and be among the first to know when the platform becomes available.</p>
          </div>
          <ul className="space-y-3 text-[0.95rem] text-navy">
            <li className="flex items-center gap-3"><Icon name="mail" className="h-5 w-5 text-volt" /> Product updates as we get closer to launch</li>
            <li className="flex items-center gap-3"><Icon name="lock" className="h-5 w-5 text-volt" /> We only ask for what we need. No spam.</li>
          </ul>
        </div>

        <div data-reveal className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(11,23,54,.5)] sm:p-8">
          {state === 'done' ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center" role="status">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-volt text-white">
                <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
              </span>
              <p className="mt-6 text-2xl font-semibold">You’re on the list!</p>
              <p className="mt-2 max-w-sm text-slate">Thank you for your interest in ALERT NG. We’ll keep you updated as we get closer to launch.</p>
              {!WAITLIST_URL && <p className="mt-6 rounded-full bg-mist px-3 py-1.5 font-mono text-[11px] text-slate">Demo mode: sign-ups are saved once the waitlist is connected</p>}
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-4">
              <div>
                <label className={label} htmlFor="w-name">Full name</label>
                <input id="w-name" className={input} value={form.name} onChange={set('name')} autoComplete="name" required />
              </div>
              <div>
                <label className={label} htmlFor="w-email">Email address</label>
                <input id="w-email" type="email" inputMode="email" className={input} value={form.email} onChange={set('email')} autoComplete="email" required aria-invalid={form.email !== '' && !emailOk} />
                {form.email !== '' && !emailOk && <p className="mt-1.5 text-sm text-siren">Please enter a valid email address.</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="w-country">Country</label>
                  <select id="w-country" className={input} value={form.country} onChange={set('country')} autoComplete="country-name">
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label} htmlFor="w-city">City or state <span className="text-slate">(optional)</span></label>
                  <input id="w-city" className={input} value={form.city} onChange={set('city')} autoComplete="address-level2" />
                </div>
              </div>
              <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
              <label className="mt-1 flex cursor-pointer items-start gap-3 text-sm text-slate">
                <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-5 w-5 shrink-0 accent-[#3b82ff]" required />
                <span>
                  I agree to receive product updates about ALERT NG and accept the{' '}
                  <a href="#/privacy" className="font-medium text-navy underline underline-offset-2">Privacy Policy</a>. I can unsubscribe at any time.
                </span>
              </label>
              <button type="submit" disabled={!ready || state === 'sending'} className="mt-2 flex h-14 items-center justify-center gap-2 rounded-full bg-siren font-semibold text-white transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                {state === 'sending' ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Joining…
                  </>
                ) : (
                  <>
                    Join the Waitlist <Icon name="arrow" className="h-4 w-4" />
                  </>
                )}
              </button>
              {state === 'error' && <p className="text-center text-sm text-siren" role="alert">Something went wrong. Please try again.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <Kicker>FAQ</Kicker>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Questions, answered.</h2>
        </div>
        <div className="space-y-3">
          {FAQ.map((f, i) => (
            <div key={f.q} data-reveal className="overflow-hidden rounded-2xl border border-line bg-white">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold" aria-expanded={open === i}>
                {f.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${open === i ? 'rotate-45 bg-navy text-white' : 'bg-mist text-navy'}`}>
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-slate">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="grid-bg relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-siren/15 blur-[110px]" />
      <div data-reveal className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <Mark className="mx-auto h-14 w-14 text-white" />
        <h2 className="mt-8 text-4xl font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl">Safety begins with awareness.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/65">Be part of a future where communities are better informed and emergency information reaches the people who need it.</p>
        <a href="#waitlist" className="mt-10 inline-flex items-center gap-2 rounded-full bg-siren px-8 py-4 font-semibold text-white transition hover:brightness-110">
          Join the ALERT NG Waitlist <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-white/55">ALERT NG is an emergency alerts and public safety platform under development by DAMSTECHNOLOGIES.</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Explore</p>
          <ul className="mt-4 space-y-2.5 text-white/75">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            <li><a href="#waitlist" className="hover:text-white">Join the waitlist</a></li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Legal &amp; contact</p>
          <ul className="mt-4 space-y-2.5 text-white/75">
            <li><a href="#/privacy" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#/terms" className="hover:text-white">Terms of Use</a></li>
            <li>{CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a> : <span className="text-white/45">Contact details coming soon</span>}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/10 px-5 py-6 text-sm text-white/45 sm:px-8">
        <p>© {new Date().getFullYear()} ALERT NG. A {COMPANY_URL ? <a href={COMPANY_URL} className="text-white/70 underline underline-offset-2 hover:text-white">DAMSTECHNOLOGIES</a> : 'DAMSTECHNOLOGIES'} product.</p>
        <p>
          Website by{' '}
          <a href="https://ferasstudio.vercel.app" className="text-white/70 underline underline-offset-4 hover:text-white">
            Fera's Studio
          </a>
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const route = useRoute()
  useReveal(route)
  return (
    <>
      <DemoBanner />
      <Header />
      {route === 'privacy' || route === 'terms' ? (
        <Legal kind={route} />
      ) : (
        <main>
          <Hero />
          <Problem />
          <Intro />
          <Coverage />
          <How />
          <Why />
          <Waitlist />
          <Faq />
          <FinalCta />
        </main>
      )}
      <Footer />
      <Watermark />
    </>
  )
}
