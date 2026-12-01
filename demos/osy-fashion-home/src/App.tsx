import {useEffect, useRef, useState} from 'react'
import {flushSync} from 'react-dom'
import {OrderForm} from './OrderForm'
import {MeasureGuide} from './guide'
import {BookFitting, Faq, VideoMeasure} from './extras'
import {ADDRESS, DemoBanner, HOURS, Logo, MAP, TIKTOK, Watermark, WhatsAppIcon, img, waLink} from './parts'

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
const WORK: {name: string; title: string; kind: Kind; ratio: string}[] = [
  {name: 'ankara-fringe', title: 'Ankara fringe gown', kind: 'Gowns & dresses', ratio: 'aspect-[3/4]'},
  {name: 'lace-mirror', title: 'Lace shift dress', kind: 'Gowns & dresses', ratio: 'aspect-[4/5]'},
  {name: 'kaftan', title: 'Stoned kaftan', kind: 'Kaftans', ratio: 'aspect-[1/1]'},
  {name: 'gele', title: 'Lace blouse & wrapper', kind: 'Lace sets', ratio: 'aspect-[4/5]'},
  {name: 'bodycon', title: 'White bodycon', kind: 'Gowns & dresses', ratio: 'aspect-[3/4]'},
  {name: 'lace-sunglasses', title: 'Lace shirt dress', kind: 'Gowns & dresses', ratio: 'aspect-[1/1]'},
]
const KINDS = ['All', 'Gowns & dresses', 'Kaftans', 'Lace sets'] as const

const STRIP = [
  {name: 'ankara-fringe', title: 'Ankara fringe gown', tag: 'Owambe'},
  {name: 'lace-mirror', title: 'Lace shift dress', tag: 'Birthday'},
  {name: 'kaftan', title: 'Stoned kaftan', tag: 'Kaftan'},
  {name: 'gele', title: 'Lace blouse & wrapper', tag: 'Owambe'},
  {name: 'bodycon', title: 'White bodycon', tag: 'Office'},
  {name: 'lace-sunglasses', title: 'Lace shirt dress', tag: 'Casual'},
]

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

/** A row of photos you can drag sideways (mouse or touch). */
function DragStrip({items, onOpen}: {items: typeof STRIP; onOpen: (name: string) => void}) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({down: false, x: 0, left: 0, moved: false})
  const [hint, setHint] = useState(true)
  return (
    <div className="relative">
      <div
        ref={ref}
        className="flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] active:cursor-grabbing sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return
          drag.current = {down: true, x: e.clientX, left: ref.current!.scrollLeft, moved: false}
          ref.current!.style.scrollSnapType = 'none'
        }}
        onPointerMove={(e) => {
          if (!drag.current.down) return
          const dx = e.clientX - drag.current.x
          if (Math.abs(dx) > 4) drag.current.moved = true
          ref.current!.scrollLeft = drag.current.left - dx
        }}
        onPointerUp={() => {
          drag.current.down = false
          if (ref.current) ref.current.style.scrollSnapType = ''
        }}
        onPointerLeave={() => {
          drag.current.down = false
          if (ref.current) ref.current.style.scrollSnapType = ''
        }}
        onScroll={() => hint && setHint(false)}
      >
        {items.map((p, i) => (
          <button
            key={p.name}
            type="button"
            style={d(150 + i * 90)}
            onClick={() => !drag.current.moved && onOpen(p.name)}
            className="rise group w-[72vw] max-w-[340px] shrink-0 snap-start text-left sm:w-[300px]"
            aria-label={`View ${p.title} in full`}
          >
            <span className="block overflow-hidden rounded-[24px]">
              <img {...img(p.name)} sizes="340px" alt={p.title} draggable={false} className="aspect-[3/4] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
            </span>
            <span className="mt-3 flex items-center justify-between px-1 text-sm">
              <b className="font-chunky text-base font-semibold">{p.title}</b>
              <span className="rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-muted">{p.tag}</span>
            </span>
          </button>
        ))}
      </div>
      {hint && (
        <span className="pointer-events-none absolute right-6 top-1/3 hidden h-20 w-20 place-items-center rounded-full bg-ink text-xs font-bold uppercase tracking-[0.14em] text-gold-soft md:grid">
          Drag
        </span>
      )}
    </div>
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
  // keep the active tab in view on the phone nav
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(`[data-chip="${active}"]`)
    const row = chip?.parentElement
    if (chip && row) row.scrollTo({left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth'})
  }, [active])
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
          <a href={hello} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-gold px-3.5 py-3 text-sm font-bold text-ink transition hover:bg-gold-soft sm:px-5">
            <WaIcon /> <span className="hidden sm:inline">Chat on WhatsApp</span>
          </a>
        </div>
        <nav className="relative flex gap-2 overflow-x-auto px-4 pb-3 text-sm font-semibold [scrollbar-width:none] lg:hidden" aria-label="Sections">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} data-chip={href} aria-current={active === href ? 'location' : undefined} className={`shrink-0 rounded-full px-4 py-2 transition ${active === href ? 'bg-ink text-cream' : 'bg-white'}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="font-sans">
        {/* HERO: one clean sheet, photos that open into pills inside the headline */}
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-8 lg:pt-16">
          <p className="rise text-sm font-semibold text-muted">Made-to-measure womenswear</p>
          <h1 style={d(100)} className="rise mt-5 max-w-[15ch] font-chunky text-[clamp(2.9rem,8vw,7.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Made to measure, sewn to be{' '}
            <span className="whitespace-nowrap">
              <span className="accent">seen.</span>
              <Pill name="lace-mirror" d={700} />
              <Pill name="ankara-fringe" d={950} className="hidden sm:inline-block" />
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

        {/* DRAG STRIP: recent pieces */}
        <section className="mt-12 lg:mt-16" aria-label="Recent pieces">
          <DragStrip
            items={STRIP}
            onOpen={(name) => {
              const i = WORK.findIndex((w) => w.name === name)
              setKind('All')
              if (i >= 0) setOpen(i)
            }}
          />
        </section>

        {/* SERVICES: cards slide out from behind a giant word */}
        <section className="mx-auto mt-24 max-w-7xl overflow-hidden px-4 sm:px-8 lg:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-[18ch] font-chunky text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Three ways we <span className="accent">help</span>
            </h2>
            <p className="max-w-xs text-muted">Pick what suits you. Every order is sewn for one person.</p>
          </div>
          <div data-reveal-stack className="relative mt-8">
            <p aria-hidden="true" className="pointer-events-none select-none text-center font-serif text-[24vw] font-semibold italic leading-[0.8] tracking-[-0.03em] text-gold lg:text-[19rem]">
              Bespoke
            </p>
            <div className="relative -mt-[4.5vw] grid gap-4 md:grid-cols-3 lg:-mt-14">
              {SERVICES.map((s, i) => (
                <a key={s.t} href={s.href} style={{'--i': i} as React.CSSProperties} className="fly-card group flex flex-col rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-35px_rgba(26,21,18,.45)]">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-sm font-bold text-ink">0{i + 1}</span>
                  <h3 className="mt-10 font-chunky text-[26px] font-semibold tracking-tight">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold">
                    {s.cta} <span className="transition group-hover:translate-x-1">→</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY: re-sorts smoothly with its tags */}
        <section id="gallery" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-24 sm:px-8 lg:py-32">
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
            <p className="mt-4 max-w-xs text-muted">Fabrics, payment, delivery and how long sewing takes. Still unsure? Ask us anything on WhatsApp.</p>
            <a href={hello} target="_blank" rel="noopener" className="btn mt-6">
              <WaIcon /> Ask a question
            </a>
          </div>
          <div data-reveal>
            <Faq />
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-16 sm:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div data-reveal className="rounded-[28px] bg-gold-soft p-7 sm:p-10">
              <p className="kicker !bg-cream">Visit the shop</p>
              <h2 className="mt-4 font-chunky text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Come in for your fitting</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{ADDRESS}.</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-dashed border-ink/25 pt-5">
                <span className="font-bold">Open {HOURS}</span>
                <a href={MAP} target="_blank" rel="noopener" className="btn">Get directions</a>
              </div>
            </div>
            <div data-reveal style={d(120)} className="flex flex-col rounded-[28px] bg-white p-7 sm:p-10">
              <p className="kicker">Talk to us</p>
              <h2 className="mt-4 font-chunky text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Chat with us on WhatsApp</h2>
              <p className="mt-4 text-muted">Send your style, ask about fabrics or check on your order. We reply on WhatsApp.</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href={hello} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-gold px-6 py-4 font-bold text-ink transition hover:bg-gold-soft">
                  <WaIcon /> Chat on WhatsApp
                </a>
                <a href={TIKTOK} target="_blank" rel="noopener" className="btn-line">TikTok @osyfashionhome</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-16 sm:px-8 md:grid-cols-[1fr_auto]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 font-serif text-2xl font-semibold italic text-gold">Elegance Redefined</p>
            <p className="mt-2 max-w-sm text-sm text-cream/70">Made-to-measure womenswear · Open {HOURS}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm font-semibold sm:grid-cols-3" aria-label="Footer">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-gold-soft">{label}</a>
            ))}
          </nav>
        </div>
        <p aria-hidden="true" className="mt-10 select-none whitespace-nowrap text-center font-serif text-[30vw] font-semibold leading-[0.78] tracking-[0.02em] text-gold">
          O.S.Y
        </p>
        <p className="border-t border-cream/15 py-5 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} O.S.Y Fashion Home · Website by{' '}
          <a href="https://ferasportfolio.vercel.app" className="font-semibold text-gold-soft hover:underline">Fera's Studio</a>
        </p>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-xl shadow-black/25">
        <WaIcon className="h-7 w-7" />
      </a>
    </>
  )
}
