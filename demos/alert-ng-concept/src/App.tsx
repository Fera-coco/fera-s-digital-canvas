import {useEffect, useMemo, useState} from 'react'
import {Icon, Mark} from './icons'
import {APP_URL, CATEGORIES, COMPANY_URL, CONTACT_EMAIL, FAQ, PILLARS, PROBLEMS, STEPS, WAITLIST_URL, WHY} from './content'
import {addDetails, clearError, joinWithEmail, NG_STATES, useWaitlist} from './waitlist'
import {LiveMap, type Palette} from './LiveMap'
import {Legal} from './Legal'

/* ALERT NG reimagined: signal over noise. See DESIGN.md. */

const NAV = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Coverage', '#coverage'],
  ['How it works', '#how'],
  ['FAQ', '#faq'],
] as const

const PIXEL: Palette = {base: 'rgba(242,239,230,0.13)', hot: [255, 90, 31], cool: [255, 212, 59], glow: '255,90,31', square: true}
/* One line under each Why point. Kept to intent, never claims the service is live. */
const WHY_NOTE = [
  'Know when something is happening close to you, so you can avoid it rather than walk into it.',
  'Alerts are meant for the people in the affected area, not a flood of news from everywhere.',
  'One place to check for safety updates, instead of piecing it together from group chats.',
  'Helping reports reach the people who can act on them, alongside the communities affected.',
  'Clear categories and a consistent format, so information is calm and easy to act on.',
]

const rot = (deg: number) => ({'--r': `${deg}deg`}) as React.CSSProperties

function useReveal(dep: unknown) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && ((e.target as HTMLElement).dataset.in = '1', io.unobserve(e.target))),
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
      const wl = document.getElementById('waitlist')
      const faq = document.getElementById('faq')
      if (wl && wl.getBoundingClientRect().top <= line && (!faq || faq.getBoundingClientRect().top > line)) cur = ''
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

/* A row of squares that dissolves one section's colour into the next. */
function PixelEdge({color, flip = false, seed = 1}: {color: string; flip?: boolean; seed?: number}) {
  const cols = 48
  const cells = useMemo(() => {
    const out: [number, number][] = []
    let r = seed * 9301
    const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280
    for (let c = 0; c < cols; c++) {
      const h = 1 + Math.floor(rnd() * 3)
      for (let k = 0; k < h; k++) out.push([c, k])
      if (rnd() > 0.7) out.push([c, h + 1])
    }
    return out
  }, [seed])
  return (
    <svg viewBox={`0 0 ${cols} 5`} preserveAspectRatio="none" className={`block h-8 w-full sm:h-12 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      {cells.map(([c, k], i) => (
        <rect key={i} x={c} y={5 - k - 1} width="1.02" height="1.02" fill={color} />
      ))}
    </svg>
  )
}

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5" aria-label="ALERT NG, home">
      <Mark className="h-8 w-8 text-bone" />
      <span className="font-display text-[15px] font-extrabold tracking-tight">
        ALERT<span className="text-hazard">NG</span>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const {active, tap} = useActiveNav()
  return (
    <header className="sticky top-0 z-50 bg-void/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3.5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-coal p-1 lg:flex" aria-label="Main">
          {NAV.map(([l, h]) => {
            const on = active === h.slice(1)
            return (
              <a key={h} href={h} onClick={() => tap(h.slice(1))} aria-current={on ? 'true' : undefined} className={`rounded-full px-4 py-2 text-sm font-medium transition ${on ? 'bg-hazard text-void' : 'text-bone/70 hover:text-bone'}`}>
                {l}
              </a>
            )
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a href={APP_URL} className="hidden rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-bone transition hover:border-hazard hover:text-hazard md:inline-flex">
            Open the app
          </a>
          <a href="#waitlist" className="hidden rounded-full bg-hazard px-5 py-2.5 text-sm font-semibold text-void transition hover:bg-bone sm:inline-flex">
            Join the waitlist
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map(([l, h]) => {
            const on = active === h.slice(1)
            return (
              <a key={h} href={h} onClick={() => (tap(h.slice(1)), setOpen(false))} aria-current={on ? 'true' : undefined} className="flex items-center justify-between border-b border-white/10 py-4">
                <span className={`display text-2xl ${on ? 'text-hazard' : ''}`}>{l}</span>
                <Icon name="arrow" className={`h-5 w-5 ${on ? 'text-hazard' : 'text-mute'}`} />
              </a>
            )
          })}
          <a href="#waitlist" onClick={() => setOpen(false)} className="mt-5 flex justify-center rounded-full bg-hazard py-4 font-semibold text-void">
            Join the waitlist
          </a>
          <a href={APP_URL} className="mt-3 flex justify-center rounded-full border border-white/20 py-4 font-semibold text-bone">
            Open the app
          </a>
        </nav>
      )}
    </header>
  )
}

function EmailJoin({after}: {after?: () => void}) {
  const w = useWaitlist()
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('')
  if (w.step !== 'email')
    return (
      <a href="#waitlist" className="inline-flex items-center gap-2 rounded-full bg-hazard px-5 py-3.5 text-sm font-semibold text-void">
        <Icon name="check" className="h-4 w-4" strokeWidth={2.6} /> {w.step === 'done' ? 'You’re on the list' : 'Email saved. Finish your details'}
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
      className="w-full max-w-lg"
    >
      <div className="flex items-center gap-2 rounded-full bg-coal p-1.5 pl-6 ring-1 ring-white/15 transition focus-within:ring-2 focus-within:ring-hazard">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            clearError()
          }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-mute"
        />
        <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden="true" />
        <button type="submit" disabled={w.sending} className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-hazard px-6 font-semibold text-void transition hover:bg-bone disabled:opacity-60" aria-label="Join the waitlist">
          {w.sending ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-void/30 border-t-void" />
          ) : (
            <>
              <span className="hidden sm:inline">Get early access</span>
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
            </>
          )}
        </button>
      </div>
      {w.error ? (
        <p className="mt-2 pl-6 text-sm font-medium text-flare" role="alert">{w.error}</p>
      ) : (
        <p className="mt-2.5 pl-6 text-xs text-mute">
          By joining, you agree to receive product updates and accept our <a href="#/privacy" className="underline underline-offset-2">Privacy Policy</a>.
        </p>
      )}
    </form>
  )
}

function Hero() {
  const [city, setCity] = useState('Lagos')
  return (
    <section id="home" className="grid-dots relative overflow-hidden">
      <div className="relative mx-auto grid max-w-[1280px] gap-10 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-16 lg:pt-14">
        <div className="relative z-10">
          <p className="label inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-1.5 text-bone/80">
            <span className="blink h-2 w-2 bg-flare" /> In development · Nigeria
          </p>
          <h1 className="display mt-7 text-[2.5rem] leading-[1.02] sm:text-[4.4rem] lg:text-[3.9rem] xl:text-[4.6rem]">
            <span className="block whitespace-nowrap">Stay aware.</span>
            <span className="block whitespace-nowrap">
              Stay{' '}
              <span className="hl hl-in" style={rot(-3)}>
                alert.
              </span>
            </span>
            <span className="block whitespace-nowrap">
              Stay safe<span className="text-flare">!</span>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-bone/70">
            Emergencies don’t always come with warnings. ALERT NG is being developed to help communities stay informed about security threats and emergencies around them through timely, location-relevant alerts.
          </p>
          <div className="mt-9">
            <EmailJoin after={() => document.getElementById('waitlist')?.scrollIntoView()} />
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[600/488] w-full">
            <LiveMap className="absolute inset-0 h-full w-full cursor-crosshair" palette={PIXEL} onPulse={setCity} />
          </div>
          <div key={city} className="drop absolute bottom-[8%] right-0 w-[78%] max-w-[330px] rounded-2xl bg-bone p-4 text-void shadow-[8px_8px_0_#ffd43b] sm:p-5">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-void">
                <Mark className="h-5 w-5 text-bone" />
              </span>
              <span className="text-[13px] font-semibold">ALERT NG</span>
              <span className="label ml-auto text-ash">now</span>
            </div>
            <p className="mt-2.5 font-display text-[15px] font-bold uppercase leading-tight">
              <span className="mr-1.5 inline-block h-2 w-2 bg-flare align-middle" />
              Alert · {city} area
            </p>
            <p className="mt-1 text-[14px] leading-snug text-ash">Avoid the reported location and follow updates from trusted sources.</p>
          </div>
          <p className="label mt-2 text-mute/70">Concept illustration · tap the map</p>
        </div>
      </div>
      <Tape />
    </section>
  )
}

function Tape() {
  const items = ['Stay aware', 'Robbery', 'Kidnapping', 'Violence', 'Terrorism', 'Criminal activities', 'Other emergencies', 'Early access open']
  return (
    <div className="relative -rotate-1 overflow-hidden bg-hazard py-3.5 text-void" aria-hidden="true">
      <div className="ticker flex w-max gap-8 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-sm font-extrabold uppercase tracking-tight">
            {t} <span className="h-2.5 w-2.5 bg-void" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Head({kicker, children, light = false, aside}: {kicker: string; children: React.ReactNode; light?: boolean; aside?: string}) {
  return (
    <div data-reveal className="max-w-5xl">
      <p className={`label ${light ? 'text-ash' : 'text-mute'}`}>{kicker}</p>
      <h2 className="display mt-4 text-[2.3rem] sm:text-6xl">{children}</h2>
      {aside && <p className={`mt-6 max-w-2xl border-l-4 border-hazard pl-5 text-lg ${light ? 'text-ash' : 'text-bone/65'}`}>{aside}</p>}
    </div>
  )
}

function Problem() {
  return (
    <>
      <div className="mt-10 bg-void">
        <PixelEdge color="#f2efe6" seed={3} />
      </div>
      <section className="bg-bone text-void">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
          <Head kicker="01 / The problem" light aside="Many people learn about security incidents through forwarded messages, social media or word of mouth, often when it is already too late to act.">
            When every{' '}
            <span className="hl" style={rot(2)}>
              second
            </span>{' '}
            matters, information matters.
          </Head>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((p, i) => (
              <article key={p.title} data-reveal style={{transitionDelay: `${i * 80}ms`}} className="flex flex-col rounded-2xl border-2 border-void bg-bone p-6 shadow-[6px_6px_0_#0b0b0c] transition hover:-translate-y-1 hover:shadow-[10px_10px_0_#0b0b0c]">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-void text-hazard">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-8 font-display text-lg font-bold uppercase leading-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] text-ash">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="bg-void">
        <PixelEdge color="#f2efe6" flip seed={7} />
      </div>
    </>
  )
}

function Intro() {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
      <Head kicker="02 / Introducing ALERT NG" aside="It follows the same idea as public emergency alert systems in other countries, such as AMBER Alert in the United States.">
        A{' '}
        <span className="hl" style={rot(-2)}>
          smarter
        </span>{' '}
        approach to emergency awareness.
      </Head>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <article key={p.title} data-reveal style={{transitionDelay: `${i * 100}ms`}} className="group relative overflow-hidden rounded-[28px] bg-coal p-7 sm:p-9">
            <span className="display absolute -right-2 -top-4 text-[7rem] text-white/[0.04] transition group-hover:text-hazard/15">0{i + 1}</span>
            <span className="relative grid h-14 w-14 place-items-center rounded-xl bg-hazard text-void">
              <Icon name={p.icon} className="h-7 w-7" />
            </span>
            <h3 className="relative mt-10 font-display text-xl font-bold uppercase leading-tight">{p.title}</h3>
            <p className="relative mt-3 text-bone/60">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Coverage() {
  const [on, setOn] = useState(0)
  return (
    <section id="coverage" className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 sm:pb-28">
      <Head kicker="03 / What ALERT NG covers" aside="Built for preparedness, not fear. One calm, consistent way to know what is happening around you.">
        Awareness across{' '}
        <span className="hl" style={rot(1.5)}>
          different
        </span>{' '}
        threats.
      </Head>
      <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {CATEGORIES.map((c, i) => {
          const a = on === i
          return (
            <button
              key={c.title}
              type="button"
              data-reveal
              style={{transitionDelay: `${i * 60}ms`}}
              onMouseEnter={() => setOn(i)}
              onClick={() => setOn(i)}
              aria-pressed={a}
              className={`flex min-h-[12rem] flex-col justify-between rounded-[22px] border p-5 text-left transition-colors duration-300 sm:min-h-[16rem] sm:p-7 ${a ? 'border-hazard bg-hazard text-void' : 'border-white/10 bg-coal hover:border-white/25'}`}
            >
              <div className="flex items-start justify-between">
                <Icon name={c.icon} className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.6} />
                <span className={`label ${a ? 'text-void/60' : 'text-mute'}`}>0{i + 1}</span>
              </div>
              <div>
                <h3 className="font-display text-base font-extrabold uppercase leading-tight sm:text-2xl">{c.title}</h3>
                <p className={`mt-2 hidden text-[15px] sm:block ${a ? 'text-void/75' : 'text-bone/55'}`}>{c.text}</p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

function How() {
  return (
    <section id="how" className="relative overflow-hidden bg-coal">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
        <Head kicker="04 / How it works">
          Awareness starts with{' '}
          <span className="hl" style={rot(-2)}>
            information.
          </span>
        </Head>
        <div data-reveal className="relative mt-16">
          <div className="track absolute left-0 right-0 top-[2.1rem] hidden h-3 overflow-hidden md:block" aria-hidden="true">
            <div className="fill h-full bg-[repeating-linear-gradient(90deg,#ffd43b_0_12px,transparent_12px_20px)]" />
          </div>
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className={`relative z-10 grid h-[4.5rem] w-[4.5rem] place-items-center font-display text-2xl font-extrabold text-void ${i === 1 ? 'bg-flare' : 'bg-hazard'}`}>0{i + 1}</span>
                <h3 className="mt-8 font-display text-2xl font-bold uppercase leading-tight">{s.title}</h3>
                <p className="mt-3 max-w-xs text-bone/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p data-reveal className="label mt-14 text-mute">A conceptual overview of the product vision, not a description of live workflows.</p>
      </div>
    </section>
  )
}

function Why() {
  return (
    <>
      <div className="bg-coal">
        <PixelEdge color="#ffd43b" seed={11} />
      </div>
      <section className="bg-hazard text-void">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
          <div data-reveal>
            <p className="label text-void/60">05 / Why ALERT NG</p>
            <h2 className="display mt-4 text-[2.5rem] sm:text-7xl">Because being informed matters.</h2>
          </div>
          <ul className="mt-12 border-t-2 border-void">
            {WHY.map((w, i) => (
              <li key={w} data-reveal style={{transitionDelay: `${i * 70}ms`}} className="group flex items-start gap-5 border-b-2 border-void py-6 sm:gap-8 sm:py-7">
                <span className="pt-1 font-display text-sm font-extrabold sm:pt-2.5">0{i + 1}</span>
                <span className="flex-1 transition group-hover:translate-x-2">
                  <span className="block font-display text-base font-bold uppercase leading-tight sm:text-3xl">{w}</span>
                  <span className="mt-2 block max-w-2xl text-[15px] leading-snug text-void/70 sm:text-base">{WHY_NOTE[i]}</span>
                </span>
                <Icon name="arrow" className="mt-1 h-6 w-6 shrink-0 -rotate-45 transition group-hover:rotate-0 sm:mt-2" strokeWidth={2.2} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="bg-void">
        <PixelEdge color="#ffd43b" flip seed={5} />
      </div>
    </>
  )
}

function Waitlist() {
  const w = useWaitlist()
  const [name, setName] = useState('')
  const [region, setRegion] = useState('')
  const input = 'w-full rounded-xl border border-white/15 bg-void px-4 py-3.5 outline-none transition placeholder:text-mute focus:border-hazard'
  const stepNo = w.step === 'email' ? 1 : w.step === 'details' ? 2 : 3
  return (
    <section id="waitlist" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-10 overflow-hidden rounded-[32px] border border-white/10 bg-coal p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
        <div data-reveal className="flex flex-col justify-between gap-10">
          <div>
            <p className="label text-mute">06 / Early access</p>
            <h2 className="display mt-4 text-[2.3rem] sm:text-6xl">
              Be among the{' '}
              <span className="hl" style={rot(-2)}>
                first
              </span>{' '}
              to know.
            </h2>
            <p className="mt-6 max-w-md text-lg text-bone/65">ALERT NG is currently under development. Join our early-access waitlist to receive product updates and be among the first to know when the platform becomes available.</p>
          </div>
          <div className="flex gap-2" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className={`h-3 flex-1 transition-colors duration-500 ${n <= stepNo ? (n === 3 ? 'bg-flare' : 'bg-hazard') : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
        <div data-reveal className="flex flex-col justify-center rounded-[22px] bg-void p-6 sm:p-8">
          {w.step === 'email' && (
            <div className="drop">
              <p className="font-display text-2xl font-bold uppercase">Start with your email</p>
              <p className="mb-6 mt-1 text-mute">Step 1 of 3. It takes less than a minute.</p>
              <EmailJoin />
            </div>
          )}
          {w.step === 'details' && (
            <form
              className="drop grid gap-4"
              noValidate
              onSubmit={(e) => {
                e.preventDefault()
                addDetails(name, region)
              }}
            >
              <div>
                <p className="font-display text-2xl font-bold uppercase">Almost there</p>
                <p className="mt-1 text-mute">
                  <span className="text-bone">{w.email}</span> is saved. Step 2 of 3.
                </p>
              </div>
              <label className="grid gap-1.5">
                <span className="label text-mute">Full name</span>
                <input className={input} value={name} onChange={(e) => (setName(e.target.value), clearError())} autoComplete="name" autoFocus />
              </label>
              <label className="grid gap-1.5">
                <span className="label text-mute">State (optional)</span>
                <select className={input} value={region} onChange={(e) => setRegion(e.target.value)}>
                  <option value="">Select your state</option>
                  {NG_STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              {w.error && <p className="text-sm text-flare" role="alert">{w.error}</p>}
              <button type="submit" disabled={w.sending} className="mt-2 flex h-14 items-center justify-center gap-2 rounded-full bg-hazard font-semibold text-void transition hover:bg-bone disabled:opacity-60">
                {w.sending ? 'Saving…' : <>Lock in my spot <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} /></>}
              </button>
            </form>
          )}
          {w.step === 'done' && (
            <div className="drop text-center" role="status">
              <span className="mx-auto grid h-20 w-20 place-items-center bg-hazard text-void">
                <Icon name="check" className="h-10 w-10" strokeWidth={2.4} />
              </span>
              <p className="display mt-7 text-4xl">You’re on the list!</p>
              <p className="mx-auto mt-3 max-w-sm text-mute">Thank you for your interest in ALERT NG. We’ll keep you updated as we get closer to launch.</p>
              {!WAITLIST_URL && <p className="label mt-6 text-mute/70">Concept: sign-ups are saved once the waitlist is connected</p>}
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
    <section id="faq" className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
          <p className="label text-mute">07 / FAQ</p>
          <h2 className="display mt-4 text-[2.3rem] sm:text-6xl">
            Got{' '}
            <span className="hl" style={rot(2)}>
              questions?
            </span>
          </h2>
          <p className="mt-6 max-w-sm text-lg text-bone/65">The short answers about what ALERT NG is, where it stands and how to get early access.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-coal p-4 pr-6 transition hover:border-hazard">
            <span className="grid h-11 w-11 place-items-center bg-hazard text-void">
              <Icon name="mail" className="h-5 w-5" strokeWidth={2} />
            </span>
            <span>
              <span className="label block text-mute">Still curious?</span>
              <span className="font-semibold">{CONTACT_EMAIL}</span>
            </span>
          </a>
        </div>
        <div className="space-y-2">
          {FAQ.map((f, i) => (
            <div key={f.q} data-reveal className={`overflow-hidden rounded-2xl border transition-colors ${open === i ? 'border-hazard bg-coal' : 'border-white/10'}`}>
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left font-semibold" aria-expanded={open === i}>
                {f.q}
                <span className={`grid h-9 w-9 shrink-0 place-items-center transition ${open === i ? 'rotate-45 bg-hazard text-void' : 'bg-white/5'}`}>
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2.4} />
                </span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-bone/65">{f.a}</p>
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
    <section className="grid-dots relative overflow-hidden border-t border-white/10">
      <div className="pointer-events-none absolute inset-y-0 right-[-10%] w-[60%] opacity-40 max-md:hidden">
        <LiveMap className="h-full w-full" palette={PIXEL} interactive={false} />
      </div>
      <div data-reveal className="relative mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="display max-w-4xl text-[2.8rem] sm:text-[6rem]">
          Safety begins with{' '}
          <span className="hl" style={rot(-2)}>
            awareness.
          </span>
        </h2>
        <p className="mt-8 max-w-lg text-lg text-bone/65">Be part of a future where communities are better informed and emergency information reaches the people who need it.</p>
        <div className="mt-10">
          <EmailJoin />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-mute">ALERT NG is an emergency alerts and public safety platform under development by DAMSTECHNOLOGIES.</p>
        </div>
        <div>
          <p className="label text-mute">Explore</p>
          <ul className="mt-4 space-y-2.5 text-bone/80">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="hover:text-hazard">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label text-mute">Legal &amp; contact</p>
          <ul className="mt-4 space-y-2.5 text-bone/80">
            <li>
              <a href="#/privacy" className="hover:text-hazard">Privacy Policy</a>
            </li>
            <li>
              <a href="#/terms" className="hover:text-hazard">Terms of Use</a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-hazard">{CONTACT_EMAIL}</a>
            </li>
            <li>
              <a href={APP_URL} className="hover:text-hazard">app.stayalert.ng</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 border-t border-white/10 px-5 py-6 text-sm text-mute sm:px-8">
        <p>
          © {new Date().getFullYear()} ALERT NG. A{' '}
          <a href={COMPANY_URL} className="underline underline-offset-2 hover:text-bone">
            DAMSTECHNOLOGIES
          </a>{' '}
          product.
        </p>
        <p>
          Concept by{' '}
          <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-4 hover:text-bone">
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
    </>
  )
}
