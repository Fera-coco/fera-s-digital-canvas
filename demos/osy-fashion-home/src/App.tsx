import {useState} from 'react'
import {Tape, TapeBit} from './Tape'
import {OrderForm} from './OrderForm'
import {AnkaraBand, CutLine, PatternPiece, Pin, Squiggle, WovenLabel} from './craft'
import {DemoBanner, Logo, TIKTOK, Watermark, WhatsAppIcon, img, waLink} from './parts'

const hello = waLink('Hello O.S.Y Fashion Home! I would like to make an outfit.')

const WORK = [
  {name: 'lace-mirror', look: 'Colour-pop lace', note: 'she keeps coming back ♡', pin: '#6e2635', tilt: '-rotate-3'},
  {name: 'ankara-fringe', look: 'Ankara with fringe', note: 'ankara + fringe', pin: '#2f5d5a', tilt: 'rotate-2'},
  {name: 'gele', look: 'Lace and gele', note: 'party ready', pin: '#c99a2e', tilt: '-rotate-1'},
  {name: 'kaftan', look: 'The white kaftan', note: 'the white kaftan', pin: '#2f5d5a', tilt: 'rotate-3'},
  {name: 'lace-sunglasses', look: 'Colour-pop lace', note: 'another happy client', pin: '#6e2635', tilt: '-rotate-2'},
  {name: 'bodycon', look: 'The sweetheart bodycon', note: 'the sweetheart', pin: '#c99a2e', tilt: 'rotate-1'},
]

const TAGS = [
  {t: 'Send a style', d: 'Seen a style you love online or at a party? Send us the picture and we sew it in your fabric.', c: 'bg-kraft'},
  {t: 'Bring your fabric', d: 'Already bought your fabric? Bring it in or send it over and tell us how you want it made.', c: 'bg-[#e9d9c0]'},
  {t: 'Come for a fitting', d: 'Not sure of your measurements? Visit the shop, or let us guide you on a quick video call.', c: 'bg-[#dcc6b8]'},
]

const STEPS = [
  {t: 'Send your style', d: 'A picture you love, or one of our looks.'},
  {t: 'Measurements', d: 'Write them in, visit the shop, or measure with us on a video call.'},
  {t: 'We sew', d: 'We confirm your price and date on WhatsApp, then get to work.'},
  {t: 'Wear it', d: 'Pick it up from the shop, or ask us about delivery.'},
]

export default function App() {
  const [look, setLook] = useState('')
  const want = (l: string) => {
    setLook(l)
    document.getElementById('order')?.scrollIntoView({behavior: 'smooth'})
  }

  return (
    <>
      <Watermark />
      <DemoBanner />

      <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" aria-label="O.S.Y Fashion Home, back to top">
            <Logo />
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-espresso/70 md:flex">
            <a href="#work" className="hover:text-wine">Our work</a>
            <a href="#how" className="hover:text-wine">How it works</a>
            <a href="#order" className="hover:text-wine">Order</a>
            <a href="#shop" className="hover:text-wine">The shop</a>
          </nav>
          <a href={hello} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-wine px-4 py-2 text-sm font-semibold text-cream transition hover:bg-wine-soft">
            <WhatsAppIcon className="h-4 w-4" /> <span className="hidden sm:inline">Chat with us</span><span className="sm:hidden">Chat</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO: the cutting table */}
        <section className="grain relative overflow-hidden">
          <Tape
            d="M-40 600 C 200 520 360 700 620 610 S 980 420 1260 520"
            viewBox="0 0 1200 720"
            width={42}
            className="pointer-events-none absolute bottom-0 left-0 w-[170%] max-w-none sm:w-full"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-44 pt-12 lg:grid-cols-[1.1fr_1fr] lg:pb-56 lg:pt-16">
            <div className="relative">
              <p className="hand text-2xl text-wine">Hello, beautiful 👋</p>
              <h1 className="mt-3 font-display text-[3.6rem] font-medium leading-[0.9] tracking-[-0.01em] sm:text-[5.6rem]">
                Sewn to
                <br />
                <span className="relative inline-block italic text-wine">
                  your measure.
                  <svg viewBox="0 0 300 20" className="absolute -bottom-3 left-0 w-full text-mustard" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 14 C 70 4, 150 18, 297 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-espresso/75">
                Send us the style you love, we take your measurements, and we sew it just for you. Dresses, gowns, kaftans and two-piece sets for every occasion.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#order" className="rounded-full bg-wine px-7 py-3.5 font-semibold text-cream shadow-lg shadow-wine/25 transition hover:bg-wine-soft">
                  Start my order
                </a>
                <a href="#work" className="hand text-2xl text-espresso underline decoration-mustard decoration-2 underline-offset-4 hover:text-wine">
                  see our work →
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px]">
              <PatternPiece name="bodycon" alt="The sweetheart bodycon, shown as a sewing pattern piece" label="PATTERN 07" note="THE SWEETHEART" className="relative z-10 w-full drop-shadow-[0_24px_30px_rgba(43,31,24,.25)]" />
              <div className="sway absolute -right-1 top-4 z-20 w-32 sm:-right-8 sm:top-6 sm:w-40">
                <Pin className="mx-auto -mb-5 h-10 w-7" color="#c99a2e" />
                <WovenLabel />
              </div>
              <div className="absolute -left-36 top-14 z-20 hidden -rotate-6 text-wine xl:block">
                <p className="hand text-2xl leading-none">made to fit you,</p>
                <p className="hand text-2xl leading-none">not a size chart</p>
                <Squiggle className="ml-16 mt-1 h-8 w-20 rotate-[20deg]" />
              </div>
            </div>
          </div>
        </section>

        {/* ANKARA RIBBON */}
        <div className="relative">
          <AnkaraBand className="block h-5" />
          <div className="overflow-hidden bg-wine py-3">
            <div className="marquee flex w-max">
              {[0, 1].map((k) => (
                <p key={k} className="flex shrink-0 items-center gap-8 pr-8 font-display text-2xl italic text-cream">
                  {['Elegance Redefined', 'Your fabric, our hands', 'Sewn with love', 'For every occasion', 'Made to measure', 'Elegance Redefined', 'Your fabric, our hands', 'Sewn with love'].map((t, i) => (
                    <span key={i} className="flex items-center gap-8">
                      {t} <span className="h-2 w-2 rotate-45 bg-mustard" />
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
          <AnkaraBand className="block h-5" />
        </div>

        {/* THREE WAYS: hang tags */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Three ways to start</p>
          <h2 className="mt-3 max-w-xl font-display text-5xl leading-[0.95]">However you come, we'll make it fit.</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {TAGS.map((c, i) => (
              <div key={c.t} className={`relative pt-10 ${i === 1 ? 'md:mt-8' : ''}`}>
                <svg viewBox="0 0 60 60" className="absolute left-1/2 top-0 h-14 w-14 -translate-x-1/2" fill="none" stroke="#7a6a5e" strokeWidth="1.5" aria-hidden="true">
                  <path d="M30 0 C 18 20, 42 30, 30 52" />
                </svg>
                <div
                  className={`grain relative ${c.c} px-7 pb-8 pt-12 ${i % 2 ? 'rotate-2' : '-rotate-2'} shadow-[0_20px_30px_-20px_rgba(43,31,24,.5)]`}
                  style={{clipPath: 'polygon(18% 0, 82% 0, 100% 9%, 100% 100%, 0 100%, 0 9%)'}}
                >
                  <span className="absolute left-1/2 top-4 h-4 w-4 -translate-x-1/2 rounded-full bg-cream ring-2 ring-espresso/30" />
                  <p className="hand text-2xl text-wine">No. 0{i + 1}</p>
                  <h3 className="mt-1 font-display text-3xl">{c.t}</h3>
                  <p className="mt-3 leading-relaxed text-espresso/75">{c.d}</p>
                  <div className="mt-5 border-t border-dashed border-espresso/30 pt-3">
                    <a href="#order" className="hand text-xl text-espresso hover:text-wine">start here →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* OUR WORK: pinned to the board */}
        <section id="work" className="relative scroll-mt-20">
          <CutLine className="mx-auto max-w-6xl px-5" label="our work" />
          <div className="grain relative mt-6 overflow-hidden bg-kraft py-20">
            <Tape d="M-20 70 C 300 10 500 130 800 60 S 1100 20 1240 80" viewBox="0 0 1200 140" width={30} start={40} className="pointer-events-none absolute -top-6 left-0 w-[160%] max-w-none opacity-90 sm:w-full" />
            <div className="mx-auto max-w-6xl px-5 pt-6">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="max-w-xl font-display text-5xl leading-[0.95]">Real women. Real fits.</h2>
                <p className="hand max-w-xs text-2xl leading-tight text-espresso/80">Like one? Tap “I want this” and we'll start from there.</p>
              </div>
              <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 md:gap-x-10">
                {WORK.map((c) => (
                  <figure key={c.name} className={`relative bg-paper p-2.5 pb-3 shadow-[0_22px_30px_-18px_rgba(43,31,24,.55)] ${c.tilt}`}>
                    <Pin className="absolute -top-6 left-1/2 z-10 h-11 w-8 -translate-x-1/2" color={c.pin} />
                    <img {...img(c.name)} sizes="(min-width:768px) 340px, 45vw" alt={c.note} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                    <figcaption className="mt-2 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="hand text-2xl leading-none text-espresso">{c.note}</span>
                      <button type="button" onClick={() => want(c.look)} className="shrink-0 self-start rounded-full border-2 border-wine px-3 py-1 text-xs font-bold text-wine transition hover:bg-wine hover:text-cream sm:self-auto">
                        I want this
                      </button>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="relative overflow-hidden py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95]">From your picture to your wardrobe.</h2>
          </div>
          <div className="relative mx-auto mt-14 max-w-6xl px-5">
            <Tape d="M0 30 H1200" viewBox="0 0 1200 60" width={40} start={1} step={40} className="hidden w-full md:block" />
            <ol className="grid gap-9 md:-mt-1 md:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.t} className="relative border-l-2 border-dashed border-wine/40 pl-5 md:border-l-0 md:pl-0">
                  <span className="hidden h-10 w-0 border-l-2 border-dashed border-wine/50 md:ml-6 md:block" />
                  <span className="hand text-4xl text-wine">{i + 1}.</span>
                  <h3 className="font-display text-3xl">{s.t}</h3>
                  <p className="mt-2 max-w-[16rem] leading-relaxed text-espresso/70">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ORDER: the measurement book */}
        <section id="order" className="grain relative scroll-mt-20 bg-[#eadfcd] py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow">Start your order</p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl leading-[0.95]">
              Write it in our book. <span className="italic text-wine">We'll take it from there.</span>
            </h2>
            <p className="mt-4 max-w-xl text-espresso/70">It takes about a minute. Your order goes straight to our WhatsApp, and we reply with your price and date.</p>
            <div className="mt-14">
              <OrderForm look={look} setLook={setLook} />
            </div>
          </div>
        </section>

        {/* SHOP */}
        <section id="shop" className="relative overflow-hidden py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-2">
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative rotate-[-2deg] bg-paper p-3 pb-12 shadow-[0_26px_40px_-24px_rgba(43,31,24,.6)]">
                <img {...img('adire-shop')} sizes="(min-width:768px) 440px, 90vw" alt="An adire two-piece inside the O.S.Y Fashion Home shop" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <p className="hand absolute bottom-3 left-0 right-0 text-center text-2xl">inside the shop</p>
              </div>
              <TapeBit className="absolute -top-4 left-8 w-28 -rotate-12" start={60} />
              <TapeBit className="absolute -top-2 right-6 w-24 rotate-[14deg]" start={72} />
            </div>
            <div>
              <p className="eyebrow">The shop</p>
              <h2 className="mt-3 font-display text-5xl leading-[0.95]">Come and see us.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-espresso/75">
                Bring your fabric, get measured properly and talk through your style in person. Our full address and opening hours are coming soon. Until then, message us for directions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={waLink('Hello O.S.Y Fashion Home! Please send me directions to the shop.')} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-wine px-6 py-3 font-semibold text-cream hover:bg-wine-soft">
                  <WhatsAppIcon /> Get directions
                </a>
                <a href={TIKTOK} target="_blank" rel="noopener" className="rounded-full border-2 border-espresso/20 px-6 py-3 font-semibold hover:border-wine hover:text-wine">
                  TikTok @osyfashionhome
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative bg-espresso text-cream">
        <AnkaraBand className="block h-4" />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-16 text-center">
          <WovenLabel className="w-44 -rotate-2" />
          <p className="hand text-2xl text-[#f3e7cf]">Thank you for always coming back ♡</p>
          <p className="text-sm text-cream/60">
            © {new Date().getFullYear()} O.S.Y Fashion Home · Website by{' '}
            <a href="https://ferasportfolio.vercel.app" className="text-mustard hover:underline">
              Fera's Studio
            </a>
          </p>
        </div>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-wine text-cream shadow-xl shadow-black/25 md:hidden">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
