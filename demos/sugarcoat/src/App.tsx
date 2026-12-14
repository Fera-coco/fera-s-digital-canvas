import {useCallback, useState} from 'react'
import {Icon, Stars, WhatsAppIcon} from './icons'
import {PRODUCTS, type Product} from './content'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['Cakes', '#cakes'], ['Boxes', '#boxes'], ['Order for a date', '#order'], ['Track order', '#track']] as const
const minDate = () => new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10)

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const cakes = PRODUCTS.filter((p) => p.category === 'Cakes')
  const rest = PRODUCTS.filter((p) => p.category !== 'Cakes')
  const box = PRODUCTS.find((p) => p.id === 'pastry-box')!

  return (
    <>
      <header className="sticky top-0 z-40 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <Icon name={menu ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
          <a href="#home" className="font-display text-[1.9rem] leading-none">Sugarcoat</a>
          <nav className="hidden gap-7 text-xs font-semibold uppercase tracking-[0.14em] lg:flex" aria-label="Main">{NAV.map(([l, h]) => <a key={h} href={h} className="nav-link">{l}</a>)}</nav>
          <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={`Open box, ${cart.count} items`}>
            <Icon name="bag" className="h-6 w-6" />
            {cart.count > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.68rem] font-bold text-white">{cart.count}</span>}
          </button>
        </div>
        <div className="mx-4 border-b border-ink sm:mx-8" />
        <nav aria-label="Mobile" className={`overflow-hidden bg-white transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96' : 'max-h-0'}`}>
          <ul className="px-4 py-2">{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className="flex items-center justify-between border-b border-line py-3.5 font-display text-2xl last:border-0">{l}<Icon name="arrow" className="h-5 w-5 text-accent" /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home">
        <section className="mx-auto max-w-6xl px-4 pt-10 text-center sm:px-8 sm:pt-16">
          <p className="rise text-xs font-semibold uppercase tracking-[0.26em] text-hot">Baked in Lagos, cut for you</p>
          <h1 className="rise mt-3 font-display text-[3.4rem] leading-[0.95] sm:text-8xl">Layers worth<br /><i className="text-accent">waiting for.</i></h1>
          <div className="mt-8 grid grid-cols-3 items-end gap-2 sm:gap-4">
            <img src={IMG('satin')} alt="Pink layer cake slice" className="h-56 w-full rounded-t-full object-cover sm:h-96" />
            <img src={IMG('fork')} alt="Chocolate tart with a gold fork on hot pink" className="zoom h-64 w-full rounded-t-full object-cover sm:h-[28rem]" />
            <img src={IMG('mousse')} alt="Strawberry mousse cake layers" className="h-56 w-full rounded-t-full object-cover sm:h-96" />
          </div>
          <div className="mt-6 flex flex-col items-center gap-2">
            <a href="#order" className="btn-primary bg-ink px-8 tracking-wide hover:bg-accent">Order for a date</a>
            <p className="text-xs text-muted">Cakes need 48 hours · Boxes go out the same day</p>
          </div>
        </section>

        <section id="cakes" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="flex items-baseline justify-between border-b border-ink pb-3"><h2 className="font-display text-4xl sm:text-5xl">The cakes</h2><span className="text-sm font-semibold">{cakes.length} cakes</span></div>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {cakes.map((p) => (
              <li key={p.id} data-reveal>
                <button type="button" onClick={() => setSheet(p)} className="group block w-full text-left">
                  <div className="relative overflow-hidden"><img src={IMG(p.img)} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />{p.tag && <span className="absolute left-0 top-3 bg-hot px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-white">{p.tag}</span>}</div>
                  <p className="mt-3 font-display text-2xl leading-tight">{p.name}</p>
                  <div className="mt-1 flex flex-wrap justify-between gap-x-2 text-sm"><span className="text-muted">{p.detail}</span><b className="text-accent tabular-nums">from {naira(p.price)}</b></div>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="boxes" className="bg-baby">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div data-reveal>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-accent">The pastry box</p>
              <h2 className="mt-2 font-display text-5xl leading-[1]">Twelve little things, one pretty box.</h2>
              <p className="mt-3 text-ink/80">Cupcakes, meat pies and sausage rolls. Order by 12pm and it's with you today.</p>
              <div className="mt-6 flex items-center justify-between gap-4 sm:justify-start"><span className="font-display text-4xl">{naira(box.price)}</span><button type="button" onClick={() => { cart.add(box.id, undefined); show('The pastry box added to your box') }} className="btn-primary bg-ink hover:bg-accent">Add to box</button></div>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {rest.filter((p) => p.id !== 'pastry-box').map((p) => (
                <li key={p.id} data-reveal><button type="button" onClick={() => setSheet(p)} className="block w-full bg-white p-2 text-left"><img src={IMG(p.img)} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover" /><p className="mt-2 text-sm font-semibold leading-snug">{p.name}</p><p className="text-sm font-bold text-accent tabular-nums">{naira(p.price)}</p></button></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="order" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <img data-reveal src={IMG('stand')} alt="Pink layer cake cut open on a glass stand" loading="lazy" className="h-80 w-full object-cover sm:h-[30rem]" />
            <form data-reveal className="space-y-4" onSubmit={(e) => { e.preventDefault(); show('Thank you. We will confirm your cake on WhatsApp.'); (e.target as HTMLFormElement).reset() }}>
              <h2 className="font-display text-4xl sm:text-5xl">Order a cake <i className="text-accent">for a date</i></h2>
              <p className="text-muted">Pick the size and flavour, tell us what to write, and we confirm on WhatsApp within the hour.</p>
              <label className="block text-sm font-semibold">Size<select className="mt-1.5 h-12 w-full border border-line bg-white px-4 outline-none focus:border-ink"><option>6 inch, serves 10</option><option>8 inch, serves 20</option><option>10 inch, serves 35</option><option>2 tiers, serves 60</option></select></label>
              <label className="block text-sm font-semibold">Flavour<select className="mt-1.5 h-12 w-full border border-line bg-white px-4 outline-none focus:border-ink"><option>Raspberry vanilla</option><option>Molten cocoa</option><option>Strawberry mousse</option><option>Pink velvet</option></select></label>
              <label className="block text-sm font-semibold">Message on top<input maxLength={30} placeholder="Happy 30th, Amara" className="mt-1.5 h-12 w-full border border-line px-4 outline-none focus:border-ink" /></label>
              <label className="block text-sm font-semibold">Date<input type="date" required min={minDate()} className="mt-1.5 h-12 w-full border border-line bg-white px-4 outline-none focus:border-ink" /></label>
              <button className="btn-primary w-full bg-accent hover:bg-accent-deep">Request my cake</button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 pb-14 text-center sm:px-8">
          <span className="text-accent"><Stars /></span>
          <p className="mt-3 font-display text-3xl leading-snug sm:text-4xl"><i>Your Google reviews show here, pulled in live from your profile.</i></p>
          <a href={studioLink()} target="_blank" rel="noopener" className="mt-4 inline-block border-b border-ink text-sm font-semibold">Write a review</a>
        </section>

        <ul className="mx-4 grid grid-cols-3 border-y border-ink text-center text-xs font-semibold sm:mx-8 sm:text-sm">
          {[['clock', '48 hours for cakes'], ['truck', 'Lagos delivery'], ['gift', 'Gift notes free']].map(([i, t], k) => (
            <li key={t} className={`py-5 ${k === 1 ? 'border-x border-ink' : ''}`}><Icon name={i} className="mx-auto h-6 w-6 text-accent" /><p className="mt-2">{t}</p></li>
          ))}
        </ul>

        <section id="track" className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
          <h2 className="font-display text-3xl">Track your order</h2>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); show('Your order update is on its way to WhatsApp') }}>
            <label className="flex-1"><span className="sr-only">Order number</span><input required placeholder="Order number, e.g. SC-310" className="h-12 w-full border border-line px-4 outline-none focus:border-ink" /></label>
            <button className="btn-primary bg-ink hover:bg-accent">Track</button>
          </form>
        </section>
      </main>

      <footer className="border-t border-line text-center">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
          <p className="font-display text-5xl">Sugarcoat</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}<li>Allergens</li><li>Contact</li></ul>
          <p className="mt-4 text-xs text-muted">Card, transfer and USSD · Delivery across Lagos</p>
        </div>
        <p className="border-t border-line px-4 py-5 text-xs text-muted">Website by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><WhatsAppIcon className="h-7 w-7" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your box`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}
