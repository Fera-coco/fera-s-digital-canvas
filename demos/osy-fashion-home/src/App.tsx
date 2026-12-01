import {useEffect, useState} from 'react'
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

const OCCASIONS = ['Owambe & asoebi', 'Wedding guest', 'Church & Sunday best', 'Office wear', 'Birthdays', 'Bespoke for you']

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

const STEPS = [
  {t: 'Send your style', d: 'Send a picture of the style you want and your event date on WhatsApp.'},
  {t: 'We tell you what we need', d: 'We confirm your price and date, and tell you which measurements to send.'},
  {t: 'Send your measurements', d: 'Follow our measuring guide, come to the shop, or measure with us on a video call.'},
  {t: 'We sew, you try it on', d: 'Come in for your fitting, then take your outfit home or ask us about delivery.'},
]

function WaIcon({className = 'h-4 w-4'}: {className?: string}) {
  return <WhatsAppIcon className={className} />
}

export default function App() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>('All')

  // reveal sections as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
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
        {/* HERO */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:pb-20 lg:pt-12">
          <div>
            <p className="kicker rise">Made-to-measure womenswear</p>
            <h1 style={d(120)} className="rise mt-6 font-chunky text-[3.2rem] font-bold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[5.4rem]">
              Outfits sewn to fit you, <span className="accent">beautifully.</span>
            </h1>
            <p style={d(240)} className="rise mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Show us the style you love and tell us your event date. We'll take your measurements, sew it to fit you, and have it ready in time.
            </p>
            <div style={d(360)} className="rise mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#order" className="btn">Start your order</a>
              <a href="#fitting" className="btn-line">Come in for a fitting</a>
            </div>
            <div style={d(480)} className="rise mt-8 flex flex-wrap gap-2 text-[13px] font-semibold">
              {[`Open ${HOURS}`, 'Fittings at the shop', 'Measured on video call'].map((t) => (
                <span key={t} className="rounded-full border-[1.5px] border-ink/15 px-3.5 py-2">{t}</span>
              ))}
            </div>
          </div>

          <div className="grid h-[520px] grid-cols-2 grid-rows-2 gap-3 sm:h-[640px] sm:grid-cols-[1.15fr_0.85fr] sm:gap-3.5">
            <figure style={d(150)} className="pop relative row-span-2 overflow-hidden rounded-[28px]">
              <img {...img('ankara-fringe')} sizes="(min-width:1024px) 380px, 50vw" alt="Ankara fringe gown made by O.S.Y Fashion Home" className="h-full w-full object-cover object-[50%_15%]" />
              <figcaption className="absolute bottom-3 left-3 rounded-[18px] bg-cream/90 px-4 py-3 backdrop-blur">
                <small className="block text-xs font-semibold text-muted">Made by O.S.Y</small>
                <b className="font-chunky text-[15px] sm:text-base">Ankara fringe gown</b>
              </figcaption>
            </figure>
            <figure style={d(300)} className="pop overflow-hidden rounded-[28px]">
              <img {...img('bodycon')} sizes="280px" alt="White bodycon dress on a mannequin in the O.S.Y shop" className="h-full w-full object-cover object-top" />
            </figure>
            <a href="#fitting" style={d(450)} className="pop flex flex-col justify-between rounded-[28px] bg-gold p-3.5 text-ink transition hover:-translate-y-1 sm:p-5">
              <div className="flex items-center justify-center gap-3 rounded-[18px] bg-ink p-2 sm:justify-start">
                <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-[12px] sm:h-28 sm:w-20">
                  <img {...img('lace-sunglasses')} sizes="80px" alt="" className="h-full w-full object-cover object-[50%_20%]" />
                  <span className="absolute left-1.5 top-1.5 h-2 w-2 animate-pulse rounded-full bg-[#e0453a]" />
                  <span className="measure absolute inset-x-1.5 top-[56%] h-1.5 rounded-sm bg-gold-soft [background-image:repeating-linear-gradient(90deg,#1a1512_0_1px,transparent_1px_5px)]" />
                </div>
                <div className="hidden text-xs text-cream sm:block">
                  <b className="block font-chunky text-[15px] text-gold-soft">Video fitting</b>Live with O.S.Y
                  <div className="mt-2 flex flex-wrap gap-1">
                    {['Bust', 'Waist', 'Hips', 'Length'].map((t, i) => (
                      <span key={t} className={`rounded-full px-2 py-0.5 text-[11px] ${i === 1 ? 'bg-gold font-bold text-ink' : 'bg-ink-2'}`}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="font-chunky text-base font-bold leading-[1.08] tracking-tight sm:text-[26px]">Can't come in? We'll measure you on video.</p>
            </a>
          </div>
        </section>

        {/* OCCASIONS BAND */}
        <div className="scallop" aria-hidden="true" />
        <div className="overflow-hidden bg-ink py-4 text-cream" aria-label="What we sew for">
          <div className="marquee flex w-max gap-10 font-chunky text-lg font-semibold">
            {[...OCCASIONS, ...OCCASIONS].map((o, i) => (
              <span key={i} className="flex items-center gap-3 whitespace-nowrap">
                <span className="h-2.5 w-2.5 rotate-45 bg-gold" /> {o}
              </span>
            ))}
          </div>
        </div>

        {/* GALLERY */}
        <section id="gallery" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">The gallery</p>
              <h2 data-reveal className="mt-4 font-chunky text-5xl font-bold tracking-[-0.03em] sm:text-6xl">
                Pieces we've <span className="accent">made</span>
              </h2>
            </div>
            <p className="max-w-xs text-muted">Outfits we've sewn for our customers. Have a style in mind? Send us a picture and we'll make it for you.</p>
          </div>
          <div className="mt-7 flex gap-2 overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Filter the gallery">
            {KINDS.map((k) => (
              <button key={k} type="button" role="tab" aria-selected={kind === k} onClick={() => setKind(k)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${kind === k ? 'bg-ink text-cream' : 'bg-white hover:bg-card'}`}>
                {k}
              </button>
            ))}
          </div>
          <div className="mt-8 columns-2 gap-3 sm:gap-5 md:columns-3">
            {shown.map((w, i) => (
              <figure key={w.name} data-reveal style={d((i % 3) * 100)} className="mb-3 break-inside-avoid rounded-[24px] bg-white p-2 sm:mb-5">
                <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-[18px]" aria-label={`View ${w.title} in full`}>
                  <img {...img(w.name)} sizes="(min-width:768px) 400px, 50vw" alt={w.title} loading="lazy" className={`w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] ${w.ratio}`} />
                  <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-cream/90 text-ink shadow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
                  </span>
                </button>
                <figcaption className="px-2 pb-1.5 pt-3">
                  <b className="font-chunky text-[15px] sm:text-base">{w.title}</b>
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
          <div className="rounded-[36px] bg-ink p-7 text-cream sm:p-12 lg:p-14">
            <h2 data-reveal className="font-chunky text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
              How ordering <span className="accent">works</span>
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.t} data-reveal style={d(i * 120)} className="rounded-[24px] bg-ink-2 p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-bold text-ink">{i + 1}</span>
                  <h3 className="mt-6 font-chunky text-[22px] font-bold">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-[#bfb3a5]">{s.d}</p>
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

      <footer className="bg-ink text-cream">
        <div className="scallop rotate-180" aria-hidden="true" />
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center">
          <Logo size="lg" tone="light" />
          <p className="-mt-1 font-serif text-2xl font-semibold italic text-gold">Elegance Redefined</p>
          <p className="max-w-md text-sm text-cream/70">Made-to-measure womenswear · Open {HOURS}</p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold" aria-label="Footer">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-gold-soft">{label}</a>
            ))}
          </nav>
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} O.S.Y Fashion Home · Website by{' '}
            <a href="https://ferasportfolio.vercel.app" className="font-semibold text-gold-soft hover:underline">Fera's Studio</a>
          </p>
        </div>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-xl shadow-black/25">
        <WaIcon className="h-7 w-7" />
      </a>
    </>
  )
}
