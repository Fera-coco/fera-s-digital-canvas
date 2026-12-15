import {useEffect, useRef, useState} from 'react'
import {Icon, Mark} from './icons'
import {CATEGORIES, COMPANY_URL, CONTACT_EMAIL, FAQ, HERO_PHOTO, PILLARS, PROBLEMS, STEPS, WAITLIST_URL, WHY} from './content'
import {addDetails, clearError, joinWithEmail, NG_STATES, useWaitlist} from './waitlist'
import {DemoBanner, Watermark} from './Watermark'
import {LiveMap} from './LiveMap'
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

/* Highlight the menu item for the section on screen. A tapped item lights up straight away
   and stays lit while the page glides there. */
let tapped: {id: string; until: number} | null = null
function useActiveNav() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const ids = NAV.map(([, h]) => h.slice(1))
    const on = () => {
      if (tapped && Date.now() < tapped.until) return setActive(tapped.id)
      tapped = null
      const line = window.innerHeight * 0.35
      let cur = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      if (document.getElementById('waitlist') && document.getElementById('waitlist')!.getBoundingClientRect().top <= line) {
        const faq = document.getElementById('faq')
        if (!faq || faq.getBoundingClientRect().top > line) cur = ''
      }
      setActive(cur)
    }
    on()
    window.addEventListener('scroll', on, {passive: true})
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  const tap = (id: string) => {
    tapped = {id, until: Date.now() + 1200}
    setActive(id)
  }
  return {active, tap}
}

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const {active, tap} = useActiveNav()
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
          {NAV.map(([l, h]) => {
            const on = active === h.slice(1)
            return (
              <a key={h} href={h} onClick={() => tap(h.slice(1))} aria-current={on ? 'true' : undefined} className={`relative py-1 text-sm font-medium transition ${on ? 'text-white' : 'text-white/60 hover:text-white'}`}>
                {l}
                <span className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-siren transition-all duration-300 ${on ? 'w-full' : 'w-0'}`} />
              </a>
            )
          })}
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
            <a key={h} href={h} onClick={() => (tap(h.slice(1)), setOpen(false))} aria-current={active === h.slice(1) ? 'true' : undefined} className={`flex items-center justify-between border-b border-white/10 py-3.5 text-lg font-medium ${active === h.slice(1) ? 'text-white' : 'text-white/60'}`}>
              <span className="flex items-center gap-3">{active === h.slice(1) && <span className="h-2 w-2 rounded-full bg-siren" />}{l}</span> <Icon name="arrow" className="h-4 w-4 text-volt" />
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

/* Concept phone: clearly labelled as an illustration, not a real app screen. */
function Phone({city}: {city: string}) {
  return (
    <div className="relative mx-auto w-[200px] sm:w-[260px]">
      <div className="rounded-[42px] border border-white/15 bg-[#0d1530]/90 p-2.5 shadow-[0_50px_100px_-30px_rgba(0,0,0,.9)] backdrop-blur">
        <div className="relative overflow-hidden rounded-[34px] bg-[linear-gradient(180deg,#14234d,#0a1230)] px-3.5 pb-7 pt-11">
          <div className="absolute left-1/2 top-2.5 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />
          <p className="text-center font-mono text-[10px] text-white/50">9:41</p>
          <p className="mt-0.5 text-center text-[2rem] font-semibold tracking-tight text-white">Saturday</p>
          <div key={city} className="notif mt-5 rounded-2xl bg-white/95 p-3 text-navy shadow-xl">
            <div className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-night">
                <Mark className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="text-[10.5px] font-semibold tracking-wide">ALERT NG</span>
              <span className="ml-auto text-[9.5px] text-slate">now</span>
            </div>
            <p className="mt-1.5 text-[12.5px] font-semibold leading-snug">
              <span className="mr-1 inline-block h-2 w-2 rounded-full bg-siren align-middle" /> Security alert · {city} area
            </p>
            <p className="mt-0.5 text-[11.5px] leading-snug text-slate">Avoid the reported location and follow updates from trusted sources.</p>
          </div>
          <div className="mt-2 rounded-2xl bg-white/15 p-2.5 text-white/80">
            <p className="text-[11px] font-semibold">Stay aware</p>
            <p className="text-[10.5px] text-white/60">Alerts are relevant to where you are.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Ticker() {
  const items = ['Status: in development', 'Early access open', 'Robbery', 'Kidnapping', 'Violence', 'Terrorism', 'Criminal activities', 'Other emergencies', 'Location-relevant alerts', 'A DAMSTECHNOLOGIES product']
  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-black/30 py-3" aria-hidden="true">
      <div className="ticker flex w-max gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <span className={`h-1.5 w-1.5 rounded-full ${i % 3 === 0 ? 'bg-siren' : 'bg-volt'}`} />
          </span>
        ))}
      </div>
    </div>
  )
}

/* One-field signup, used in the hero and the waitlist section. */
function EmailJoin({dark = false, after}: {dark?: boolean; after?: () => void}) {
  const w = useWaitlist()
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('')
  if (w.step !== 'email')
    return (
      <a href="#waitlist" className={`inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold ${dark ? 'bg-white/10 text-white' : 'bg-mist text-navy'}`}>
        <Icon name="check" className="h-4 w-4 text-volt" strokeWidth={2.4} /> {w.step === 'done' ? 'You’re on the list' : 'Email saved. Finish your details'}
      </a>
    )
  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault()
        await joinWithEmail(email, trap)
        after?.()
      }}
      className="w-full max-w-md"
    >
      <div className={`flex items-center gap-2 rounded-full p-1.5 pl-5 ring-1 transition focus-within:ring-2 ${dark ? 'bg-white/[0.06] ring-white/15 focus-within:ring-volt' : 'bg-white ring-line focus-within:ring-volt'}`}>
        <Icon name="mail" className={`h-5 w-5 shrink-0 ${dark ? 'text-white/40' : 'text-slate/60'}`} />
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            clearError()
          }}
          placeholder="you@example.com"
          aria-label="Email address"
          className={`min-w-0 flex-1 bg-transparent py-2.5 text-[0.95rem] outline-none ${dark ? 'text-white placeholder:text-white/35' : 'text-navy placeholder:text-slate/50'}`}
        />
        <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden="true" />
        <button type="submit" disabled={w.sending} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-siren px-4 font-semibold text-white transition hover:brightness-110 disabled:opacity-60 sm:px-5" aria-label="Join the waitlist">
          {w.sending ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <><span className="hidden sm:inline">Join the Waitlist</span><Icon name="arrow" className="h-4 w-4" /></>}
        </button>
      </div>
      {w.error ? (
        <p className="mt-2 pl-5 text-sm text-siren" role="alert">{w.error}</p>
      ) : (
        <p className={`mt-2.5 pl-5 text-xs ${dark ? 'text-white/40' : 'text-slate'}`}>
          By joining, you agree to receive product updates and accept our <a href="#/privacy" className="underline underline-offset-2">Privacy Policy</a>.
        </p>
      )}
    </form>
  )
}

function Hero() {
  const [city, setCity] = useState('Lagos')
  return (
    <section id="home" className="grid-bg relative overflow-hidden bg-night text-white">
      {HERO_PHOTO && (
        <>
          <img src={`${import.meta.env.BASE_URL}img/${HERO_PHOTO}`} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#060b1a_30%,rgba(6,11,26,.6)_70%,rgba(6,11,26,.85))]" />
        </>
      )}
      <div className="pointer-events-none absolute -right-40 top-0 h-[640px] w-[640px] rounded-full bg-volt/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1fr_1.15fr]">
        <div className="relative z-10 flex flex-col justify-center px-5 pb-6 pt-14 sm:px-8 lg:pb-20 lg:pt-16">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
            <span className="blink h-1.5 w-1.5 rounded-full bg-siren" /> Under development · Early access
          </p>
          <h1 className="mt-7 text-[3.3rem] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl xl:text-[6.2rem]">
            Stay Aware.
            <br />
            Stay Alert.
            <br />
            <span className="bg-[linear-gradient(90deg,#ff3b3b,#ff7a59)] bg-clip-text text-transparent">Stay Safe.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/65">
            Emergencies don’t always come with warnings. ALERT NG is being developed to help communities stay informed about security threats and emergencies around them through timely, location-relevant alerts.
          </p>
          <div className="mt-9">
            <EmailJoin dark after={() => document.getElementById('waitlist')?.scrollIntoView()} />
          </div>
          <a href="#about" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">
            Discover ALERT NG <Icon name="down" className="h-4 w-4" />
          </a>
        </div>
        <div className="relative h-[560px] sm:h-[620px] lg:h-auto">
          <LiveMap className="absolute inset-x-0 top-0 h-[70%] w-full cursor-crosshair sm:h-[75%] lg:inset-0 lg:h-full" onPulse={setCity} />
          <div className="pointer-events-none absolute bottom-10 right-3 sm:right-10 lg:bottom-14">
            <Phone city={city} />
          </div>
          <p className="pointer-events-none absolute bottom-3 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:left-8 lg:bottom-6">
            Concept illustration · <span className="hidden sm:inline">move or tap on the map</span><span className="sm:hidden">tap the map</span>
          </p>
        </div>
      </div>
      <Ticker />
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
    <section id="about" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-3xl">
          <Kicker>Introducing ALERT NG</Kicker>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">A smarter approach to emergency awareness.</h2>
          <p className="mt-5 text-lg text-slate">An intelligent emergency alert and public safety platform designed to keep communities informed and connected during critical situations. It follows the same idea as public emergency alert systems in other countries, such as AMBER Alert in the United States.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <article key={p.title} data-reveal style={{transitionDelay: `${i * 110}ms`}} className="flex flex-col bg-white p-7 sm:p-9">
              <span className="font-mono text-xs text-slate/60">0{i + 1}</span>
              <span className="mt-6 grid h-12 w-12 place-items-center rounded-2xl bg-volt/10 text-volt ring-1 ring-volt/20">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-slate">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Coverage() {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <section id="coverage" className="relative overflow-hidden bg-night py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Kicker>What ALERT NG covers</Kicker>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">Awareness across different threats.</h2>
          </div>
          <p className="max-w-md text-lg text-white/60 lg:justify-self-end">Built for preparedness, not fear. One calm, consistent way to know what is happening around you.</p>
        </div>
        <div onMouseMove={onMove} className="spot mt-12 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <article key={c.title} data-reveal style={{transitionDelay: `${i * 70}ms`}} className="group relative bg-night/95 p-7 transition-colors sm:p-9">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-white ring-1 ring-white/10 transition duration-300 group-hover:bg-siren group-hover:ring-siren">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <span className="font-mono text-[11px] text-white/30">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-white/55">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Scroll story: the section pins while one picture builds through the three stages. */
const COMMUNITY: [number, number][] = [[70, 120], [96, 210], [60, 250], [190, 230], [214, 130], [230, 190], [120, 90], [168, 92], [40, 180], [250, 250], [150, 262], [205, 60]]

function Scene({step}: {step: number}) {
  const ix = 150, iy = 172, ax = 342, ay = 70
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="sceneGlow"><stop offset="0%" stopColor="#ff3b3b" stopOpacity=".45" /><stop offset="100%" stopColor="#ff3b3b" stopOpacity="0" /></radialGradient>
      </defs>
      {Array.from({length: 13}, (_, i) => <line key={'v' + i} x1={i * 32} y1="0" x2={i * 32} y2="300" stroke="rgba(255,255,255,.05)" />)}
      {Array.from({length: 10}, (_, i) => <line key={'h' + i} x1="0" y1={i * 32} x2="400" y2={i * 32} stroke="rgba(255,255,255,.05)" />)}
      <circle cx={ix} cy={iy} r="70" fill="url(#sceneGlow)" />
      {step >= 1 && [0, 1, 2].map((k) => <circle key={k} className="ring" style={{animationDelay: `${k * 0.8}s`}} cx={ix} cy={iy} r="40" fill="none" stroke="#ff3b3b" strokeWidth="1.2" />)}
      {COMMUNITY.map(([x, y], i) => {
        const lit = step >= 1 && Math.hypot(x - ix, y - iy) < 125
        return (
          <g key={i} style={{transition: `all .6s ease ${lit ? i * 60 : 0}ms`}}>
            <circle cx={x} cy={y} r={lit ? 6 : 4} fill={lit ? '#3b82ff' : 'rgba(160,185,240,.35)'} style={{transition: 'all .6s ease'}} />
            {lit && i % 4 === 0 && <rect x={x + 8} y={y - 16} width="34" height="14" rx="4" fill="#fff" className="notif" />}
          </g>
        )
      })}
      <path d={`M${ix} ${iy} C ${ix + 90} ${iy - 10}, ${ax - 60} ${ay + 60}, ${ax} ${ay}`} fill="none" stroke="#3b82ff" strokeWidth="2" strokeDasharray="5 6" style={{opacity: step >= 2 ? 1 : 0, transition: 'opacity .6s'}} />
      <g style={{opacity: step >= 2 ? 1 : 0.25, transition: 'opacity .6s'}}>
        <circle cx={ax} cy={ay} r="24" fill={step >= 2 ? '#0b1736' : 'transparent'} stroke={step >= 2 ? '#3b82ff' : 'rgba(255,255,255,.25)'} strokeWidth="1.5" />
        <path transform={`translate(${ax - 12} ${ay - 12})`} d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        <text x={ax} y={ay + 40} textAnchor="middle" fontFamily="Geist Mono Variable, monospace" fontSize="9" fill="rgba(255,255,255,.55)" letterSpacing="1.5">AUTHORITIES</text>
      </g>
      <circle cx={ix} cy={iy} r="9" fill="#ff3b3b" />
      <circle cx={ix} cy={iy} r="9" fill="none" stroke="#ff3b3b" className="ring" />
      <text x={ix} y={iy + 30} textAnchor="middle" fontFamily="Geist Mono Variable, monospace" fontSize="9" fill="rgba(255,255,255,.55)" letterSpacing="1.5">INCIDENT</text>
    </svg>
  )
}

function How() {
  const ref = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      setP(Math.min(1, Math.max(0, -r.top / Math.max(total, 1))))
    }
    on()
    window.addEventListener('scroll', on, {passive: true})
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  const step = p < 0.34 ? 0 : p < 0.67 ? 1 : 2
  return (
    <section id="how" ref={ref} className="relative h-[300vh] bg-navy text-white">
      <div className="sticky top-[4.3rem] flex h-[calc(100svh-4.3rem)] flex-col overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl flex-1 content-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <Kicker>How it works</Kicker>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.03] tracking-[-0.035em] sm:text-5xl">Awareness starts with information.</h2>
            <ol className="mt-6 space-y-2 sm:mt-10 sm:space-y-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`rounded-2xl border p-4 transition-all duration-500 sm:p-5 ${step === i ? 'border-white/20 bg-white/[0.07]' : 'border-transparent opacity-40'}`}>
                  <div className="flex items-center gap-4">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-mono text-xs font-semibold transition ${step === i ? (i === 0 ? 'bg-siren' : 'bg-volt') : 'bg-white/10'}`}>0{i + 1}</span>
                    <h3 className="text-lg font-semibold sm:text-xl">{s.title}</h3>
                  </div>
                  <div className={`grid transition-all duration-500 ${step === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <p className="overflow-hidden pl-[3.25rem] text-white/60">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 bg-night/60 max-lg:max-h-[38svh]">
            <Scene step={step} />
            <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">Conceptual overview of the product vision</span>
          </div>
        </div>
        <div className="mx-auto mb-6 h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-[linear-gradient(90deg,#ff3b3b,#3b82ff)]" style={{width: `${p * 100}%`}} />
        </div>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <div data-reveal className="flex flex-col justify-between gap-8">
          <div>
            <Kicker>Why ALERT NG</Kicker>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">Because being informed matters.</h2>
            <p className="mt-5 max-w-md text-lg text-slate">Knowing what is happening around you gives you time to choose a safer route, check on family or stay where you are.</p>
          </div>
          <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-[24px] bg-night">
            <LiveMap className="absolute inset-0 h-full w-full" interactive={false} />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 ring-1 ring-white/15">
              <span className="blink h-1.5 w-1.5 rounded-full bg-siren" /> Nigeria · concept illustration
            </span>
            <a href="#waitlist" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-mist">
              Get early access <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {WHY.map((w, i) => (
            <li key={w} data-reveal style={{transitionDelay: `${i * 80}ms`}} className="group flex items-center gap-6 py-6">
              <span className="font-mono text-sm text-slate/60">0{i + 1}</span>
              <span className="flex-1 text-xl font-medium tracking-tight sm:text-2xl">{w}</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-navy transition group-hover:border-volt group-hover:bg-volt group-hover:text-white">
                <Icon name="check" className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Waitlist ---------- */
function Waitlist() {
  const w = useWaitlist()
  const [name, setName] = useState('')
  const [region, setRegion] = useState('')
  const input = 'w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.95rem] text-navy outline-none transition placeholder:text-slate/50 focus:border-volt focus:ring-4 focus:ring-volt/15'
  const label = 'mb-1.5 block text-sm font-medium text-navy'
  const stepNo = w.step === 'email' ? 1 : w.step === 'details' ? 2 : 3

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

        <div data-reveal className="flex flex-col rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(11,23,54,.5)] sm:p-8">
          <div className="mb-7 flex items-center gap-2" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${n <= stepNo ? (n === 3 ? 'bg-volt' : 'bg-siren') : 'bg-line'}`} />
            ))}
          </div>
          {w.step === 'email' && (
            <div className="notif flex flex-1 flex-col justify-center">
              <p className="text-2xl font-semibold tracking-tight">Start with your email</p>
              <p className="mt-1.5 mb-6 text-slate">It takes less than a minute.</p>
              <EmailJoin />
            </div>
          )}
          {w.step === 'details' && (
            <form
              className="notif flex flex-1 flex-col"
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                addDetails(name, region)
              }}
            >
              <p className="text-2xl font-semibold tracking-tight">Almost there</p>
              <p className="mt-1.5 text-slate">
                <span className="font-medium text-navy">{w.email}</span> is saved. Tell us a little more so updates are relevant to you.
              </p>
              <div className="mt-6 grid gap-4">
                <div>
                  <label className={label} htmlFor="w-name">Full name</label>
                  <input id="w-name" className={input} value={name} onChange={(e) => (setName(e.target.value), clearError())} autoComplete="name" autoFocus />
                </div>
                <div>
                  <label className={label} htmlFor="w-state">State <span className="text-slate">(optional)</span></label>
                  <select id="w-state" className={input} value={region} onChange={(e) => setRegion(e.target.value)}>
                    <option value="">Select your state</option>
                    {NG_STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              {w.error && <p className="mt-3 text-sm text-siren" role="alert">{w.error}</p>}
              <button type="submit" disabled={w.sending} className="mt-6 flex h-14 items-center justify-center gap-2 rounded-full bg-siren font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
                {w.sending ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Saving…</> : <>Complete my spot <Icon name="arrow" className="h-4 w-4" /></>}
              </button>
            </form>
          )}
          {w.step === 'done' && (
            <div className="notif flex flex-1 flex-col items-center justify-center py-6 text-center" role="status">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-volt text-white">
                <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
              </span>
              <p className="mt-6 text-2xl font-semibold">You’re on the list!</p>
              <p className="mt-2 max-w-sm text-slate">Thank you for your interest in ALERT NG. We’ll keep you updated as we get closer to launch.</p>
              {!WAITLIST_URL && <p className="mt-6 rounded-full bg-mist px-3 py-1.5 font-mono text-[11px] text-slate">Demo mode: sign-ups are saved once the waitlist is connected</p>}
            </div>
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
          <a href="https://ferasstudio.vercel.app/websites" className="text-white/70 underline underline-offset-4 hover:text-white">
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
