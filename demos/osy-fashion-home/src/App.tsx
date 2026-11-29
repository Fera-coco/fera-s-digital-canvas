import {useState} from 'react'
import {Tape} from './Tape'
import {OrderForm} from './OrderForm'
import {DemoBanner, Logo, TIKTOK, Watermark, WhatsAppIcon, img, waLink} from './parts'

const hello = waLink('Hello O.S.Y Fashion Home! I would like to make an outfit.')

const WAYS = [
  {c: 'bg-blush text-pine', k: 'Send a style', d: 'Seen a style you love online or at a party? Send us the picture and we sew it in your fabric.', image: 'lace-sunglasses', alt: 'A client in a colourful lace outfit'},
  {c: 'bg-sky-soft text-sky', k: 'Bring your fabric', d: 'Already bought your fabric? Bring it in or send it over, and tell us how you want it made.', image: 'adire-shop', alt: 'An adire two-piece in the shop'},
  {c: 'bg-leaf-soft text-leaf', k: 'Come for a fitting', d: 'Not sure of your measurements? Visit the shop, or let us guide you on a quick video call.', image: 'ankara-fringe', alt: 'A client in an ankara dress with fringe'},
]

const WORK = [
  {name: 'gele', look: 'Lace and gele', note: 'Lace blouse and gele'},
  {name: 'kaftan', look: 'The white kaftan', note: 'The white kaftan'},
  {name: 'lace-mirror', look: 'Colour-pop lace', note: 'Colour-pop lace'},
  {name: 'bodycon', look: 'The sweetheart bodycon', note: 'The sweetheart bodycon'},
  {name: 'ankara-fringe', look: 'Ankara with fringe', note: 'Ankara with fringe'},
  {name: 'adire-shop', look: 'Adire two-piece', note: 'Adire two-piece'},
]

const STEPS = [
  {t: 'Send your style', d: 'A picture you love, or one of our looks.'},
  {t: 'Share your measurements', d: 'Add them here, visit the shop, or measure with us on a video call.'},
  {t: 'We confirm and sew', d: 'We agree your price and date on WhatsApp, then get to work.'},
  {t: 'Pick it up', d: 'Collect it from the shop, or ask us about delivery.'},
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

      {/* top strip */}
      <div className="bg-pine text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em]">
          <span>Custom tailoring · Made to measure</span>
          <div className="flex items-center gap-4">
            <a href={hello} target="_blank" rel="noopener" aria-label="WhatsApp" className="hover:text-gold-soft">
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener" aria-label="TikTok" className="hover:text-gold-soft">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* logo and nav */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex justify-center pb-3 pt-6">
            <a href="#top" aria-label="O.S.Y Fashion Home, back to top">
              <Logo />
            </a>
          </div>
          <nav className="flex justify-start gap-6 overflow-x-auto whitespace-nowrap border-b border-line pb-3 text-[11px] sm:justify-center font-bold uppercase tracking-[0.2em] text-ink/70 sm:gap-10">
            <a href="#top" className="border-b-2 border-pine pb-1 text-pine">Home</a>
            <a href="#work" className="pb-1 hover:text-pine">Our work</a>
            <a href="#how" className="pb-1 hover:text-pine">How to order</a>
            <a href="#order" className="pb-1 hover:text-pine">Order</a>
            <a href="#visit" className="pb-1 hover:text-pine">Visit</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-5 pt-8">
          <div className="grid items-center gap-8 overflow-hidden rounded-[32px] bg-linen md:grid-cols-[1fr_1.1fr]">
            <img {...img('gele')} sizes="(min-width:768px) 540px, 100vw" alt="A client in a white lace blouse with a green gele and wrapper" className="aspect-[4/5] w-full object-cover object-top md:aspect-auto md:h-[560px]" />
            <div className="px-6 pb-12 md:py-12 md:pl-4 md:pr-14">
              <p className="kicker inline-block rounded-full bg-white px-3 py-1">Elegance Redefined</p>
              <h1 className="mt-4 font-display text-[2.7rem] font-bold leading-[1.08] text-pine sm:text-6xl">Your style, made to your measure.</h1>
              <p className="mt-6 max-w-sm text-[11px] font-bold uppercase leading-relaxed tracking-[0.18em] text-ink">
                Custom outfits for weddings, parties and every day. Sewn just for you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#order" className="btn">Send your style</a>
                <a href="#work" className="btn-line">See our work</a>
              </div>
            </div>
          </div>
        </section>

        {/* THREE WAYS */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {WAYS.map((w, i) =>
              i === 1 ? (
                <div key={w.k}>
                  <img {...img(w.image)} sizes="(min-width:768px) 360px, 100vw" alt={w.alt} loading="lazy" className="aspect-square w-full rounded-[28px] object-cover" />
                  <p className={`kicker mt-5 inline-block rounded-full px-3 py-1 ${w.c}`}>{w.k}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.d}</p>
                </div>
              ) : (
                <div key={w.k}>
                  <p className={`kicker inline-block rounded-full px-3 py-1 ${w.c}`}>{w.k}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.d}</p>
                  <img {...img(w.image)} sizes="(min-width:768px) 360px, 100vw" alt={w.alt} loading="lazy" className="mt-5 aspect-square w-full rounded-[28px] object-cover" />
                </div>
              ),
            )}
          </div>
        </section>

        {/* QUOTE BAND */}
        <section className="relative overflow-hidden bg-pine text-white"><div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-soft/25" /><div aria-hidden="true" className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-orange/30" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="font-display text-6xl leading-none text-gold-soft">“</span>
              <p className="-mt-4 font-display text-3xl leading-snug sm:text-4xl">Thank you for always coming back, ma'am.</p>
              <p className="mt-5 max-w-lg text-white/75">
                We sew every piece to your measurements, so it fits the way it should. That's why so many of our clients come back for the next one.
              </p>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-soft">O.S.Y Fashion Home</p>
            </div>
            <div className="mx-auto w-56 sm:w-64">
              <img {...img('lace-mirror')} sizes="260px" alt="A returning client in colourful lace" loading="lazy" className="aspect-square w-full rounded-full border-[6px] border-gold-soft object-cover object-top" />
            </div>
          </div>
        </section>

        {/* OUR WORK */}
        <section id="work" className="scroll-mt-32 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center">
              <p className="kicker">Our work</p>
              <h2 className="mt-3 font-display text-4xl text-pine sm:text-5xl">Pieces we've sewn</h2>
              <p className="mx-auto mt-4 max-w-md text-muted">See something you love? Choose “I want this” and we'll start your order from that look.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {WORK.map((w) => (
                <figure key={w.name} className="group">
                  <div className="overflow-hidden rounded-[24px]">
                    <img {...img(w.name)} sizes="(min-width:768px) 360px, 50vw" alt={w.note} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <figcaption className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-display text-lg text-ink">{w.note}</span>
                    <button type="button" onClick={() => want(w.look)} className="self-start text-[11px] font-bold uppercase tracking-[0.18em] text-pine underline decoration-gold decoration-2 underline-offset-4 hover:text-gold sm:self-auto">
                      I want this
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO ORDER */}
        <section id="how" className="scroll-mt-32 bg-sky-soft py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <div className="relative">
              <img {...img('bodycon')} sizes="(min-width:768px) 540px, 100vw" alt="The sweetheart bodycon on a mannequin" loading="lazy" className="aspect-[4/5] w-full rounded-[28px] object-cover" />
              <div className="absolute -bottom-6 left-6 right-16 rounded-2xl bg-gold-soft px-7 py-6 shadow-lg sm:right-auto sm:w-72">
                <p className="font-display text-2xl text-pine">Made to measure</p>
                <p className="mt-1 text-sm text-ink/80">Every outfit is cut to your body, not a size chart.</p>
              </div>
            </div>
            <div className="pt-6 md:pt-0">
              <p className="kicker">How to order</p>
              <h2 className="mt-3 font-display text-4xl text-pine sm:text-5xl">Four simple steps</h2>
              <Tape d="M0 22 H600" viewBox="0 0 600 44" width={26} step={30} className="mt-6 w-full max-w-md" />
              <ul className="mt-6 space-y-5">
                {STEPS.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${['bg-pine', 'bg-sky', 'bg-leaf', 'bg-orange'][i]}`}>
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                        <path d="M5 12.5 10 17 19 7" />
                      </svg>
                    </span>
                    <p className="text-ink">
                      <span className="font-semibold">{s.t}.</span> <span className="text-muted">{s.d}</span>
                    </p>
                  </li>
                ))}
              </ul>
              <a href="#order" className="btn mt-9">Start my order</a>
            </div>
          </div>
        </section>

        {/* ORDER */}
        <section id="order" className="scroll-mt-32 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center">
              <p className="kicker">Send your style</p>
              <h2 className="mt-3 font-display text-4xl text-pine sm:text-5xl">Tell us what you'd like</h2>
              <p className="mx-auto mt-4 max-w-md text-muted">It takes about a minute. Your order goes straight to our WhatsApp, and we reply with your price and date.</p>
            </div>
            <div className="mt-12">
              <OrderForm look={look} setLook={setLook} />
            </div>
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="scroll-mt-32 bg-blush py-20">
          <div className="mx-auto max-w-2xl px-5 text-center">
            <p className="kicker">Visit the shop</p>
            <h2 className="mt-3 font-display text-4xl text-pine sm:text-5xl">Come and see us</h2>
            <p className="mt-5 text-muted">
              Bring your fabric, get measured and talk through your style in person. Our full address and opening hours are coming soon. Until then, message us for directions.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={waLink('Hello O.S.Y Fashion Home! Please send me directions to the shop.')} target="_blank" rel="noopener" className="btn">
                <WhatsAppIcon className="h-4 w-4" /> Get directions
              </a>
              <a href={TIKTOK} target="_blank" rel="noopener" className="btn-line">
                @osyfashionhome
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-pine-deep text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-14 text-center">
          <Logo size="lg" />
          <nav className="flex flex-wrap justify-center gap-6 text-[11px] font-bold uppercase tracking-[0.2em]">
            <a href="#work" className="hover:text-white">Our work</a>
            <a href="#how" className="hover:text-white">How to order</a>
            <a href="#order" className="hover:text-white">Order</a>
            <a href="#visit" className="hover:text-white">Visit</a>
          </nav>
          <p className="text-xs">
            © {new Date().getFullYear()} O.S.Y Fashion Home · Website by{' '}
            <a href="https://ferasportfolio.vercel.app" className="text-gold-soft hover:underline">
              Fera's Studio
            </a>
          </p>
        </div>
      </footer>

      <a href={hello} target="_blank" rel="noopener" aria-label="Chat with O.S.Y Fashion Home on WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-pine text-white shadow-xl shadow-black/20 md:hidden">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
