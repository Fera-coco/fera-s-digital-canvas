import {useCallback, useMemo, useState} from 'react'
import {Icon, Stars, WhatsAppIcon} from './icons'
import {BRAND, BUDGETS, CATS, PRODUCTS, SIZES, SPOTLIGHT, type Cat, type Product, type SizeClass} from './content'
import {TrackOrder, useActiveSection} from './track'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['Shop', '#shop'], ['How to order', '#how'], ['Delivery', '#delivery'], ['Track order', '#track']] as const

function Flower({className = '', color = 'var(--color-doodle)'}: {className?: string; color?: string}) {
  return (
    <svg viewBox="0 0 60 60" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M30 26c-4-10-14-12-14-4 0 6 9 7 14 4zM34 28c9-6 18-2 13 5-4 5-11 1-13-5zM32 34c5 9 1 18-5 13-5-4-1-11 5-13zM27 33c-9 4-17-1-12-7 4-5 10 0 12 7zM30 26c2-9 11-13 12-6 1 5-6 8-12 6z" />
      <circle cx="30" cy="30" r="3" />
    </svg>
  )
}

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [cat, setCat] = useState<Cat | 'All'>('All')
  const [spot, setSpot] = useState(0)
  const [size, setSize] = useState<SizeClass | null>(null)
  const [budget, setBudget] = useState<number | null>(null)
  const active = useActiveSection(['home', 'shop', 'how', 'delivery', 'track'])
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const list = useMemo(() => PRODUCTS.filter((p) => (cat === 'All' || p.category === cat) && (!size || p.sizeClass === size) && (budget === null || (p.price >= BUDGETS[budget].min && p.price <= BUDGETS[budget].max))), [cat, size, budget])
  const filtered = cat !== 'All' || size !== null || budget !== null
  const clear = () => { setCat('All'); setSize(null); setBudget(null) }
  const spots = SPOTLIGHT.map((id) => PRODUCTS.find((p) => p.id === id)!)
  const cur = spots[spot]
  const go = (d: number) => setSpot((s) => (s + d + spots.length) % spots.length)
  const pickCat = (c: Cat) => { setCat(c); document.getElementById('shop')?.scrollIntoView({behavior: 'smooth'}) }
  const quickAdd = (p: Product) => { if (p.options) setSheet(p); else { cart.add(p.id, undefined); show(`${p.name} added to your bag`) } }
  const chip = (on: boolean) => `tiny shrink-0 border px-3 py-2.5 ${on ? 'border-ink bg-ink text-white' : 'border-ink/80'}`

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
        <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-8 lg:px-12">
          <a href="#home" className="flex items-center gap-2">
            <Flower className="h-6 w-6" color="#111" />
            <span><span className="block text-[1.1rem] font-semibold leading-none tracking-tight">arm candy</span><span className="tiny mt-1 block !text-[0.52rem] !tracking-[0.06em] text-muted">[ your online bag boutique ]</span></span>
          </a>
          <nav className="tiny hidden gap-6 text-muted lg:flex" aria-label="Main">{NAV.map(([l, h]) => <a key={l} href={h} aria-current={active === h.slice(1) ? 'page' : undefined} className={active === h.slice(1) ? 'border-b-2 border-doodle pb-0.5 text-ink' : 'hover:text-ink'}>{l}</a>)}</nav>
          <div className="flex items-center gap-1">
            <a href="#shop" className="grid h-10 w-10 place-items-center" aria-label="Search bags"><Icon name="search" className="h-5 w-5" strokeWidth={1.5} /></a>
            <button type="button" onClick={() => setBag(true)} className="relative grid h-10 w-10 place-items-center" aria-label={`Open bag, ${cart.count} items`}>
              <Icon name="bag" className="h-5 w-5" strokeWidth={1.5} />
              {cart.count > 0 && <span className="absolute right-0.5 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-doodle px-1 text-[0.6rem] font-bold text-white">{cart.count}</span>}
            </button>
            <a href={studioLink()} target="_blank" rel="noopener" className="tiny ml-1 hidden bg-blush px-3 py-2.5 !font-bold sm:block">WhatsApp</a>
            <button type="button" className="grid h-10 w-10 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><Icon name={menu ? 'close' : 'menu'} className="h-5 w-5" strokeWidth={1.5} /></button>
          </div>
        </div>
        <nav className="tiny mx-auto flex max-w-6xl gap-5 overflow-x-auto whitespace-nowrap px-4 pb-3 text-[#9a9a9a] lg:hidden" aria-label="Quick links">{NAV.map(([l, h]) => <a key={l} href={h} aria-current={active === h.slice(1) ? 'page' : undefined} className={active === h.slice(1) ? 'border-b-2 border-doodle pb-0.5 text-ink' : ''}>{l}</a>)}</nav>
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96 border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">{NAV.map(([l, h]) => <li key={l}><a href={h} onClick={() => setMenu(false)} className={`flex items-center justify-between border-b border-line py-3.5 font-semibold last:border-0 ${active === h.slice(1) ? 'text-doodle' : ''}`}>{l}<Icon name="arrow" className="h-4 w-4" /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-4 sm:px-8">
        <section className="relative mx-[calc(50%-50vw)] mt-1 h-[26rem] overflow-hidden sm:h-[34rem] lg:h-[calc(100svh-5.5rem)] lg:min-h-[32rem]">
          <img src={IMG('hero-minis')} alt="Smiling model wearing a jacket covered in colourful croc mini bags" className="zoom h-full w-full object-cover object-[center_30%]" />
          <Flower className="absolute left-4 top-5 h-12 w-12 -rotate-12" />
          <Flower className="absolute right-6 top-8 h-10 w-10 rotate-12" />
          <Flower className="absolute bottom-24 right-10 h-11 w-11" />
          <p className="hand rise absolute bottom-6 left-5 -rotate-6 text-[3rem] leading-[0.85] text-blush drop-shadow-[0_1px_8px_rgba(0,0,0,.3)] sm:text-7xl">this week's<br />bags</p>
          <a href="#shop" className="tiny absolute bottom-6 right-4 bg-white px-4 py-3 !font-bold">Shop now</a>
        </section>

        <ul className="-mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:justify-between sm:px-0">
          {CATS.map((c) => (
            <li key={c.name} className="shrink-0"><button type="button" onClick={() => pickCat(c.name)} className="flex w-[4.4rem] flex-col items-center gap-2 sm:w-24">
              <img src={IMG(c.img)} alt="" className="aspect-square w-full rounded-xl object-cover" />
              <span className={`text-[0.66rem] ${cat === c.name ? 'font-bold' : 'text-muted'}`}>{c.name}</span>
            </button></li>
          ))}
        </ul>

        <section className="relative py-12 text-center" aria-label="Choose a bag">
          <Flower className="absolute right-6 top-8 h-9 w-9 rotate-12" />
          <h2 className="hand text-[2rem] sm:text-5xl">choose a bag:</h2>
          <div className="mt-3 flex items-center justify-between sm:justify-center sm:gap-10">
            <button type="button" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center text-3xl" aria-label="Previous bag">&#8249;</button>
            <button type="button" onClick={() => setSheet(cur)} className="block" aria-label={`Open ${cur.name}`}>
              <img key={cur.id} src={IMG(cur.img)} alt={cur.alt} className="rise aspect-square w-[15.5rem] rounded-full object-cover sm:w-80" style={{objectPosition: cur.pos}} />
            </button>
            <button type="button" onClick={() => go(1)} className="grid h-11 w-11 place-items-center text-3xl" aria-label="Next bag">&#8250;</button>
          </div>
          <p className="mt-3 font-semibold">{cur.name}</p>
          <p className="text-sm text-muted tabular-nums">{naira(cur.price)}</p>
          <div className="mt-4 flex justify-center gap-2">
            {spots.map((p, i) => <button key={p.id} type="button" onClick={() => setSpot(i)} aria-label={p.name} aria-pressed={i === spot}><img src={IMG(p.img)} alt="" className={`h-12 w-12 rounded-lg object-cover ${i === spot ? 'outline outline-2 outline-offset-2 outline-doodle' : ''}`} /></button>)}
          </div>
        </section>

        <section id="shop" className="scroll-mt-28">
          <div className="flex items-end justify-between">
            <h2 className="hand text-[2rem] leading-none sm:text-5xl">{cat === 'All' ? 'just landed' : cat.toLowerCase()}</h2>
            {filtered ? <button type="button" onClick={clear} className="tiny text-muted underline underline-offset-4">Clear filters</button> : <span className="tiny text-muted">{PRODUCTS.length} bags</span>}
          </div>
          <div className="mt-4 space-y-2">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Shop by budget">
              <span className="hand shrink-0 self-center pr-1 text-xl">budget:</span>
              {BUDGETS.map((b, i) => <button key={b.label} type="button" aria-pressed={budget === i} onClick={() => setBudget(budget === i ? null : i)} className={chip(budget === i)}>{b.label}</button>)}
            </div>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Shop by size">
              <span className="hand shrink-0 self-center pr-1 text-xl">size:</span>
              {SIZES.map((z) => <button key={z} type="button" aria-pressed={size === z} onClick={() => setSize(size === z ? null : z)} className={chip(size === z)}>{z}</button>)}
            </div>
          </div>
          {list.length === 0 && <p className="mt-6 bg-blush p-5 text-center text-sm">No bags match all of those. <button type="button" onClick={clear} className="font-semibold underline">Clear filters</button></p>}
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4">
            {list.map((p) => (
              <li key={p.id} data-reveal>
                <button type="button" onClick={() => setSheet(p)} className="group block w-full text-left">
                  <div className="relative overflow-hidden bg-soft">
                    <img src={IMG(p.img)} alt={p.alt} loading="lazy" className={`aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03] ${p.stock === 0 ? 'opacity-70 grayscale-[.6]' : ''}`} style={{objectPosition: p.pos}} />
                    {p.stock !== undefined && p.stock > 0 && p.stock <= 3
                      ? <span className="tiny absolute left-2 top-2 bg-white px-2 py-1 !text-[0.56rem] !font-bold text-[#c2185b]">Only {p.stock} left</span>
                      : p.tag && p.stock !== 0 && <span className="tiny absolute left-2 top-2 bg-white px-2 py-1 !text-[0.56rem] !font-bold">{p.tag}</span>}
                    {p.stock === 0 && <span className="tiny absolute inset-x-2 bottom-2 bg-ink py-1.5 text-center !font-bold text-white">Sold out</span>}
                  </div>
                  <div className="mt-2.5 flex items-start justify-between gap-2">
                    <span className="tiny !text-[0.62rem] leading-snug">{p.name}</span>
                    <span className="whitespace-nowrap text-[0.78rem] font-semibold tabular-nums">{naira(p.price)}</span>
                  </div>
                </button>
                {p.stock === 0
                  ? <a href={studioLink()} target="_blank" rel="noopener" className="pink-btn mt-2.5 border border-ink !bg-white">Notify me on WhatsApp</a>
                  : <button type="button" onClick={() => quickAdd(p)} className="pink-btn mt-2.5">{p.options ? 'Choose colour' : 'Add to bag'}</button>}
              </li>
            ))}
            {budget === 0 && (
              <li className="flex flex-col items-center justify-center bg-blush p-4 text-center">
                <Flower className="h-10 w-10" />
                <p className="hand mt-1 text-2xl leading-none">gift idea?</p>
                <p className="mt-2 text-xs text-muted">Everything under ₦20k can be gift wrapped with a handwritten note. Just switch it on in your bag.</p>
              </li>
            )}
          </ul>
        </section>

        <section className="mt-12 grid overflow-hidden bg-blush md:grid-cols-2" data-reveal>
          <img src={IMG('pastel-stack')} alt="Model holding a stack of pastel padlock totes" loading="lazy" className="aspect-[4/5] w-full object-cover object-top md:aspect-auto md:h-[34rem]" />
          <div className="relative flex flex-col justify-center px-6 py-8 md:px-12">
            <Flower className="absolute right-5 top-5 h-12 w-12 rotate-12" />
            <p className="hand text-[2.6rem] leading-[0.9] md:text-6xl">pick your colour</p>
            <p className="mt-3 max-w-sm text-sm text-muted">The pastel padlock tote comes in pink, mint, yellow and lilac. It fits a laptop and still looks cute.</p>
            <div className="mt-5 flex gap-2.5" aria-hidden="true">
              {['#F6B8CF', '#7FD9C9', '#F6E27A', '#CDBBE8'].map((c) => <span key={c} className="h-8 w-8 rounded-full border-2 border-white shadow-sm" style={{background: c}} />)}
            </div>
            <button type="button" onClick={() => setSheet(PRODUCTS.find((p) => p.id === 'padlock-tote')!)} className="pink-btn mt-6 !w-auto self-start !bg-ink px-6 text-white">Shop the padlock tote · {naira(38000)}</button>
          </div>
        </section>

        <section id="how" className="relative mt-4 scroll-mt-28 overflow-hidden bg-blush px-5 py-7 sm:px-10">
          <Flower className="absolute -right-2 -top-2 h-16 w-16 rotate-12" />
          <h2 className="hand text-[2.1rem] leading-none">how to order</h2>
          <ol className="mt-4 space-y-2.5 text-[0.92rem]">
            <li><b>1.</b> Add your bag and pick delivery</li>
            <li><b>2.</b> Pay by card, transfer or USSD</li>
            <li><b>3.</b> We pack it and send your tracking number</li>
          </ol>
          <div id="delivery" className="mt-6 scroll-mt-28 border-t border-ink/10 pt-5">
            <h3 className="hand text-[1.8rem] leading-none">delivery</h3>
            <ul className="mt-3 space-y-2 text-[0.92rem]">
              <li><b>Lagos:</b> same day if you order by 1pm, {naira(BRAND.deliveryFee)}</li>
              <li><b>Rest of Nigeria:</b> 2 to 4 days by courier</li>
              <li><b>Free delivery</b> on orders over {naira(BRAND.freeDeliveryFrom)}</li>
            </ul>
          </div>
        </section>

        <section className="py-12 text-center">
          <div className="flex justify-center text-doodle"><Stars className="h-4 w-4" /></div>
          <p className="hand mt-2 text-[1.9rem] leading-tight">your Google reviews show here</p>
          <p className="mx-auto mt-1 max-w-xs text-sm text-muted">Pulled in live from your profile. Every customer gets a review link after delivery.</p>
        </section>

        <section id="track" className="scroll-mt-28 border-t border-line pb-12 pt-10">
          <h2 className="hand text-[2rem] leading-none">track your order</h2>
          <div className="mt-4"><TrackOrder prefix="AC" current={3} rider="Seun" steps={[{title: 'Order received', note: 'Mon, 10:02am'}, {title: 'Payment confirmed', note: 'Mon, 10:05am'}, {title: 'Gift wrapped and packed', note: 'Mon, 11:40am'}, {title: 'Out for delivery', note: 'Same day in Lagos'}, {title: 'Delivered', note: 'Enjoy your new bag'}]} inputClass="h-12 w-full border border-line px-4 text-sm outline-none focus:border-ink" buttonClass="pink-btn sm:!w-40" /></div>
        </section>
      </main>

      <footer className="border-t border-line px-4 py-10 text-center">
        <p className="text-2xl font-semibold tracking-tight">arm candy</p>
        <ul className="tiny mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-muted">{NAV.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
        <p className="mx-auto mt-5 max-w-sm text-xs text-muted">Photos are for display only. We do not own these pictures.</p>
        <p className="mt-2 text-xs text-muted">Website by <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid place-items-center rounded-full bg-[#25D366] text-white shadow-lg" style={{width: '3.25rem', height: '3.25rem'}}><WhatsAppIcon className="h-6 w-6" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your bag`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}
