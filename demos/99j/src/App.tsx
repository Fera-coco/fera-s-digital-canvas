import {useCallback, useMemo, useState} from 'react'
import {Icon, Stars, WhatsAppIcon} from './icons'
import {PRODUCTS, TEXTURES, type Product} from './content'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['Wigs', '#shop'], ['Bundles', '#bundles'], ['Custom colour', '#custom'], ['Track order', '#track']] as const

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [toast, show] = useToast()
  const [tex, setTex] = useState<(typeof TEXTURES)[number]>('All')
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const wigs = useMemo(() => PRODUCTS.filter((p) => p.category === 'Wigs' && (tex === 'All' || p.texture === tex)), [tex])
  const bundles = PRODUCTS.filter((p) => p.category !== 'Wigs')

  return (
    <>
      <p className="bg-accent px-4 py-2.5 text-center text-[0.78rem] font-semibold text-white">Free closure with any 3 bundles this week · Same-day delivery in Lagos</p>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <Icon name={menu ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
          <a href="#home" className="font-display text-[2rem] font-bold leading-none text-accent">99J</a>
          <nav className="hidden gap-7 text-sm font-semibold lg:flex" aria-label="Main">
            {NAV.map(([l, h]) => <a key={h} href={h} className="nav-link">{l}</a>)}
          </nav>
          <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={`Open bag, ${cart.count} items`}>
            <Icon name="bag" className="h-6 w-6" />
            {cart.count > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.68rem] font-bold text-white">{cart.count}</span>}
          </button>
        </div>
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96 border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">
            {NAV.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setMenu(false)} className="flex items-center justify-between border-b border-line py-3.5 font-display text-2xl last:border-0">{l}<Icon name="arrow" className="h-5 w-5 text-accent" /></a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="home">
        <section className="mx-auto grid max-w-6xl gap-6 px-4 pt-4 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:pt-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-blush lg:order-2">
            <img src={IMG('bang')} alt="Body wave wig with curtain bangs on a glossy mannequin" className="zoom h-[30rem] w-full object-cover sm:h-[36rem]" />
            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-accent">The curtain bang unit</span>
          </div>
          <div className="rise pb-2 lg:order-1">
            <p className="eyebrow">Raw hair · HD lace · Ships from Lagos</p>
            <h1 className="mt-3 font-display text-[3.2rem] leading-[0.98] sm:text-7xl">Hair that walks <i className="text-accent">in first.</i></h1>
            <p className="mt-4 max-w-md text-lg text-muted">Raw wigs, bundles and ponytails. Order by 12pm and it's at your door in Lagos today.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#shop" className="btn-primary bg-accent hover:bg-accent-deep">Shop wigs <Icon name="arrow" className="h-5 w-5" /></a>
              <a href="#bundles" className="btn-ghost border-ink">Shop bundles</a>
            </div>
          </div>
        </section>

        <div className="mt-10 overflow-hidden bg-pink py-3.5 text-white" aria-hidden="true">
          <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl italic">
            {Array.from({length: 2}, (_, k) => <span key={k} className="flex gap-8">{['100% raw human hair', 'HD lace, pre-plucked', 'Lasts 2+ years', 'Same day in Lagos', 'Colour made to order'].map((t) => <span key={t} className="flex items-center gap-8">{t}<span>✦</span></span>)}</span>)}
          </div>
        </div>

        <section id="shop" className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
          <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl sm:text-5xl">Choose your <i className="text-accent">texture</i></h2>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter wigs by texture">
              {TEXTURES.map((t) => (
                <button key={t} type="button" aria-pressed={tex === t} onClick={() => setTex(t)} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${tex === t ? 'border-accent bg-accent text-white' : 'border-line bg-white hover:border-accent'}`}>{t}</button>
              ))}
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {wigs.map((p) => <li key={p.id}><Tile p={p} onOpen={() => setSheet(p)} /></li>)}
          </ul>
        </section>

        <section id="custom" className="mx-auto max-w-6xl px-4 sm:px-8">
          <div data-reveal className="grid overflow-hidden rounded-[2rem] bg-accent text-white md:grid-cols-2">
            <img src={IMG('honey')} alt="Honey blonde curly wig on a mannequin" className="h-80 w-full object-cover md:h-full" />
            <div className="p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">Made to order</p>
              <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">Your colour, <i>your length.</i></h2>
              <p className="mt-3 text-white/90">99J burgundy, honey, copper or ginger. Tell us the length and density, we build the unit and fit it with you on a video call. Ready in 5 working days.</p>
              <a href={studioLink()} target="_blank" rel="noopener" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-accent"><WhatsAppIcon className="h-5 w-5" /> Start a custom unit</a>
            </div>
          </div>
        </section>

        <section id="bundles" className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
          <div data-reveal className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl">Bundles and <i className="text-accent">ponytails</i></h2>
              <p className="mt-3 text-muted">Single donor, cuticles aligned. Three bundles and a closure make one full wig.</p>
              <div className="mt-6 rounded-3xl bg-blush p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-deep">Bundle deal</p>
                <p className="mt-2 font-display text-3xl">3 bundles + closure</p>
                <p className="mt-2 text-2xl font-bold tabular-nums"><s className="mr-2 text-base font-medium text-muted">{naira(245000)}</s>{naira(210000)}</p>
                <a href={studioLink()} target="_blank" rel="noopener" className="btn-primary mt-4 w-full bg-accent hover:bg-accent-deep">Build your deal</a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5">
              {bundles.map((p) => <li key={p.id}><Tile p={p} onOpen={() => setSheet(p)} /></li>)}
            </ul>
          </div>
        </section>

        <section className="bg-soft py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <ul className="grid gap-3 sm:grid-cols-3">
              {[['shield', '100% raw human hair', 'Single donor, no synthetic blend. Colour it, curl it, keep it for years.'], ['sparkle', 'HD lace, pre-plucked', 'Melts on every skin tone. Bleached knots, natural hairline.'], ['truck', 'Same day in Lagos', 'Order by 12pm. Nationwide in 2 to 4 working days.']].map(([i, t, d]) => (
                <li key={t} data-reveal className="rounded-3xl bg-white p-6">
                  <Icon name={i} className="h-7 w-7 text-accent" />
                  <p className="mt-3 font-bold">{t}</p>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div>
                <h2 className="font-display text-4xl sm:text-5xl">Reviews</h2>
                <p className="mt-2 text-muted">Pulled in live from our Google Business Profile.</p>
                <a href={studioLink()} target="_blank" rel="noopener" className="btn-ghost mt-5 border-accent text-accent">Leave a review on Google</a>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {[['held', 'Curls still bouncy after the third wash. Delivered to Lekki the same day.'], ['loop', 'The bundles were full from top to tip. No shedding at all.']].map(([img, q]) => (
                  <li key={img} className="rounded-3xl bg-white p-4">
                    <img src={IMG(img)} alt="" className="h-40 w-full rounded-2xl object-cover" loading="lazy" />
                    <div className="mt-3 flex items-center justify-between text-accent"><Stars /><span className="rounded-full bg-blush px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-accent-deep">Sample</span></div>
                    <p className="mt-2 text-[0.95rem]">{q}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="track" className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
          <div data-reveal className="rounded-[2rem] border border-line p-6 sm:p-10">
            <h2 className="font-display text-3xl sm:text-4xl">Track your order</h2>
            <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); show('We sent your order update on WhatsApp') }}>
              <label className="flex-1"><span className="sr-only">Order number</span><input required placeholder="Order number, e.g. 99J-1042" className="h-12 w-full rounded-full border border-line px-5 outline-none focus:border-accent" /></label>
              <button className="btn-primary bg-accent hover:bg-accent-deep">Track</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-accent text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-6xl font-bold">99J</p>
            <p className="mt-3 max-w-xs text-sm text-white/85">Raw hair, wigs and bundles from Lagos. Card, transfer and USSD.</p>
          </div>
          <ul className="space-y-2 text-sm font-semibold">{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
          <ul className="space-y-2 text-sm text-white/85"><li>Delivery and returns</li><li>Hair care</li><li>Contact us</li></ul>
        </div>
        <p className="border-t border-white/25 px-4 py-5 text-center text-xs text-white/75">Website by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><WhatsAppIcon className="h-7 w-7" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your bag`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}

function Tile({p, onOpen}: {p: Product; onOpen: () => void}) {
  return (
    <button type="button" onClick={onOpen} className="group block w-full text-left" data-reveal>
      <div className="card-img relative overflow-hidden bg-soft">
        <img src={IMG(p.img)} alt={p.alt} loading="lazy" className={`aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.04] ${p.contain ? 'object-contain bg-white p-2' : 'object-cover'}`} />
        {p.tag && <span className="absolute left-2.5 top-2.5 rounded-full bg-accent px-2.5 py-1 text-[0.68rem] font-bold text-white">{p.tag}</span>}
        <span className="absolute bottom-2.5 right-2.5 grid h-10 w-10 place-items-center rounded-full bg-white text-accent shadow-md"><Icon name="plus" className="h-5 w-5" strokeWidth={2.2} /></span>
      </div>
      <p className="mt-3 font-bold leading-snug">{p.name}</p>
      <p className="text-xs text-muted">{p.detail}</p>
      <p className="mt-1 font-bold tabular-nums">{p.options && new Set(p.options.map((o) => o.price)).size > 1 && <span className="font-medium text-muted">from </span>}{naira(p.options ? Math.min(...p.options.map((o) => o.price)) : p.price)}</p>
    </button>
  )
}
