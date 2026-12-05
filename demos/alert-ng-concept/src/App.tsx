import {useEffect, useState} from 'react'
import {Icon, Mark} from './icons'
import {CATEGORIES, COMPANY_URL, CONTACT_EMAIL, FAQ, PILLARS, PROBLEMS, STEPS, WAITLIST_URL, WHY} from './content'
import {addDetails, clearError, joinWithEmail, NG_STATES, useWaitlist} from './waitlist'
import {LiveMap} from './LiveMap'
import {Legal} from './Legal'

/* ALERT NG, Fera's Studio concept: a public safety bulletin. See DESIGN.md. */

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

function Logo({light = false}: {light?: boolean}) {
  return (
    <a href="#home" className={`flex items-center gap-2 ${light ? 'text-cream' : 'text-ink'}`} aria-label="ALERT NG, home">
      <Mark className="h-7 w-7" />
      <span className="font-mono text-[15px] font-bold tracking-[0.06em]">
        ALERT<span className="text-signal">.</span>NG
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const {active, tap} = useActiveNav()
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3.5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map(([l, h]) => {
            const on = active === h.slice(1)
            return (
              <a key={h} href={h} onClick={() => tap(h.slice(1))} aria-current={on ? 'true' : undefined} className={`relative py-1 text-[15px] transition ${on ? 'text-ink' : 'text-stone hover:text-ink'}`}>
                {l}
                <span className={`absolute -bottom-0.5 left-0 h-[2px] bg-signal transition-all duration-300 ${on ? 'w-full' : 'w-0'}`} />
              </a>
            )
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#waitlist" className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-black sm:inline-flex">
            Join the waitlist
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-5 pb-5 lg:hidden" aria-label="Mobile">
          {NAV.map(([l, h]) => {
            const on = active === h.slice(1)
            return (
              <a key={h} href={h} onClick={() => (tap(h.slice(1)), setOpen(false))} aria-current={on ? 'true' : undefined} className="flex items-center justify-between border-b border-line py-3.5">
                <span className={`display text-3xl ${on ? '' : 'text-stone'}`}>{l}</span>
                {on && <span className="h-2 w-2 rounded-full bg-signal" />}
              </a>
            )
          })}
          <a href="#waitlist" onClick={() => setOpen(false)} className="mt-4 flex justify-center rounded-full bg-ink py-3.5 font-medium text-cream">
            Join the waitlist
          </a>
        </nav>
      )}
    </header>
  )
}

/* One-field signup used in the hero and on the sign-up slip. */
function EmailJoin({after}: {after?: () => void}) {
  const w = useWaitlist()
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('')
  if (w.step !== 'email')
    return (
      <a href="#waitlist" className="inline-flex items-center gap-2 rounded-full border border-safe/30 bg-paper px-5 py-3 text-sm font-medium text-safe">
        <Icon name="check" className="h-4 w-4" strokeWidth={2.4} /> {w.step === 'done' ? 'You’re on the list' : 'Email saved. Finish your slip below'}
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
      <div className="flex items-center gap-2 rounded-full border border-ink bg-paper p-1.5 pl-5 transition focus-within:ring-4 focus-within:ring-signal/15">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            clearError()
          }}
          placeholder="Your email address"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent py-2.5 outline-none placeholder:text-stone/60"
        />
        <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="hidden" aria-hidden="true" />
        <button type="submit" disabled={w.sending} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-cream transition hover:bg-black disabled:opacity-60" aria-label="Join the waitlist">
          {w.sending ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" /> : <><span className="hidden sm:inline">Join the waitlist</span><Icon name="arrow" className="h-4 w-4" /></>}
        </button>
      </div>
      {w.error ? (
        <p className="mt-2 pl-5 text-sm text-signal" role="alert">{w.error}</p>
      ) : (
        <p className="mt-2.5 pl-5 text-xs text-stone">
          By joining, you agree to receive product updates and accept our <a href="#/privacy" className="underline underline-offset-2">Privacy Policy</a>.
        </p>
      )}
    </form>
  )
}

/* The hero notice: a printed bulletin with the live map inside. Clearly a concept. */
function Notice() {
  const [city, setCity] = useState('Lagos')
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div className="relative rounded-[4px] border border-line bg-paper shadow-[0_30px_60px_-36px_rgba(40,38,36,.45)]">
        <div className="perf-top h-2.5" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-dashed border-line px-5 py-3">
          <span className="label text-stone">Safety bulletin</span>
          <span className="label inline-flex items-center gap-2 text-signal">
            <span className="blink h-1.5 w-1.5 rounded-full bg-signal" /> Live concept
          </span>
        </div>
        <div className="relative aspect-[600/488] w-full">
          <LiveMap className="absolute inset-0 h-full w-full cursor-crosshair" onPulse={setCity} />
        </div>
        <div key={city} className="enter border-t border-dashed border-line px-5 py-4">
          <p className="label text-stone">Alert · {city} area</p>
          <p className="display mt-1 text-[1.9rem]">Security alert in your area.</p>
          <p className="mt-1 text-[15px] text-stone">Avoid the reported location and follow updates from trusted sources.</p>
        </div>
      </div>
      <span className="stamp absolute -right-3 -top-4 rounded-[4px] border-2 border-signal bg-cream/90 px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.2em] text-signal">Concept</span>
      <p className="label mt-3 text-center text-stone/70">Illustration · <span className="hidden sm:inline">move or tap on the map</span><span className="sm:hidden">tap the map</span></p>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink py-3">
          <span className="label">No. 001 · Nigeria</span>
          <span className="label hidden sm:inline">An emergency alerts &amp; public safety platform</span>
          <span className="label inline-flex items-center gap-2 text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" /> In development
          </span>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-16">
        <div>
          <h1 className="display text-[4rem] sm:text-[6rem] xl:text-[7.4rem]">
            Stay aware.
            <br />
            Stay alert.
            <br />
            <em className="text-signal">Stay safe.</em>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg text-stone">
            Emergencies don’t always come with warnings. ALERT NG is being developed to help communities stay informed about security threats and emergencies around them through timely, location-relevant alerts.
          </p>
          <div className="mt-9">
            <EmailJoin after={() => document.getElementById('waitlist')?.scrollIntoView()} />
          </div>
        </div>
        <Notice />
      </div>
    </section>
  )
}

function Ticker() {
  const items = ['Robbery', 'Kidnapping', 'Violence', 'Terrorism', 'Criminal activities', 'Other emergencies', 'Location-relevant alerts', 'Early access open']
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-3 text-cream" aria-hidden="true">
      <div className="ticker flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="label flex items-center gap-10 text-cream/80">
            {t} <span className="text-signal">●</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionHead({no, label, title, aside}: {no: string; label: string; title: React.ReactNode; aside?: string}) {
  return (
    <div data-reveal className="grid gap-6 border-t border-ink pt-5 lg:grid-cols-[0.35fr_1fr_0.6fr] lg:items-start">
      <p className="label">
        {no} · {label}
      </p>
      <h2 className="display text-5xl sm:text-7xl">{title}</h2>
      {aside && <p className="text-stone lg:pt-3">{aside}</p>}
    </div>
  )
}

function Problem() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead no="01" label="The problem" title={<>When every second matters, <em>information</em> matters.</>} aside="Many people learn about security incidents through forwarded messages, social media or word of mouth, often when it is already too late to act." />
      <ol className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEMS.map((p, i) => (
          <li key={p.title} data-reveal style={{transitionDelay: `${i * 80}ms`}} className="flex flex-col bg-cream p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <Icon name={p.icon} className="h-6 w-6" />
              <span className="label text-stone">0{i + 1}</span>
            </div>
            <h3 className="display mt-10 text-3xl">{p.title}</h3>
            <p className="mt-2 text-[15px] text-stone">{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Intro() {
  return (
    <section id="about" className="bg-wall py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionHead no="02" label="Introducing ALERT NG" title={<>A smarter approach to <em>emergency awareness.</em></>} />
        <p data-reveal className="mt-10 max-w-3xl text-xl leading-relaxed sm:ml-[26%] sm:text-2xl">
          An intelligent emergency alert and public safety platform designed to keep communities informed and connected during critical situations, following the same idea as public alert systems in other countries, such as AMBER Alert in the United States.
        </p>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/15">
          {PILLARS.map((p, i) => (
            <article key={p.title} data-reveal style={{transitionDelay: `${i * 100}ms`}} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <span className="display text-6xl text-signal">0{i + 1}</span>
              <h3 className="display mt-4 text-3xl">{p.title}</h3>
              <p className="mt-2 text-stone">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Coverage() {
  return (
    <section id="coverage" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead no="03" label="What it covers" title={<>Awareness across <em>different threats.</em></>} aside="Built for preparedness, not fear. One calm, consistent way to know what is happening around you." />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c, i) => (
          <article key={c.title} data-reveal style={{transitionDelay: `${i * 60}ms`}} className="group relative rounded-[4px] border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-ink sm:p-7">
            <span className="absolute -top-px left-6 h-1 w-10 bg-signal opacity-0 transition group-hover:opacity-100" />
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition group-hover:border-signal group-hover:bg-signal group-hover:text-cream">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <span className="label text-stone">Cat-0{i + 1}</span>
            </div>
            <h3 className="display mt-10 text-4xl">{c.title}</h3>
            <p className="mt-2 text-[15px] text-stone">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function How() {
  return (
    <section id="how" className="bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div data-reveal className="grid gap-6 border-t border-cream/40 pt-5 lg:grid-cols-[0.35fr_1fr_0.6fr]">
          <p className="label">04 · How it works</p>
          <h2 className="display text-5xl sm:text-7xl">
            Awareness starts with <em className="text-signal-soft">information.</em>
          </h2>
        </div>
        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <span className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-cream/25 md:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={{transitionDelay: `${i * 140}ms`}} className="relative">
              <span className={`relative z-10 grid h-9 w-9 place-items-center rounded-full font-mono text-xs font-bold ${i === 0 ? 'bg-signal text-cream' : 'bg-cream text-ink'}`}>0{i + 1}</span>
              <h3 className="display mt-8 text-4xl">{s.title}</h3>
              <p className="mt-2 max-w-xs text-cream/65">{s.text}</p>
            </li>
          ))}
        </ol>
        <p data-reveal className="label mt-14 text-cream/50">A conceptual overview of the product vision, not a description of live workflows.</p>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead no="05" label="Why ALERT NG" title={<>Because being <em>informed</em> matters.</>} />
      <ul className="mt-12 sm:ml-[26%]">
        {WHY.map((w, i) => (
          <li key={w} data-reveal style={{transitionDelay: `${i * 70}ms`}} className="group flex items-baseline gap-6 border-b border-line py-5">
            <span className="label w-8 shrink-0 text-stone">0{i + 1}</span>
            <span className="display flex-1 text-3xl transition group-hover:translate-x-1 sm:text-4xl">{w}</span>
            <Icon name="arrow" className="h-5 w-5 shrink-0 text-signal opacity-0 transition group-hover:opacity-100" />
          </li>
        ))}
      </ul>
    </section>
  )
}

/* The waitlist as a sign-up slip: email first, then name and state. */
function Waitlist() {
  const w = useWaitlist()
  const [name, setName] = useState('')
  const [region, setRegion] = useState('')
  const input = 'w-full rounded-[4px] border border-line bg-cream px-4 py-3.5 outline-none transition placeholder:text-stone/50 focus:border-ink focus:ring-4 focus:ring-signal/10'
  return (
    <section id="waitlist" className="bg-wall py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div data-reveal>
          <p className="label">06 · Early access</p>
          <h2 className="display mt-5 text-5xl sm:text-7xl">
            Be among the <em>first</em> to know.
          </h2>
          <p className="mt-6 max-w-md text-lg text-stone">ALERT NG is currently under development. Join our early-access waitlist to receive product updates and be among the first to know when the platform becomes available.</p>
        </div>

        <div data-reveal className="flex overflow-hidden rounded-[4px] border border-line bg-paper shadow-[0_30px_60px_-40px_rgba(40,38,36,.5)]">
          <div className="relative hidden w-24 shrink-0 flex-col items-center justify-between border-r border-dashed border-line bg-signal-soft/50 py-6 sm:flex">
            <Mark className="h-8 w-8 text-ink" />
            <span className="label rotate-180 text-ink [writing-mode:vertical-rl]">Early access · Admit one</span>
            <span className="font-mono text-xs text-stone">No.{w.step === 'done' ? '✓' : '—'}</span>
          </div>
          <div className="flex-1 p-6 sm:p-9">
            <div className="flex items-center justify-between border-b border-dashed border-line pb-4">
              <p className="label">Sign-up slip</p>
              <p className="label text-stone">Step {w.step === 'email' ? 1 : w.step === 'details' ? 2 : 3} of 3</p>
            </div>
            {w.step === 'email' && (
              <div className="enter pt-7">
                <p className="display text-4xl">Start with your email.</p>
                <p className="mb-6 mt-1 text-stone">It takes less than a minute.</p>
                <EmailJoin />
              </div>
            )}
            {w.step === 'details' && (
              <form
                className="enter grid gap-4 pt-7"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  addDetails(name, region)
                }}
              >
                <div>
                  <p className="display text-4xl">Almost there.</p>
                  <p className="mt-1 text-stone">
                    <span className="text-ink">{w.email}</span> is saved. Add your name and state so updates are relevant to you.
                  </p>
                </div>
                <label className="grid gap-1.5">
                  <span className="label">Full name</span>
                  <input className={input} value={name} onChange={(e) => (setName(e.target.value), clearError())} autoComplete="name" autoFocus />
                </label>
                <label className="grid gap-1.5">
                  <span className="label">
                    State <span className="text-stone">(optional)</span>
                  </span>
                  <select className={input} value={region} onChange={(e) => setRegion(e.target.value)}>
                    <option value="">Select your state</option>
                    {NG_STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                {w.error && <p className="text-sm text-signal" role="alert">{w.error}</p>}
                <button type="submit" disabled={w.sending} className="mt-2 flex h-14 items-center justify-center gap-2 rounded-full bg-ink font-medium text-cream transition hover:bg-black disabled:opacity-60">
                  {w.sending ? 'Saving…' : <>Complete my slip <Icon name="arrow" className="h-4 w-4" /></>}
                </button>
              </form>
            )}
            {w.step === 'done' && (
              <div className="enter pt-8" role="status">
                <span className="inline-flex items-center gap-2 rounded-full border border-safe/30 px-3 py-1 text-sm text-safe">
                  <Icon name="check" className="h-4 w-4" strokeWidth={2.4} /> Confirmed
                </span>
                <p className="display mt-5 text-5xl">You’re on the list!</p>
                <p className="mt-2 max-w-sm text-stone">Thank you for your interest in ALERT NG. We’ll keep you updated as we get closer to launch.</p>
                {!WAITLIST_URL && <p className="label mt-6 text-stone/70">Concept: sign-ups are saved once the waitlist is connected</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead no="07" label="FAQ" title={<>Questions, <em>answered.</em></>} />
      <div className="mt-12 sm:ml-[26%]">
        {FAQ.map((f, i) => (
          <div key={f.q} data-reveal className="border-b border-line">
            <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
              <span className="display text-2xl sm:text-3xl">{f.q}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${open === i ? 'rotate-45 border-signal bg-signal text-cream' : 'border-ink/20'}`}>
                <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-6 text-stone">{f.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="bg-signal-soft">
      <div data-reveal className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
        <p className="label">08 · Join us</p>
        <h2 className="display mt-6 max-w-4xl text-6xl sm:text-8xl">
          Safety begins with <em>awareness.</em>
        </h2>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-md text-lg">Be part of a future where communities are better informed and emergency information reaches the people who need it.</p>
          <a href="#waitlist" className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-cream transition hover:bg-black">
            Join the ALERT NG waitlist <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-cream/60">ALERT NG is an emergency alerts and public safety platform under development by DAMSTECHNOLOGIES.</p>
        </div>
        <div>
          <p className="label text-cream/45">Explore</p>
          <ul className="mt-4 space-y-2.5 text-cream/80">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="hover:text-cream">{l}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label text-cream/45">Legal &amp; contact</p>
          <ul className="mt-4 space-y-2.5 text-cream/80">
            <li><a href="#/privacy" className="hover:text-cream">Privacy Policy</a></li>
            <li><a href="#/terms" className="hover:text-cream">Terms of Use</a></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-cream">{CONTACT_EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 border-t border-cream/15 px-5 py-6 text-sm text-cream/50 sm:px-8">
        <p>
          © {new Date().getFullYear()} ALERT NG. A <a href={COMPANY_URL} className="underline underline-offset-2 hover:text-cream">DAMSTECHNOLOGIES</a> product.
        </p>
        <p>
          Concept by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-4 hover:text-cream">Fera's Studio</a>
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
          <Ticker />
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
