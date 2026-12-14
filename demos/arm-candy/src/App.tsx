import {useCallback, useMemo, useState} from 'react'
import {Icon, Stars, WhatsAppIcon} from './icons'
import {CATS, PRODUCTS, type Product} from './content'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['Shop', '#shop'], ['New in', '#new'], ['Under ₦25k', '#edit'], ['Track order', '#track']] as const

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [q, setQ] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const list = useMemo(
    () => PRODUCTS.filter((p) => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase())),
    [cat, q],
  )
  const dome = PRODUCTS.find((p) => p.id === 'dome')!

  return (
    <>
      <p className="bg-ink px-4 py-2.5 text-center text-[0.78rem] font-semibold text-white">Same-day Lagos delivery before 1pm · Pay by card, transfer or USSD</p>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-8">
          <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <Icon name={menu ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
          <a href="#home" className="flex-1 text-2xl font-extrabold tracking-tight lg:flex-none">arm candy<span className="text-pop">.</span></a>
          <nav className="mx-auto hidden gap-7 text-sm font-bold text-muted lg:flex" aria-label="Main">
            {NAV.map(([l, h]) => <a key={h} href={h} className="nav-link hover:text-ink">{l}</a>)}
          </nav>
          <button type="button" onClick={() => setSearchOpen((o) => !o)} className="grid h-11 w-11 place-items-center" aria-label={searchOpen ? 'Close search' : 'Search bags'} aria-expanded={searchOpen}>
            <Icon name={searchOpen ? 'close' : 'search'} className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={`Open bag, ${cart.count} items`}>
            <Icon name="bag" className="h-6 w-6" />
            {cart.count > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-pop px-1 text-[0.68rem] font-bold text-white">{cart.count}</span>}
          </button>
        </div>
        {searchOpen && (
          <div className="mx-auto max-w-6xl px-4 pb-3 sm:px-8">
            <label className="flex h-12 items-center gap-2 rounded-xl bg-soft px-4 text-muted">
              <Icon name="search" className="h-5 w-5" />
              <span className="sr-only">Search bags</span>
              <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); if (e.target.value) document.getElementById('shop')?.scrollIntoView({behavior: 'smooth'}) }} placeholder="Search mini bags, chain bags, crossbody" className="h-full flex-1 bg-transparent text-ink outline-none" />
            </label>
          </div>
        )}
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96 border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className="flex items-center justify-between border-b border-line py-3.5 text-xl font-bold last:border-0">{l}<Icon name="arrow" className="h-5 w-5" /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-4 sm:px-8">

        <section id="new" className="relative mt-4 h-[34rem] overflow-hidden rounded-3xl sm:h-[38rem]">
          <img src={IMG('trio')} alt="Pink, white and orange dome top handle bags" className="zoom absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/0 sm:bg-gradient-to-r sm:from-black/60 sm:via-black/20" />
          <div className="rise absolute inset-x-5 bottom-6 text-white sm:inset-x-auto sm:bottom-auto sm:left-12 sm:top-1/2 sm:max-w-md sm:-translate-y-1/2">
            <p className="text-xs font-extrabold tracking-[0.14em] text-white/85">NEW DROP</p>
            <h1 className="mt-2 text-[2.6rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">One shape.<br />All the shades.</h1>
            <p className="mt-3 text-white/90">The Dome top handle in 6 colours, {naira(dome.price)}.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={() => setSheet(dome)} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-ink">Shop the drop <Icon name="arrow" className="h-5 w-5" /></button>
              <a href="#shop" className="inline-flex h-12 items-center rounded-full border border-white/70 px-6 font-bold">See all bags</a>
            </div>
          </div>
        </section>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
          <a href="#shop" className="relative block h-48 overflow-hidden rounded-3xl sm:h-72"><img src={IMG('lilac-model')} alt="Woman holding a lilac top handle bag" className="h-full w-full object-cover" /><span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-sm font-bold">New in</span></a>
          <a href="#edit" className="relative block h-48 overflow-hidden rounded-3xl sm:h-72"><img src={IMG('rocks')} alt="Green, pink and orange bags among flowers" className="h-full w-full object-cover" /><span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-sm font-bold">Under ₦25k</span></a>
        </div>

        <ul className="-mx-4 mt-6 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:justify-between sm:px-0">
          {([['Mini bags', 'lilac-flap'], ['Chain bags', 'heart'], ['Crossbody', 'yellow-green'], ['Top handle', 'stack'], ['Pouches', 'clothesline']] as const).map(([c, img]) => (
            <li key={c} className="shrink-0">
              <a href="#shop" onClick={() => setCat(c)} className="flex flex-col items-center gap-2 text-xs font-bold">
                <img src={IMG(img)} alt="" className="h-[4.5rem] w-[4.5rem] rounded-full object-cover sm:h-24 sm:w-24" />{c}
              </a>
            </li>
          ))}
        </ul>

        <section id="shop" className="py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{cat === 'All' ? 'Just landed' : cat}</h2>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
              {CATS.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${cat === c ? 'bg-ink text-white' : 'bg-soft'}`}>{c}</button>)}
            </div>
          </div>
          {list.length === 0 && <p className="mt-8 rounded-2xl bg-soft p-6 text-center text-muted">No bags match "{q}". Try "mini" or "chain".</p>}
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {list.map((p) => (
              <li key={p.id} data-reveal>
                <button type="button" onClick={() => setSheet(p)} className="group block w-full text-left">
                  <div className="card-img relative overflow-hidden bg-soft">
                    <img src={IMG(p.img)} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                    {p.tag && <span className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[0.68rem] font-extrabold ${p.was ? 'bg-pop text-white' : 'bg-white'}`}>{p.tag}</span>}
                    <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white"><Icon name="heart" className="h-4 w-4" /></span>
                  </div>
                  <span className="mt-2.5 flex gap-1.5" aria-label={`${p.colours.length} colours`}>
                    {p.colours.map((c) => <span key={c} className="h-3.5 w-3.5 rounded-full border-2 border-white ring-1 ring-[#d4d4d4]" style={{background: c}} />)}
                  </span>
                  <p className="mt-1.5 text-[0.95rem] font-bold">{p.name}</p>
                  <p className="font-extrabold tabular-nums">{naira(p.price)} {p.was && <s className="ml-1 text-sm font-medium text-muted">{naira(p.was)}</s>}</p>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="edit" data-reveal className="grid overflow-hidden rounded-3xl bg-soft md:grid-cols-2">
          <img src={IMG('picnic')} alt="Pastel bags laid out on a picnic blanket" className="h-64 w-full object-cover md:h-full" />
          <div className="p-6 sm:p-10">
            <h2 className="text-3xl font-extrabold tracking-tight">Under ₦25,000</h2>
            <p className="mt-2 text-muted">Cute minis for brunch, church and everything in between.</p>
            <ul className="mt-5 space-y-3">
              {PRODUCTS.filter((p) => p.price < 25000).map((p) => (
                <li key={p.id}><button type="button" onClick={() => setSheet(p)} className="flex w-full items-center gap-3 rounded-2xl bg-white p-2 text-left"><img src={IMG(p.img)} alt="" className="h-14 w-14 rounded-xl object-cover" /><span className="flex-1 font-bold">{p.name}</span><span className="pr-2 font-extrabold tabular-nums">{naira(p.price)}</span></button></li>
              ))}
            </ul>
          </div>
        </section>

        <ul className="grid grid-cols-2 gap-3 py-10 lg:grid-cols-4">
          {[['truck', 'Lagos same day', 'Order before 1pm'], ['clock', 'Nationwide', '2 to 4 working days'], ['shield', 'Pay safely', 'Card, transfer, USSD'], ['return', 'Easy swaps', 'Within 3 days']].map(([i, t, d]) => (
            <li key={t} data-reveal className="rounded-2xl border border-line p-4"><Icon name={i} className="h-6 w-6" /><p className="mt-2 font-extrabold">{t}</p><p className="text-sm text-muted">{d}</p></li>
          ))}
        </ul>

        <section data-reveal className="flex flex-col gap-4 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink"><Icon name="check" className="h-6 w-6" strokeWidth={2.4} /></span>
          <div className="flex-1">
            <span className="text-[#FFD400]"><Stars /></span>
            <p className="mt-1 text-white/85">Your Google reviews show here, pulled in live. Happy customers get a review link on WhatsApp after delivery.</p>
          </div>
          <a href={studioLink()} target="_blank" rel="noopener" className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-extrabold text-ink">Read reviews</a>
        </section>

        <section id="track" data-reveal className="my-10 rounded-3xl border border-line p-6 sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-tight">Track your order</h2>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); show('Your order update is on its way to WhatsApp') }}>
            <label className="flex-1"><span className="sr-only">Order number</span><input required placeholder="Order number, e.g. AC-2041" className="h-12 w-full rounded-full border border-line px-5 outline-none focus:border-ink" /></label>
            <button className="btn-primary">Track</button>
          </form>
        </section>
      </main>

      <footer className="bg-soft">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><p className="text-3xl font-extrabold tracking-tight">arm candy<span className="text-pop">.</span></p><p className="mt-2 max-w-xs text-sm text-muted">Cute bags for every outing. Lagos and nationwide.</p></div>
          <ul className="space-y-2 text-sm font-bold">{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
          <ul className="space-y-2 text-sm text-muted"><li>Payments</li><li>Delivery and returns</li><li>Contact us</li></ul>
        </div>
        <p className="border-t border-line px-4 py-5 text-center text-xs text-muted">Website by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><WhatsAppIcon className="h-7 w-7" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your bag`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}
