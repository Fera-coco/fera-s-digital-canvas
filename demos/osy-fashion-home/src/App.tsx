import {useEffect, useState} from 'react'
import {flushSync} from 'react-dom'
import {OrderForm} from './OrderForm'
import {MeasureGuide} from './guide'
import {BookFitting, Faq, VideoMeasure} from './extras'
import {ADDRESS, DemoBanner, HANDLE, HOURS, Logo, MAP, Socials, Watermark, WhatsAppIcon, img, waLink} from './parts'

const NAV = [
  ['#top', 'Home'],
  ['#gallery', 'Gallery'],
  ['#order', 'Order'],
  ['#measure', 'Measurements'],
  ['#fitting', 'Fitting'],
  ['#faq', 'FAQ'],
  ['#visit', 'Visit'],
] as const

const hello = waLink('Hello O.S.Y Fashion Home! I would like to make an outfit.')
const d = (ms: number) => ({'--d': `${ms}ms`}) as React.CSSProperties

type Kind = 'Gowns & dresses' | 'Kaftans' | 'Lace sets'
const WORK: {name: string; title: string; kind: Kind; tag: string}[] = [
  {name: 'ankara-fringe', title: 'Ankara fringe gown', kind: 'Gowns & dresses', tag: 'Owambe'},
  {name: 'lace-mirror', title: 'Lace shift dress', kind: 'Gowns & dresses', tag: 'Birthday'},
  {name: 'kaftan', title: 'Stoned kaftan', kind: 'Kaftans', tag: 'Kaftan'},
  {name: 'gele', title: 'Lace blouse & wrapper', kind: 'Lace sets', tag: 'Owambe'},
  {name: 'bodycon', title: 'White bodycon', kind: 'Gowns & dresses', tag: 'Office'},
  {name: 'lace-sunglasses', title: 'Lace shirt dress', kind: 'Gowns & dresses', tag: 'Casual'},
]
const KINDS = ['All', 'Gowns & dresses', 'Kaftans', 'Lace sets'] as const

const SERVICES = [
  {t: 'Order your style', d: 'Send a picture of the style you love and your event date. We reply with your price and the measurements we need.', cta: 'Start your order', href: '#order'},
  {t: 'Measure from home', d: 'Follow our measuring guide, or let us guide you on a WhatsApp video call with a measuring tape.', cta: 'See the guide', href: '#measure'},
  {t: 'Fitting at the shop', d: 'Ask for a day and time to come in. We confirm on WhatsApp and have your outfit ready to try on.', cta: 'Ask for a fitting', href: '#fitting'},
]

const STEPS = [
  {t: 'Send your style', d: 'Send a picture of the style you want and your event date on WhatsApp.'},
  {t: 'We tell you what we need', d: 'We confirm your price and date, and tell you which measurements to send.'},
  {t: 'Send your measurements', d: 'Follow our measuring guide, come to the shop, or measure with us on a video call.'},
  {t: 'We sew, you try it on', d: 'Come in for your fitting, then take your outfit home or ask us about delivery.'},
]

/** A small round photo that opens into a pill, inside the headline. */
function Pill({name, d: delay = 0, className = 'inline-block'}: {name: string; d?: number; className?: string}) {
  return (
    <span style={{'--d': `${delay}ms`} as React.CSSProperties} className={`pill-photo ml-[0.18em] h-[0.8em] overflow-hidden rounded-full align-[-0.08em] ${className}`}>
      <img {...img(name)} sizes="160px" alt="" className="h-full w-full object-cover object-[50%_25%]" />
    </span>
  )
}

function WaIcon({className = 'h-4 w-4'}: {className?: string}) {
  return <WhatsAppIcon className={className} />
}

export default function App() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>('All')

  // reveal sections as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in), [data-reveal-stack]:not(.is-in)')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
      {threshold: 0.12, rootMargin: '0px 0px -40px 0px'},
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [kind])

  // highlight the nav tab for the section on screen
  const [active, setActive] = useState('#top')
  useEffect(() => {
    const ids = NAV.map(([h]) => h.slice(1))
    const onScroll = () => {
      const line = window.innerHeight * 0.35
      let cur = 'top'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = ids[ids.length - 1]
      setActive('#' + cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // phone menu
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])
  const shown = WORK.filter((w) => kind === 'All' || w.kind === kind)
  // re-sort the gallery smoothly where the browser supports it
  const pickKind = (k: (typeof KINDS)[number]) => {
    const doc = document as Document & {startViewTransition?: (cb: () => void) => void}
    if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(() => flushSync(() => setKind(k)))
    else setKind(k)
  }

  // full-screen photo viewer for the gallery
  const [open, setOpen] = useState<number | null>(null)
  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + shown.length) % shown.length))
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
  const [touchX, setTouchX] = useState<number | null>(null)

  return (
    <>
      <Watermark />
      <DemoBanner />

      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <a href="#top" aria-label="O.S.Y Fashion Home, home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-1 rounded-full bg-white p-1.5 text-sm font-semibold lg:flex" aria-label="Main">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} aria-current={active === href ? 'location' : undefined} className={`rounded-full px-4 py-2 transition ${active === href ? 'bg-ink text-cream' : 'hover:bg-card'}`}>
                {label}
              </a>
            ))}
          </nav>
          <Socials className="hidden text-ink lg:flex" size="h-4 w-4" />
          <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} aria-controls="phone-menu" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-cream lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>

      </header>

      {menu && (
        <div id="phone-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[70] flex flex-col bg-ink text-cream lg:hidden">
          <div className="flex items-center justify-between px-4 py-3.5">
            <Logo tone="light" />
            <button type="button" onClick={() => setMenu(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-2xl">×</button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Main">
            {NAV.map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setMenu(false)} style={d(i * 50)} aria-current={active === href ? 'location' : undefined} className={`rise flex items-baseline justify-between border-b border-cream/10 py-3 font-chunky text-3xl font-semibold ${active === href ? 'text-gold' : ''}`}>
                {label}
                <span className="text-sm font-normal text-cream/40">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-between px-6 pb-8 pt-4">
            <span className="font-serif text-xl italic text-gold">Elegance Redefined</span>
            <Socials className="text-cream" size="h-4 w-4" />
          </div>
        </div>
      )}

      <main id="top" className="font-sans">
        {/* HERO: one clean sheet, photos that open into pills inside the headline */}
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-8 lg:pt-16">
          <p className="rise text-sm font-semibold text-muted">Made-to-measure womenswear</p>
          <h1 style={d(100)} className="rise mt-5 max-w-[15ch] font-chunky text-[clamp(2.9rem,8vw,7.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Made to measure, sewn to be{' '}
            <span className="whitespace-nowrap">
              <span className="accent">seen.</span>
              <Pill name="lace-mirror" d={700} className="hidden sm:inline-block" />
            </span>
          </h1>
          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <p style={d(250)} className="rise max-w-md text-lg leading-relaxed text-muted">
              Send the style you love and your event date. We tell you the measurements we need, sew it to fit you, and have it ready in time.
            </p>
            <div style={d(350)} className="rise flex flex-col gap-3 sm:flex-row">
              <a href="#order" className="btn">Start your order</a>
              <a href="#fitting" className="btn-line">Come in for a fitting</a>
            </div>
          </div>
        </section>

        {/* GALLERY: re-sorts smoothly with its tags */}
        <section id="gallery" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
            <h2 data-reveal className="font-chunky text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
              The <span className="accent">gallery</span>
            </h2>
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Filter the gallery">
              {KINDS.map((k) => (
                <button key={k} type="button" role="tab" aria-selected={kind === k} onClick={() => pickKind(k)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${kind === k ? 'border-ink bg-ink text-cream' : 'border-line bg-white hover:border-ink'}`}>
                  {k}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-4 max-w-md text-muted">Outfits we've sewn for our customers. Tap any photo to see it in full.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {shown.map((w, i) => (
              <figure key={w.name} style={{viewTransitionName: `look-${w.name}`} as React.CSSProperties} className={i === 0 ? 'col-span-2 md:row-span-2' : i === shown.length - 1 && shown.length % 2 === 0 ? 'col-span-2 md:col-span-1' : ''}>
                <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-[22px]" aria-label={`View ${w.title} in full`}>
                  <img {...img(w.name)} sizes="(min-width:768px) 400px, 50vw" alt={w.title} loading="lazy" className={`w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] ${i === 0 ? 'aspect-[4/5] md:aspect-[4/4.7]' : i === shown.length - 1 && shown.length % 2 === 0 ? 'aspect-[4/5] sm:aspect-[16/10] md:aspect-[4/5]' : 'aspect-[4/5]'}`} />
                  <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1.5 text-xs font-bold backdrop-blur">{w.kind}</span>
                </button>
                <figcaption className="mt-3 flex items-center justify-between gap-2 px-1">
                  <b className="font-chunky text-[15px] font-semibold sm:text-base">{w.title}</b>
                  <span className="text-xs text-muted">No. {String(WORK.indexOf(w) + 1).padStart(2, '0')}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {open !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={shown[open].title}
            className="fixed inset-0 z-[60] flex flex-col bg-[#0d0a08] text-cream"
            onClick={() => setOpen(null)}
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX === null) return
              const dx = e.changedTouches[0].clientX - touchX
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
              setTouchX(null)
            }}
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-8">
              <span className="text-sm text-cream/70">{open + 1} / {shown.length}</span>
              <button type="button" onClick={() => setOpen(null)} className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-2xl hover:bg-cream/20" aria-label="Close">×</button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
              <img key={shown[open].name} {...img(shown[open].name)} sizes="100vw" alt={shown[open].title} onClick={(e) => e.stopPropagation()} className="pop h-full w-full object-contain" />
              {shown.length > 1 && (
                <>
                  <button type="button" onClick={(e) => { e.stopPropagation(); go(-1) }} className="absolute left-2 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-2xl backdrop-blur hover:bg-black/80 sm:left-6" aria-label="Previous photo">‹</button>
                  <button type="button" onClick={(e) => { e.stopPropagation(); go(1) }} className="absolute right-2 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-2xl backdrop-blur hover:bg-black/80 sm:right-6" aria-label="Next photo">›</button>
                </>
              )}
            </div>
            <p className="px-4 py-5 text-center font-chunky text-lg font-bold">{shown[open].title}</p>
          </div>
        )}

        {/* BESPOKE: three ways we help */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-8 lg:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <h2 data-reveal className="font-serif text-[clamp(4rem,13vw,10rem)] font-semibold italic leading-[0.85] tracking-[-0.03em] text-gold-deep">
              Bespoke
            </h2>
            <p className="max-w-xs text-muted">Three ways we help you. Every order is sewn for one person.</p>
          </div>
          <div data-reveal-stack className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <a key={s.t} href={s.href} style={{'--i': i} as React.CSSProperties} className="fly-card group flex flex-col rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(26,21,18,.4)]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold-soft text-sm font-bold text-ink">0{i + 1}</span>
                <h3 className="mt-10 font-chunky text-[26px] font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold">
                  {s.cta} <span className="transition group-hover:translate-x-1">→</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 data-reveal className="font-chunky text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              How ordering <span className="accent">works</span>
            </h2>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.t} data-reveal style={d(i * 100)} className="grid grid-cols-[64px_1fr] gap-4 border-b border-line py-6 first:pt-0">
                  <span className="font-chunky text-4xl font-semibold text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <b className="block font-chunky text-xl font-semibold">{s.t}</b>
                    <span className="mt-1 block leading-relaxed text-muted">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ORDER */}
        <section id="order" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="kicker">Start your order</p>
            <h2 data-reveal className="mt-4 font-chunky text-5xl font-bold tracking-[-0.03em] sm:text-6xl">
              Tell us what you'd <span className="accent">love</span>
            </h2>
            <p className="mt-4 text-muted">It takes about a minute. Your order goes straight to our WhatsApp, and we reply with your price and date.</p>
          </div>
          <div data-reveal className="mt-10">
            <OrderForm />
          </div>
        </section>

        {/* MEASURING GUIDE */}
        <section id="measure" className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-8">
          <div className="rounded-[36px] bg-card p-5 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-6 px-2 pt-2">
              <div className="max-w-2xl">
                <p className="kicker !bg-cream">Measuring guide</p>
                <h2 data-reveal className="mt-4 font-chunky text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                  How to take your <span className="accent">measurements</span>
                </h2>
                <p className="mt-3 text-muted">We'll tell you on WhatsApp which measurements we need for your style. Find each one below and follow the steps.</p>
              </div>
              <ul className="grid gap-1.5 text-sm font-semibold">
                {['Use a measuring tape', 'Wear light, fitted clothing', 'Snug, not tight', 'Ask someone to help you'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-[11px] text-gold-soft">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="mt-8">
              <MeasureGuide />
            </div>
          </div>
        </section>

        {/* FITTING */}
        <section id="fitting" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-20 sm:px-8 lg:pt-24">
          <div className="max-w-2xl">
            <p className="kicker">Fitting</p>
            <h2 data-reveal className="mt-4 font-chunky text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Get measured or <span className="accent">fitted</span>
            </h2>
            <p className="mt-3 text-muted">Ask for a time at the shop, or measure from home with us on a WhatsApp video call.</p>
          </div>
          <div data-reveal className="mt-8 grid gap-4 md:grid-cols-[1.25fr_1fr]">
            <BookFitting />
            <VideoMeasure photo={img('lace-sunglasses')} />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto grid max-w-7xl scroll-mt-28 gap-10 px-4 py-20 sm:px-8 md:grid-cols-[1fr_1.5fr] lg:py-24">
          <div>
            <p className="kicker">FAQ</p>
            <h2 data-reveal className="mt-4 font-chunky text-5xl font-bold tracking-[-0.03em]">
              Questions before you <span className="accent">order?</span>
            </h2>
            <p className="mt-4 max-w-xs text-muted">Fabrics, payment, delivery and how long sewing takes. Still unsure? Use the WhatsApp button at the bottom of your screen.</p>

          </div>
          <div data-reveal>
            <Faq />
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-16 sm:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                kick: 'Visit the shop',
                title: 'Come in for your fitting',
                text: `${ADDRESS}. Open ${HOURS}.`,
                extra: null,
                cta: 'Get directions',
                href: MAP,
              },
              {
                kick: 'Follow us',
                title: 'See new pieces first',
                text: `We post new outfits on Instagram, TikTok and Facebook. Find us as @${HANDLE} everywhere.`,
                extra: <Socials className="text-ink" />,
                cta: 'Message us',
                href: hello,
              },
            ].map((c, i) => (
              <div key={c.kick} data-reveal style={d(i * 120)} className="flex flex-col rounded-[28px] bg-white p-7 sm:p-10">
                <p className="kicker">{c.kick}</p>
                <h2 className="mt-4 font-chunky text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{c.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{c.text}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 [&:not(:first-child)]:mt-8">
                  {c.extra ?? <span />}
                  <a href={c.href} target="_blank" rel="noopener" className="btn">{c.cta} →</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="overflow-hidden bg-ink text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 pt-14 sm:px-8">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold" aria-label="Footer">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-gold-soft">{label}</a>
            ))}
          </nav>
          <Socials className="text-cream" />
        </div>
        <p aria-hidden="true" className="mt-10 select-none whitespace-nowrap text-center font-serif text-[30vw] font-semibold leading-[0.78] tracking-[0.02em] text-gold">
          O.S.Y
        </p>
        <p className="mt-4 text-center font-serif text-[clamp(1.6rem,4vw,3rem)] font-semibold italic text-gold-soft">Elegance Redefined</p>
        <p className="mt-10 border-t border-cream/15 py-5 text-center text-xs text-cream/50">
          Made-to-measure womenswear · Open {HOURS} · © {new Date().getFullYear()} O.S.Y Fashion Home · Website by{' '}
          <a href="https://ferasstudio.vercel.app/websites" className="font-semibold text-gold-soft hover:underline">Fera's Studio</a>
        </p>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-xl shadow-black/25">
        <WaIcon className="h-7 w-7" />
      </a>
    </>
  )
}
