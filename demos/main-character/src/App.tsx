import {useCallback, useMemo, useState} from 'react'
import {Icon, Stars, WhatsAppIcon} from './icons'
import {CATS, PRODUCTS, type Product} from './content'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['New in', '#shop'], ['Get the fit', '#fit'], ['Birthday looks', '#birthday'], ['Track order', '#track']] as const

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const list = useMemo(() => PRODUCTS.filter((p) => cat === 'All' || p.category === cat), [cat])
  const look = PRODUCTS.find((p) => p.id === 'tie-neck-look')!

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <a href="#home" className="font-display text-[1.7rem] leading-[0.85]">Main<br />Character</a>
          <nav className="hidden gap-7 text-sm font-semibold lg:flex" aria-label="Main">{NAV.map(([l, h]) => <a key={h} href={h} className="nav-link">{l}</a>)}</nav>
          <div className="flex gap-2">
            <button type="button" onClick={() => setBag(true)} className="relative grid h-11 w-11 place-items-center rounded-full bg-accent text-white" aria-label={`Open bag, ${cart.count} items`}>
              <Icon name="bag" className="h-5 w-5" />
              {cart.count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.68rem] font-bold">{cart.count}</span>}
            </button>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-soft lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><Icon name={menu ? 'close' : 'menu'} className="h-5 w-5" /></button>
          </div>
        </div>
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96 border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className="flex items-center justify-between border-b border-line py-3 font-display text-3xl last:border-0">{l}<Icon name="arrow" className="h-5 w-5 text-accent" /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-4 sm:px-8">
        <section className="mt-2 overflow-hidden rounded-[1.8rem] bg-accent p-5 sm:p-10">
          <h1 className="rise font-display text-[4.6rem] leading-[0.8] text-white sm:text-[8rem]">Not made<br />to blend<br />in.</h1>
          <div className="relative mt-5 overflow-hidden rounded-[1.3rem] bg-white">
            <img src={IMG('ombre')} alt="Model in an orange to purple ombre satin set" className="zoom h-[24rem] w-full object-contain object-bottom sm:h-[32rem]" />
            <a href="#shop" className="btn-primary absolute bottom-4 left-4">Shop new in <Icon name="arrow" className="h-5 w-5" /></a>
            <span className="absolute right-4 top-4 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white">Sunset satin set · ₦48,000</span>
          </div>
        </section>

        <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Shop by">
          {CATS.map((c) => <a key={c} href="#shop" onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold ${cat === c ? 'bg-ink text-white' : 'bg-soft'}`}>{c === 'All' ? 'Everything' : c}</a>)}
        </div>

        <section id="fit" className="py-12 sm:py-16">
          <h2 className="font-display text-6xl leading-[0.85] sm:text-7xl">Get the fit</h2>
          <div data-reveal className="mt-5 grid grid-cols-[1.2fr_1fr] gap-3 sm:gap-5">
            <img src={IMG('purple')} alt="Model in a purple tie neck blouse and teal trousers" loading="lazy" className="h-[24rem] w-full rounded-2xl object-cover object-top sm:h-[34rem]" />
            <div className="flex flex-col gap-3">
              <div className="flex-1 rounded-2xl bg-soft p-4 sm:p-6"><p className="text-xs text-muted">Top</p><p className="mt-1 font-bold leading-snug">Tie neck blouse, purple</p></div>
              <div className="flex-1 rounded-2xl bg-soft p-4 sm:p-6"><p className="text-xs text-muted">Bottom</p><p className="mt-1 font-bold leading-snug">Piped wide trousers, teal</p></div>
              <p className="px-1 text-2xl font-bold tabular-nums">{naira(look.price)}</p>
              <button type="button" onClick={() => setSheet(look)} className="flex items-center justify-between rounded-2xl bg-accent p-4 font-bold text-white sm:p-5">Add the look <Icon name="plus" className="h-5 w-5" /></button>
            </div>
          </div>
        </section>

        <section id="shop" className="pb-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-6xl leading-[0.85] sm:text-7xl">{cat === 'All' ? <>New in</> : cat}</h2>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter">
              {CATS.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${cat === c ? 'border-ink bg-ink text-white' : 'border-line'}`}>{c}</button>)}
            </div>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {list.map((p) => (
              <li key={p.id} data-reveal>
                <button type="button" onClick={() => setSheet(p)} className="group block w-full text-left">
                  <div className="card-img relative overflow-hidden bg-soft">
                    <img src={IMG(p.img)} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                    {p.tag && <span className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[0.68rem] font-bold ${p.was ? 'bg-accent text-white' : 'bg-white'}`}>{p.tag}</span>}
                  </div>
                  <p className="mt-2.5 font-semibold">{p.name}</p>
                  <p className="font-bold tabular-nums">{naira(p.price)} {p.was && <s className="ml-1 text-sm font-normal text-muted">{naira(p.was)}</s>}</p>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="birthday" data-reveal className="rounded-[1.8rem] bg-ink p-6 text-white sm:p-10">
          <h2 className="font-display text-6xl leading-[0.85] text-accent">Birthday<br />this month?</h2>
          <p className="mt-3 max-w-md text-white/85">Tell us the date and your size and we'll pick three looks for you, sent on WhatsApp.</p>
          <a href={studioLink()} target="_blank" rel="noopener" className="btn-primary mt-5 bg-accent hover:bg-accent-deep"><Icon name="gift" className="h-5 w-5" /> Get my 3 looks</a>
        </section>

        <section className="py-12">
          <div className="flex flex-col gap-4 rounded-[1.8rem] bg-soft p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex-1">
              <span className="text-accent"><Stars /></span>
              <h2 className="mt-2 font-display text-4xl">What she said</h2>
              <p className="mt-1 text-muted">Your Google reviews show here, pulled in live. Every customer gets a review link after delivery.</p>
            </div>
            <a href={studioLink()} target="_blank" rel="noopener" className="btn-ghost border-ink">Leave a review</a>
          </div>
        </section>

        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[['ruler', 'Sizes 6 to 20', 'Not sure? Ask us on WhatsApp'], ['truck', 'Lagos same day', 'Order by 1pm'], ['clock', 'Nationwide', '2 to 4 working days'], ['return', 'Easy swaps', 'Within 3 days']].map(([i, t, d]) => (
            <li key={t} data-reveal className="rounded-2xl border border-line p-4"><Icon name={i} className="h-6 w-6 text-accent" /><p className="mt-2 font-bold">{t}</p><p className="text-sm text-muted">{d}</p></li>
          ))}
        </ul>

        <section id="track" className="py-12">
          <h2 className="font-display text-5xl">Track your order</h2>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); show('Your order update is on its way to WhatsApp') }}>
            <label className="flex-1"><span className="sr-only">Order number</span><input required placeholder="Order number, e.g. MC-5120" className="h-12 w-full rounded-full border border-line px-5 outline-none focus:border-ink" /></label>
            <button className="btn-primary">Track</button>
          </form>
        </section>
      </main>

      <footer className="rounded-t-[2rem] bg-accent text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <p className="font-display text-6xl leading-[0.82]">Main<br />Character</p>
          <ul className="space-y-2 text-sm font-semibold">{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
          <ul className="space-y-2 text-sm"><li>Size guide</li><li>Delivery and returns</li><li>Contact us</li></ul>
        </div>
        <p className="border-t border-white/30 px-4 py-5 text-center text-xs">Website by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><WhatsAppIcon className="h-7 w-7" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your bag`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}
