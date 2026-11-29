import {useEffect, useState} from 'react'
import {Tape} from './Tape'
import {OrderForm} from './OrderForm'
import {Badge, Sparkle, TextRibbon} from './fun'
import {BookFitting, Faq, VideoMeasure} from './extras'
import {DemoBanner, Logo, TIKTOK, Watermark, WhatsAppIcon, img, waLink} from './parts'

const NAV = [
  ['#top', 'Home'],
  ['#work', 'Our work'],
  ['#how', 'How it works'],
  ['#order', 'Order'],
  ['#faq', 'FAQ'],
  ['#visit', 'Visit'],
] as const

const STEPS = [
  {t: 'Send your style', d: 'A picture you love, or one of our looks.', c: 'bg-pine'},
  {t: 'Get measured', d: 'Add your measurements, book a fitting, or measure with us on video.', c: 'bg-sky'},
  {t: 'We confirm and sew', d: 'We agree your price and date on WhatsApp, then get to work.', c: 'bg-leaf'},
  {t: 'Pick up your outfit', d: 'Collect it from the shop, or ask us about delivery.', c: 'bg-orange'},
]

const hello = waLink('Hello O.S.Y Fashion Home! I would like to make an outfit.')

const OCCASIONS = [
  {t: 'Weddings & owambe', d: 'Lace sets and outfits for the big day.', image: 'gele', bg: 'bg-blush'},
  {t: 'Birthdays', d: 'Stand out on your special day.', image: 'lace-mirror', bg: 'bg-linen'},
  {t: 'Church & Sunday best', d: 'Elegant outfits for Sunday service.', image: 'kaftan', bg: 'bg-sky-soft'},
  {t: 'Work & everyday', d: 'Smart outfits for work and every day.', image: 'bodycon', bg: 'bg-leaf-soft'},
  {t: 'Parties & hangouts', d: 'Bold, colourful styles for going out.', image: 'ankara-fringe', bg: 'bg-blush'},
]

const WHY = [
  {n: '01', t: 'Sewn to your measurements', d: 'Every outfit is cut to your exact measurements, so it fits properly.', c: 'bg-pine text-white', r: '-rotate-3'},
  {n: '02', t: 'Bring your own fabric', d: 'Already have your fabric? Bring it in, or ask us to help you choose one.', c: 'bg-orange text-white', r: 'rotate-2', photo: 'adire-shop'},
  {n: '03', t: 'Sew any style you love', d: "Send us a picture of a style you like, and we'll sew it for you.", c: 'bg-sky text-white', r: '-rotate-1'},
  {n: '04', t: 'Order on WhatsApp', d: "Send us your style on WhatsApp. We'll confirm the price and date with you.", c: 'bg-gold-soft text-ink', r: 'rotate-3'},
]

const WORK = [
  {name: 'gele', look: 'Lace and gele', note: 'Lace & gele', r: '-rotate-2'},
  {name: 'kaftan', look: 'The white kaftan', note: 'The white kaftan', r: 'rotate-2'},
  {name: 'lace-mirror', look: 'Colour-pop lace', note: 'Colour-pop lace', r: '-rotate-1'},
  {name: 'bodycon', look: 'The sweetheart bodycon', note: 'The sweetheart', r: 'rotate-1'},
  {name: 'ankara-fringe', look: 'Ankara with fringe', note: 'Ankara & fringe', r: '-rotate-2'},
  {name: 'adire-shop', look: 'Adire two-piece', note: 'Adire two-piece', r: 'rotate-2'},
]

export default function App() {
  const [look, setLook] = useState('')

  // reveal sections as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
      {threshold: 0.15, rootMargin: '0px 0px -40px 0px'},
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  const want = (l: string) => {
    setLook(l)
    document.getElementById('order')?.scrollIntoView({behavior: 'smooth'})
  }

  return (
    <>
      <Watermark />
      <DemoBanner />

      <main id="top" className="font-sans">
        {/* HERO */}
        <section className="relative px-3 pt-3">
          <div className="relative overflow-hidden rounded-[40px] bg-pine pb-36 sm:pb-44">
            <Sparkle className="twinkle absolute left-[8%] top-[42%] h-8 w-8 opacity-90" />
            <Sparkle className="twinkle absolute right-[30%] top-[18%] h-5 w-5 [--d:800ms]" color="#fff" />
            <Sparkle className="twinkle absolute bottom-[30%] right-[8%] h-10 w-10 [--d:1500ms]" />
            <Badge className="pop absolute bottom-40 right-[9%] z-10 hidden h-32 w-32 lg:block xl:right-[13%]" />

            {/* floating nav */}
            <header className="relative z-30 mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-5 sm:px-6">
              <a href="#top" className="px-1" aria-label="O.S.Y Fashion Home, home">
                <Logo tone="light" />
              </a>
              <nav className="hidden items-center gap-1 rounded-full bg-white/95 p-1.5 text-sm font-semibold text-ink shadow-sm md:flex">
                {NAV.map(([href, label]) => (
                  <a key={href} href={href} className={`rounded-full px-4 py-2 ${href === '#top' ? 'bg-pine text-white' : 'hover:bg-blush'}`}>
                    {label}
                  </a>
                ))}
              </nav>
              <a href={hello} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-gold-soft px-4 py-2.5 text-sm font-bold text-ink shadow-sm hover:bg-white">
                <WhatsAppIcon className="h-4 w-4" /> <span className="hidden sm:inline">Chat with us</span>
              </a>
            </header>
            <nav className="relative z-30 mt-4 flex gap-2 overflow-x-auto px-4 text-sm font-semibold [scrollbar-width:none] md:hidden" aria-label="Sections">
              {NAV.map(([href, label]) => (
                <a key={href} href={href} className={`shrink-0 rounded-full px-4 py-2 ${href === '#top' ? 'bg-white text-pine' : 'bg-white/15 text-white'}`}>
                  {label}
                </a>
              ))}
            </nav>

            <div className="relative mx-auto max-w-6xl px-5 pt-14 text-center sm:pt-20">
              {/* stickers around the headline (desktop) */}
              <img {...img('gele')} sizes="220px" alt="" className="sticker bob absolute left-0 top-10 hidden w-44 [--r:-8deg] lg:block xl:-left-6 xl:w-52" />
              <img {...img('bodycon')} sizes="220px" alt="" className="sticker bob absolute right-0 top-4 hidden w-44 [--r:7deg] [animation-delay:-2s] lg:block xl:-right-4 xl:w-52" />
              <img {...img('lace-sunglasses')} sizes="180px" alt="" className="sticker bob absolute bottom-[-110px] left-[12%] hidden w-36 [--r:6deg] [animation-delay:-1s] lg:block" />

              <p className="rise inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white">Custom tailoring · Elegance Redefined</p>
              <h1 style={{'--d': '120ms'} as React.CSSProperties} className="rise mx-auto mt-6 max-w-3xl font-chunky text-[3.3rem] font-extrabold leading-[0.92] tracking-[-0.03em] text-white sm:text-[5.5rem]">
                Outfits sewn to <span className="text-gold-soft">your measure</span>
              </h1>
              <p style={{'--d': '260ms'} as React.CSSProperties} className="rise mx-auto mt-6 max-w-lg text-lg text-white/85">
                Send us the style you love, add your measurements, and we'll sew it just for you. For weddings, birthdays, Sundays and every day.
              </p>
              <div style={{'--d': '380ms'} as React.CSSProperties} className="rise mt-9 flex flex-wrap justify-center gap-3">
                <a href="#order" className="wiggle rounded-full bg-gold-soft px-8 py-4 font-bold text-ink shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-white">
                  Send your style
                </a>
                <a href="#work" className="rounded-full border-2 border-white/70 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-pine">
                  See our work
                </a>
              </div>

              {/* stickers row (mobile) */}
              <div className="mt-12 flex justify-center gap-3 lg:hidden">
                <img {...img('gele')} sizes="120px" alt="" className="sticker w-24 -rotate-6" />
                <img {...img('lace-sunglasses')} sizes="120px" alt="" className="sticker mt-6 w-24 rotate-3" />
                <img {...img('bodycon')} sizes="120px" alt="" className="sticker w-24 rotate-6" />
              </div>
            </div>
          </div>

          {/* crossing ribbons */}
          <div className="pointer-events-none relative z-20 -mb-10 -mt-28 sm:-mb-24 sm:-mt-36">
            <TextRibbon
              d="M-40 120 C 200 20 420 220 700 120 S 1100 20 1260 110"
              viewBox="0 0 1200 220"
              phrase="SEND YOUR STYLE ✦ WE SEW IT ✦ YOU SLAY"
              className="w-[180%] max-w-none -translate-x-[20%] sm:w-full sm:translate-x-0"
            />
            <Tape d="M-40 40 C 300 200 600 0 900 150 S 1150 90 1260 60" viewBox="0 0 1200 220" width={36} className="absolute inset-0 w-[180%] max-w-none -translate-x-[20%] opacity-95 sm:w-full sm:translate-x-0" />
          </div>
        </section>

        {/* OCCASIONS */}
        <section className="relative z-30 mx-auto max-w-6xl px-5 pt-6">
          <div data-reveal className="flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:none]">
            {OCCASIONS.map((o, i) => (
              <a key={o.t} href="#order" style={{'--d': `${i * 80}ms`} as React.CSSProperties} className={`rise flex min-w-[260px] snap-start items-center gap-4 rounded-[26px] ${o.bg} p-3 pr-5 transition hover:-translate-y-1`}>
                <img {...img(o.image)} sizes="90px" alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
                <span>
                  <span className="block font-chunky text-lg font-extrabold leading-tight text-ink">{o.t}</span>
                  <span className="mt-1 block text-sm text-muted">{o.d}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* WHY */}
        <section id="why" className="relative scroll-mt-6 overflow-hidden py-24">
          <Sparkle className="absolute left-[10%] top-16 h-10 w-10" color="#f26b1d" />
          <Sparkle className="absolute right-[12%] top-28 h-7 w-7" color="#2f6fe0" />
          <div className="mx-auto max-w-6xl px-5">
            <p className="mx-auto w-fit rounded-full bg-blush px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-pine">Why O.S.Y</p>
            <h2 data-reveal className="mx-auto mt-5 max-w-2xl text-center font-chunky text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] text-ink sm:text-6xl">
              Made for you, down to the last <span className="text-pine">stitch</span>
            </h2>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY.map((w, i) => (
                <div key={w.n} data-reveal style={{'--d': `${i * 110}ms`} as React.CSSProperties} className={`relative flex min-h-[300px] flex-col rounded-[30px] p-7 ${w.c} ${w.r} shadow-[0_24px_40px_-24px_rgba(42,31,45,.55)] transition hover:rotate-0`}>
                  <span className="w-fit rounded-full border-2 border-current px-3 py-0.5 text-sm font-bold opacity-80">{w.n}</span>
                  <h3 className="mt-6 font-chunky text-3xl font-extrabold leading-[1] tracking-tight">{w.t}</h3>
                  {w.photo && <img {...img(w.photo)} sizes="160px" alt="" loading="lazy" className="sticker my-4 h-32 w-28 rotate-6 self-end object-cover" />}
                  <p className="mt-auto pt-6 text-[15px] leading-relaxed opacity-90">{w.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="scroll-mt-6 pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mx-auto w-fit rounded-full bg-sky-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky">How it works</p>
            <h2 data-reveal className="mx-auto mt-5 max-w-2xl text-center font-chunky text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-6xl">
              From your picture to your <span className="text-pine">wardrobe</span>
            </h2>
            <div className="relative mt-16">
              <Tape d="M0 30 H1200" viewBox="0 0 1200 60" width={40} step={40} className="absolute left-0 right-0 top-6 hidden w-full md:block" />
              <ol className="relative grid gap-8 md:grid-cols-4">
                {STEPS.map((st, i) => (
                  <li key={st.t} data-reveal style={{'--d': `${i * 150}ms`} as React.CSSProperties} className="flex gap-4 md:block md:text-center">
                    <span className={`wiggle grid h-16 w-16 shrink-0 place-items-center rounded-full border-[5px] border-white font-chunky text-2xl font-extrabold text-white shadow-lg md:mx-auto ${st.c}`}>{i + 1}</span>
                    <span>
                      <span className="block font-chunky text-2xl font-extrabold tracking-tight md:mt-5">{st.t}</span>
                      <span className="mt-2 block text-muted md:mx-auto md:max-w-[15rem]">{st.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* OUR WORK */}
        <section id="work" className="relative scroll-mt-6 overflow-hidden bg-linen py-24">
          <TextRibbon d="M-40 60 C 300 120 700 0 1260 70" viewBox="0 0 1200 130" phrase="PIECES WE'VE SEWN ✦ REAL CLIENTS ✦ REAL FITS" color="#c2185b" text="#ffffff" width={38} className="pointer-events-none absolute -top-6 left-0 w-[180%] max-w-none sm:w-full" />
          <div className="mx-auto max-w-6xl px-5 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 data-reveal className="max-w-xl font-chunky text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-6xl">
                Outfits we've <span className="text-pine">made</span>
              </h2>
              <p className="max-w-xs text-muted">See something you love? Tap “I want this” and we'll use it to start your order.</p>
            </div>
            <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8">
              {WORK.map((w, i) => (
                <figure key={w.name} data-reveal style={{'--d': `${(i % 3) * 100}ms`} as React.CSSProperties} className={`${w.r} transition hover:rotate-0`}>
                  <img {...img(w.name)} sizes="(min-width:768px) 360px, 50vw" alt={w.note} loading="lazy" className="sticker aspect-[4/5] w-full object-cover" />
                  <figcaption className="mt-4 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-chunky text-xl font-extrabold tracking-tight">{w.note}</span>
                    <button type="button" onClick={() => want(w.look)} className="wiggle self-start rounded-full bg-gold-soft px-4 py-1.5 text-sm font-bold text-ink transition hover:bg-pine hover:text-white sm:self-auto">
                      I want this
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="px-3 py-3">
          <div data-reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-sky px-6 py-16 text-center text-white sm:px-12">
            <Sparkle className="absolute left-8 top-8 h-8 w-8" />
            <Sparkle className="absolute bottom-10 right-10 h-10 w-10" color="#fff" />
            <img {...img('lace-mirror')} sizes="120px" alt="A returning client" loading="lazy" className="mx-auto h-24 w-24 rounded-full border-4 border-gold-soft object-cover object-top" />
            <p className="mx-auto mt-6 max-w-2xl font-chunky text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">“Thank you for always coming back, ma'am.”</p>
            <p className="mt-4 text-white/80">Our message to a client who keeps coming back ♡</p>
          </div>
        </section>

        {/* ORDER */}
        <section id="order" className="scroll-mt-6 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center">
              <p className="mx-auto w-fit rounded-full bg-gold-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ink">Start your order</p>
              <h2 data-reveal className="mx-auto mt-5 max-w-2xl font-chunky text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-6xl">
                Tell us what you'd <span className="text-pine">like</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-muted">It takes about a minute. Your order goes straight to our WhatsApp, and we reply with your price and date.</p>
            </div>
            <div data-reveal className="mt-14">
              <OrderForm look={look} setLook={setLook} />
            </div>
          </div>
        </section>

        {/* MEASUREMENT HELP */}
        <section className="px-3 pb-24">
          <div className="mx-auto max-w-6xl rounded-[40px] bg-leaf-soft px-5 py-16 sm:px-10">
            <div className="text-center">
              <p className="mx-auto w-fit rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-leaf">Need help measuring?</p>
              <h2 data-reveal className="mx-auto mt-5 max-w-2xl font-chunky text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-5xl">Let us take your measurements</h2>
            </div>
            <div data-reveal className="mt-12 grid gap-6 md:grid-cols-[1.3fr_1fr]">
              <BookFitting />
              <VideoMeasure />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-6 pb-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_1.5fr]">
            <div>
              <p className="w-fit rounded-full bg-blush px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-pine">FAQ</p>
              <h2 data-reveal className="mt-5 font-chunky text-5xl font-extrabold leading-[0.95] tracking-[-0.03em]">
                Questions? <span className="text-pine">Answered.</span>
              </h2>
              <p className="mt-4 max-w-xs text-muted">Still unsure? Ask us anything on WhatsApp.</p>
              <a href={hello} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 font-bold text-white hover:bg-pine-deep">
                <WhatsAppIcon className="h-4 w-4" /> Ask a question
              </a>
            </div>
            <div data-reveal>
              <Faq />
            </div>
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="scroll-mt-6 px-3 pb-3">
          <div data-reveal className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[40px] bg-gold-soft px-6 py-14 sm:px-12 md:grid-cols-[1fr_1.2fr]">
            <img {...img('adire-shop')} sizes="(min-width:768px) 420px, 90vw" alt="Inside the O.S.Y Fashion Home shop" loading="lazy" className="sticker mx-auto aspect-[4/5] w-full max-w-sm -rotate-3 object-cover" />
            <div>
              <h2 data-reveal className="font-chunky text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] text-ink sm:text-6xl">Come and see us</h2>
              <p className="mt-5 max-w-md text-ink/80">
                Bring your fabric, get measured and talk through your style in person. Our full address and opening hours are coming soon. Until then, message us for directions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={waLink('Hello O.S.Y Fashion Home! Please send me directions to the shop.')} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-pine px-7 py-4 font-bold text-white hover:bg-pine-deep">
                  <WhatsAppIcon className="h-4 w-4" /> Get directions
                </a>
                <a href={TIKTOK} target="_blank" rel="noopener" className="rounded-full border-2 border-ink px-7 py-4 font-bold text-ink hover:bg-ink hover:text-white">
                  TikTok @osyfashionhome
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-3 pb-3">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 rounded-[40px] bg-pine px-6 py-14 text-center text-white">
          <Logo size="lg" tone="light" />
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} O.S.Y Fashion Home · Website by{' '}
            <a href="https://ferasportfolio.vercel.app" className="font-semibold text-gold-soft hover:underline">
              Fera's Studio
            </a>
          </p>
        </div>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-pine text-white shadow-xl shadow-black/25 md:hidden">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
