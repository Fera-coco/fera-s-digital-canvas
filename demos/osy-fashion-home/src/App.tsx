import {useState} from 'react'
import {Tape, TapeBit} from './Tape'
import {OrderForm} from './OrderForm'
import {DemoBanner, Logo, TIKTOK, Watermark, WhatsAppIcon, img, waLink} from './parts'

const hello = waLink('Hello O.S.Y Fashion Home! I would like to make an outfit.')

const CLIENTS = [
  {name: 'lace-mirror', look: 'Colour-pop lace', note: 'Thanks for always coming back, ma’am', tilt: '-rotate-2'},
  {name: 'ankara-fringe', look: 'Ankara with fringe', note: 'Ankara with a fringe detail', tilt: 'rotate-1'},
  {name: 'gele', look: 'Lace and gele', note: 'Lace blouse, ready for the party', tilt: '-rotate-1'},
  {name: 'kaftan', look: 'The white kaftan', note: 'The white kaftan', tilt: 'rotate-2'},
  {name: 'lace-sunglasses', look: 'Colour-pop lace', note: 'Another happy client', tilt: '-rotate-1'},
  {name: 'bodycon', look: 'The sweetheart bodycon', note: 'The sweetheart bodycon', tilt: 'rotate-1'},
]

const STEPS = [
  {t: 'Send your style', d: 'A picture you love, or one of our looks.'},
  {t: 'Measurements', d: 'Type them in, visit the shop, or measure with us on a video call.'},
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

      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" aria-label="O.S.Y Fashion Home, back to top">
            <Logo />
          </a>
          <nav className="hidden gap-8 text-sm text-ivory/75 md:flex">
            <a href="#looks" className="hover:text-gold">Looks</a>
            <a href="#how" className="hover:text-gold">How it works</a>
            <a href="#order" className="hover:text-gold">Send your style</a>
            <a href="#shop" className="hover:text-gold">The shop</a>
          </nav>
          <a href={hello} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">
            <WhatsAppIcon className="h-4 w-4" /> <span className="hidden sm:inline">Chat with us</span><span className="sm:hidden">Chat</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(201,162,74,.18),transparent_70%)]" />
          <Tape
            d="M-40 520 C 180 420 320 640 560 520 S 900 180 1260 300"
            viewBox="0 0 1200 720"
            width={44}
            start={1}
            className="pointer-events-none absolute -bottom-10 left-0 w-[180%] max-w-none opacity-95 sm:w-full lg:bottom-auto lg:top-24"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-32 lg:pt-20">
            <div>
              <p className="eyebrow">Made to measure · Elegance Redefined</p>
              <h1 className="mt-5 font-display text-[3.4rem] font-medium leading-[0.95] text-ivory sm:text-7xl">
                Your style,
                <br />
                sewn to your <em className="gold-text not-italic font-display italic">measure.</em>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">
                Send us the style you love, add your measurements, and we'll sew it just for you. Dresses, gowns, kaftans and two-piece sets for every occasion.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#order" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:bg-gold-soft">
                  Send us your style
                </a>
                <a href="#looks" className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-ivory transition hover:border-gold hover:text-gold">
                  See our work
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="relative z-10 ml-auto w-[78%] overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-gold/50 p-2">
                <img {...img('kaftan')} sizes="(min-width:1024px) 360px, 70vw" alt="White kaftan with silver sequin detail on a mannequin" className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[22px] object-cover" />
              </div>
              <div className="absolute -bottom-10 left-0 z-20 w-[46%] rotate-[-4deg] rounded-2xl bg-ivory p-2 pb-8 shadow-2xl shadow-black/60">
                <img {...img('lace-sunglasses')} sizes="200px" alt="A client in a colourful lace outfit" className="aspect-[4/5] w-full rounded-lg object-cover" />
                <p className="absolute bottom-2 left-0 right-0 text-center font-script text-xl text-ink">Another happy client</p>
                <TapeBit className="absolute -top-5 left-1/2 w-24 -translate-x-1/2 rotate-[8deg]" start={24} />
              </div>
            </div>
          </div>
        </section>

        {/* RIBBON */}
        <div className="relative z-10 -rotate-1 scale-x-[1.04] overflow-hidden border-y border-gold/40 bg-coal py-3">
          <div className="flex w-max tape-marquee">
            {[0, 1].map((k) => (
              <p key={k} className="flex shrink-0 items-center gap-8 pr-8 font-display text-2xl italic text-gold-soft">
                {['Made to measure', 'Elegance Redefined', 'Sewn with love', 'Your fabric, our hands', 'Every occasion', 'Made to measure', 'Elegance Redefined', 'Sewn with love'].map((t, i) => (
                  <span key={i} className="flex items-center gap-8">
                    {t} <span className="text-sm not-italic text-gold">✦</span>
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>

        {/* WAYS TO START */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Three ways to start</p>
          <h2 className="mt-3 max-w-xl font-display text-5xl leading-none">However you come, we'll make it fit.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {k: '01', t: 'Send a style', d: 'Seen a style you love online or at a party? Send us the picture and we will sew it in your fabric.'},
              {k: '02', t: 'Bring your fabric', d: 'Already have your fabric? Bring it in or send it over, and tell us how you want it made.'},
              {k: '03', t: 'Come for a fitting', d: 'Not sure of your measurements? Visit the shop, or let us guide you on a quick video call.'},
            ].map((c) => (
              <div key={c.k} className="group rounded-[26px] border border-white/10 bg-coal p-7 transition hover:border-gold/50">
                <span className="font-display text-5xl text-gold/70">{c.k}</span>
                <h3 className="mt-6 font-display text-3xl">{c.t}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{c.d}</p>
                <a href="#order" className="mt-6 inline-block text-sm font-semibold text-gold underline-offset-4 group-hover:underline">
                  Start here →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* LOOKS */}
        <section id="looks" className="relative overflow-hidden bg-ivory py-24 text-ink">
          <Tape d="M-20 70 C 300 10 500 130 800 60 S 1100 20 1240 80" viewBox="0 0 1200 140" width={34} start={40} className="pointer-events-none absolute -top-2 left-0 w-[160%] max-w-none sm:w-full" />
          <div className="mx-auto max-w-6xl px-5 pt-10">
            <p className="eyebrow !text-gold-deep">Our work</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-xl font-display text-5xl leading-none">Real women. Real fits.</h2>
              <p className="max-w-sm text-ink/70">Pieces we've sewn for our clients, and a few from the shop. See something you like? Tap “I want this” and we'll start from there.</p>
            </div>
            <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8">
              {CLIENTS.map((c, i) => (
                <figure key={c.name} className={`relative rounded-2xl bg-white p-2.5 pb-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,.35)] ${c.tilt}`}>
                  <TapeBit className="absolute -top-4 left-1/2 z-10 w-20 -translate-x-1/2 sm:w-24" start={10 + i * 7} />
                  <img {...img(c.name)} sizes="(min-width:768px) 340px, 45vw" alt={c.note} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
                  <figcaption className="mt-3 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-display text-lg italic leading-tight text-ink/80">{c.note}</span>
                    <button type="button" onClick={() => want(c.look)} className="shrink-0 self-start rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-ink sm:self-auto">
                      I want this
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="relative overflow-hidden py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 font-display text-5xl leading-none">From your picture to your wardrobe.</h2>
          </div>
          <div className="relative mx-auto mt-14 max-w-6xl px-5">
            <Tape d="M0 30 H1200" viewBox="0 0 1200 60" width={40} start={1} step={40} className="hidden w-full md:block" />
            <ol className="grid gap-8 md:-mt-2 md:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.t} className="relative border-l border-gold/40 pl-5 md:border-l-0 md:pl-0">
                  <span className="hidden h-8 w-0.5 bg-gold md:ml-6 md:block" />
                  <span className="font-script text-4xl text-gold">Step {i + 1}</span>
                  <h3 className="mt-1 font-display text-3xl">{s.t}</h3>
                  <p className="mt-2 max-w-[16rem] leading-relaxed text-ivory/70">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ORDER */}
        <section id="order" className="scroll-mt-20 border-t border-white/10 bg-coal/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <p className="eyebrow">Send us your style</p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl leading-none">
              Tell us what you'd like. <span className="gold-text italic">We'll take it from there.</span>
            </h2>
            <p className="mt-4 max-w-xl text-ivory/70">It takes about a minute. Your details go straight to our WhatsApp, and we reply with your price and date.</p>
            <div className="mt-12">
              <OrderForm look={look} setLook={setLook} />
            </div>
          </div>
        </section>

        {/* SHOP */}
        <section id="shop" className="relative overflow-hidden py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <div className="relative">
              <img {...img('adire-shop')} sizes="(min-width:768px) 520px, 90vw" alt="An adire two-piece in the O.S.Y Fashion Home shop" loading="lazy" className="aspect-[4/5] w-full rounded-[28px] object-cover" />
              <TapeBit className="absolute right-3 top-10 w-32 rotate-[80deg]" start={60} />
            </div>
            <div>
              <p className="eyebrow">The shop</p>
              <h2 className="mt-3 font-display text-5xl leading-none">Come and see us.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-ivory/75">
                Bring your fabric, get measured properly and talk through your style in person. Our full address and opening hours are coming soon. Until then, message us for directions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={waLink('Hello O.S.Y Fashion Home! Please send me directions to the shop.')} target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink hover:bg-gold-soft">
                  <WhatsAppIcon /> Get directions
                </a>
                <a href={TIKTOK} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:border-gold hover:text-gold">
                  TikTok @osyfashionhome
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gold/25 bg-coal">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-14 text-center">
          <Logo size="lg" />
          <p className="font-display text-xl italic text-gold-soft">Elegance Redefined.</p>
          <div className="gold-rule w-48" />
          <p className="text-sm text-stone">
            © {new Date().getFullYear()} O.S.Y Fashion Home. Website by{' '}
            <a href="https://ferasportfolio.vercel.app" className="text-gold hover:underline">
              Fera's Studio
            </a>
            .
          </p>
        </div>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-xl shadow-black/50 md:hidden">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
