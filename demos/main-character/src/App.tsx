import {useCallback, useMemo, useState} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {CATS, PRODUCTS, SIZES, type Product} from './content'
import {TrackOrder, useActiveSection} from './track'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['New in', '#new'], ['Dresses', '#shop'], ['Adire edit', '#adire'], ['Find your size', '#size'], ['Track order', '#track']] as const
const TREND = [
  {name: 'Fringe season', img: 'fringe', cat: 'Adire edit'},
  {name: 'The adire edit', img: 'adire', cat: 'Adire edit'},
  {name: 'Night out', img: 'white-corset', cat: 'Dresses'},
  {name: 'Day dates', img: 'zigzag', cat: 'Dresses'},
] as const
const UGC = ['sofa', 'suit', 'fringe', 'red-corset', 'white-corset', 'zigzag']
const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!

function Spark({className = ''}: {className?: string}) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
}
function Dots({p}: {p: Product}) {
  if (!p.colours) return <div className="h-3" />
  return <div className="flex gap-1">{p.colours.map((c) => <span key={c} className="h-3 w-3 rounded-full border-[1.5px] border-white shadow-[0_0_0_1px_#d4d4d4]" style={{background: c}} />)}</div>
}
function Price({p}: {p: Product}) {
  return <p className="text-sm tabular-nums"><b className={p.was ? 'text-sale' : ''}>{naira(p.price)}</b>{p.was && <s className="ml-1.5 text-xs text-muted">{naira(p.was)}</s>}</p>
}

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')
  const [size, setSize] = useState<string | null>(null)
  const [lookSize, setLookSize] = useState('10')
  const [saved, setSaved] = useState<string[]>([])
  const active = useActiveSection(['home', 'new', 'shop', 'adire', 'size', 'track'])
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const list = useMemo(() => PRODUCTS.filter((p) => (cat === 'All' || p.category === cat) && (!size || p.inStock.includes(size))), [cat, size])
  const inSize = size ? PRODUCTS.filter((p) => p.inStock.includes(size)).length : 0
  const newIn = PRODUCTS.filter((p) => p.tag === 'New')
  const best = ['bubble-dress', 'tweed-dress', 'pinstripe-suit', 'satin-halter'].map(byId)
  const top = byId('red-corset-top'), jeans = byId('wide-jeans')
  const heart = (p: Product) => { setSaved((s) => s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id]); show(saved.includes(p.id) ? `${p.name} removed from saved` : `${p.name} saved`) }

  const Card = ({p}: {p: Product}) => (
    <li>
      <div className="relative overflow-hidden rounded-2xl bg-soft">
        <button type="button" onClick={() => setSheet(p)} className="block w-full"><img src={IMG(p.img)} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-[1.04]" /></button>
        <button type="button" onClick={() => heart(p)} aria-pressed={saved.includes(p.id)} aria-label={`Save ${p.name}`} className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white"><Icon name="heart" className={`h-4 w-4 ${saved.includes(p.id) ? 'fill-accent text-accent' : ''}`} /></button>
        {p.tag && <span className={`absolute left-2 top-2 rounded-md px-2 py-0.5 text-[0.68rem] font-extrabold uppercase text-white ${p.was ? 'bg-sale' : 'bg-ink'}`}>{p.tag}</span>}
      </div>
      <div className="mt-2"><Dots p={p} /></div>
      <button type="button" onClick={() => setSheet(p)} className="mt-1.5 block text-left text-sm font-bold leading-snug">{p.name}</button>
      <Price p={p} />
    </li>
  )

  return (
    <>
      <p className="flex justify-between bg-ink px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-wide text-white sm:justify-center sm:gap-6"><span>Free Lagos delivery over ₦70,000</span><a href="#new" className="text-accent">Shop now ›</a></p>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-none items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><Icon name={menu ? 'close' : 'menu'} className="h-6 w-6" /></button>
          <a href="#home" className="flex items-center font-display text-[1.7rem] leading-none">Main<Spark className="mx-0.5 h-5 w-5 text-accent" />Character</a>
          <div className="flex items-center">
            <a href="#shop" className="hidden h-11 w-11 place-items-center sm:grid" aria-label="Search the shop"><Icon name="search" className="h-5 w-5" /></a>
            <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={`Open bag, ${cart.count} items`}>
              <Icon name="bag" className="h-6 w-6" />
              {cart.count > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.68rem] font-bold text-white">{cart.count}</span>}
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-none gap-5 overflow-x-auto px-4 pb-2.5 text-[0.8rem] font-bold sm:px-8 lg:px-12 lg:justify-center" aria-label="Main">
          {NAV.map(([l, h]) => <a key={h} href={h} aria-current={active === h.slice(1) ? 'page' : undefined} className={`flex-none pb-1 ${active === h.slice(1) ? 'border-b-2 border-ink' : 'nav-link'}`}>{l}</a>)}
          <a href="#adire" className="flex-none pb-1 text-sale">Sale</a>
        </nav>
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-[30rem] border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className={`flex items-center justify-between border-b border-line py-3 font-display text-3xl last:border-0 ${active === h.slice(1) ? 'text-accent' : ''}`}>{l}<Icon name="arrow" className="h-5 w-5 text-accent" /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home">
        <section>
          {/* Phones and tablets: three photos with one big line */}
          <div className="relative h-[calc(100svh-8.5rem)] min-h-[32rem] max-h-[46rem] bg-ink lg:hidden">
            <div className="grid h-full grid-cols-3 gap-[3px]">
              <button type="button" onClick={() => setSheet(byId('corset-mini'))} aria-label="See the corset mini dress"><img src={IMG('white-corset')} alt="" className="zoom h-full w-full object-cover object-[50%_25%]" /></button>
              <button type="button" onClick={() => setSheet(byId('red-corset-top'))} aria-label="See the red tweed corset top"><img src={IMG('red-corset')} alt="" className="zoom h-full w-full object-cover object-[50%_14%]" /></button>
              <button type="button" onClick={() => setSheet(byId('zigzag-mini'))} aria-label="See the zigzag lace-up mini"><img src={IMG('zigzag')} alt="" className="zoom h-full w-full object-cover object-[50%_40%]" /></button>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(0,0,0,.78))]" />
            <div className="absolute inset-x-3.5 bottom-5 text-white sm:inset-x-8">
              <h1 className="rise font-display text-[clamp(4rem,20vw,8rem)] leading-[0.86]">Be the main<br />character</h1>
              <div className="rise mt-3 flex flex-col items-start gap-3">
                <p className="text-[0.8rem] opacity-85">Night out, day date, owambe. Pick your moment.</p>
                <a href="#new" className="inline-flex h-11 flex-none items-center rounded-full bg-white px-5 text-sm font-bold text-ink">Shop now</a>
              </div>
            </div>
          </div>
          {/* Laptops: words beside the photos */}
          <div className="hidden h-[calc(100svh-11.4rem)] min-h-[30rem] grid-cols-[1.1fr_1fr_0.8fr] gap-1 overflow-hidden lg:grid">
            <div className="flex flex-col justify-center gap-[3vh] py-[4vh] pl-12 pr-8 xl:pl-16">
              <p className="rise text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-accent">New drop · December</p>
              <h1 className="rise font-display text-[min(13vh,7.4vw)] leading-[0.86]">Be the<br />main<br /><span className="text-accent">character</span></h1>
              <p className="rise max-w-sm text-muted xl:text-lg">Dresses, sets and tops for every owambe, dinner and date.</p>
              <div className="rise flex gap-2">
                <a href="#new" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-sm font-bold text-white transition hover:bg-accent">Shop the drop</a>
                <a href="#size" className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink px-6 text-sm font-bold transition hover:bg-ink hover:text-white">Find your size</a>
              </div>
            </div>
            <button type="button" onClick={() => setSheet(byId('red-corset-top'))} className="block h-full min-h-0 overflow-hidden" aria-label="See the red tweed corset top"><img src={IMG('red-corset')} alt="Woman in a red tweed corset top and wide leg jeans" className="zoom h-full w-full object-cover object-[50%_14%] transition duration-700 hover:scale-[1.03]" /></button>
            <div className="grid min-h-0 grid-rows-2 gap-1">
              <button type="button" onClick={() => setSheet(byId('corset-mini'))} className="block h-full min-h-0 overflow-hidden" aria-label="See the corset mini dress"><img src={IMG('white-corset')} alt="Woman in an ivory corset mini dress" className="h-full w-full object-cover object-[50%_30%] transition duration-700 hover:scale-[1.03]" /></button>
              <button type="button" onClick={() => setSheet(byId('zigzag-mini'))} className="block h-full min-h-0 overflow-hidden" aria-label="See the zigzag lace-up mini"><img src={IMG('zigzag')} alt="Green zigzag stripe mini dress" className="h-full w-full object-cover object-[50%_40%] transition duration-700 hover:scale-[1.03]" /></button>
            </div>
          </div>
          <div className="overflow-hidden bg-ink py-2.5 text-white" aria-hidden="true">
            <div className="marquee flex w-max gap-4 font-display text-lg">{Array.from({length: 16}, (_, i) => <span key={i} className="flex items-center gap-4">New drop<Spark className="h-3.5 w-3.5 text-accent" /></span>)}</div>
          </div>
        </section>

        <section className="py-8">
          <h2 className="mx-auto max-w-none px-4 font-display text-[2rem] sm:px-8 lg:px-12">The trend report</h2>
          <ul className="mx-auto mt-3 flex max-w-none snap-x gap-2 overflow-x-auto px-4 pb-2 sm:px-8 lg:px-12 lg:grid lg:grid-cols-4">
            {TREND.map((t) => (
              <li key={t.name} className="w-40 flex-none snap-start lg:w-auto">
                <a href="#shop" onClick={() => { setCat(t.cat); setSize(null) }} className="group block">
                  <div className="overflow-hidden"><img src={IMG(t.img)} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                  <p className="mt-2 text-[0.82rem] font-bold">{t.name} ›</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="new" className="py-4">
          <div className="mx-auto flex max-w-none items-center justify-between px-4 sm:px-8 lg:px-12"><h2 className="font-display text-[2rem]">New arrival</h2><a href="#shop" onClick={() => setCat('All')} className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-bold text-white">See all</a></div>
          <ul className="mx-auto mt-3 flex max-w-none snap-x gap-2.5 overflow-x-auto px-4 pb-2 sm:px-8 lg:px-12 lg:grid lg:grid-cols-3">
            {newIn.map((p) => (
              <li key={p.id} className="w-64 flex-none snap-start lg:w-auto">
                <button type="button" onClick={() => setSheet(p)} className="flex w-full gap-3 rounded-2xl bg-soft p-2.5 text-left transition hover:bg-line">
                  <img src={IMG(p.img)} alt={p.alt} loading="lazy" className="h-28 w-[5.5rem] flex-none rounded-lg bg-white object-cover" />
                  <span className="flex flex-col py-0.5"><b className="leading-snug">{p.name}</b><span className="text-xs tracking-wider text-[#FFB800]">★★★★★</span><span className="text-[0.7rem] text-muted">({p.stars} reviews)</span><b className="mt-auto tabular-nums">{naira(p.price)}</b></span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-none px-4 py-8 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between"><h2 className="font-display text-[2rem]">Best seller</h2><a href="#shop" onClick={() => setCat('All')} className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-bold text-white">See all</a></div>
          <ul className="mt-3 grid grid-cols-2 gap-x-2.5 gap-y-6 lg:grid-cols-4">{best.map((p) => <Card key={p.id} p={p} />)}</ul>
        </section>

        <section id="adire" className="relative h-[27rem] overflow-hidden lg:h-[34rem]">
          <img src={IMG('adire')} alt="Two women in green and blue adire hooded kaftans on a blue background" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_40%] lg:object-[50%_30%]" />
          <div className="relative mx-auto max-w-none px-[1.1rem] pt-7 text-white sm:px-8 lg:px-12 lg:pt-16">
            <p className="font-display text-2xl text-[#c8f26a]">20% off</p>
            <h2 className="font-display text-[3.4rem] leading-[0.86] lg:text-8xl">The adire<br />edit</h2>
            <p className="mt-2 max-w-[11rem] text-[0.82rem] opacity-90 lg:max-w-xs lg:text-base">Hand-dyed in Abeokuta, made for Lagos.</p>
            <a href="#shop" onClick={() => { setCat('Adire edit'); setSize(null) }} className="mt-4 inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-bold text-ink transition hover:bg-accent hover:text-white">Shop the edit</a>
          </div>
        </section>

        <section className="mx-auto max-w-none px-4 py-10 sm:px-8 lg:px-12">
          <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-accent lg:text-center">Shop the look</p>
          <h2 className="font-display text-[2rem] lg:text-center lg:text-5xl">Get the whole fit</h2>
          <div className="mt-4 grid grid-cols-[minmax(0,10.5rem)_1fr] gap-3 sm:grid-cols-[16rem_1fr] lg:mx-auto lg:mt-8 lg:max-w-4xl lg:grid-cols-[22rem_1fr] lg:gap-6">
            <div className="relative">
              <img src={IMG('red-corset')} alt={top.alt} loading="lazy" className="h-64 w-full rounded-2xl object-cover object-[50%_22%] sm:h-96 lg:h-[30rem]" />
              <button type="button" onClick={() => setSheet(top)} aria-label={`See ${top.name}`} className="absolute left-[52%] top-[27%] grid h-6 w-6 place-items-center rounded-full bg-white text-sm font-extrabold shadow-[0_0_0_6px_rgba(255,255,255,.4)]">+</button>
              <button type="button" onClick={() => setSheet(jeans)} aria-label={`See ${jeans.name}`} className="absolute left-[38%] top-[68%] grid h-6 w-6 place-items-center rounded-full bg-white text-sm font-extrabold shadow-[0_0_0_6px_rgba(255,255,255,.4)]">+</button>
            </div>
            <div className="flex flex-col gap-2 text-[0.82rem]">
              {[top, jeans].map((p) => <button key={p.id} type="button" onClick={() => setSheet(p)} className="rounded-xl border border-line p-2.5 text-left hover:border-ink"><b>{p.name}</b><br />{naira(p.price)}</button>)}
              <label className="text-xs font-semibold text-muted">Your size<select value={lookSize} onChange={(e) => setLookSize(e.target.value)} className="mt-1 h-10 w-full rounded-xl border border-line bg-white px-2 text-sm font-bold text-ink outline-none focus:border-ink">{SIZES.map((s) => <option key={s} value={s}>UK {s}</option>)}</select></label>
              <p className="mt-auto"><span className="block text-xs text-muted">Full look</span><b className="text-lg tabular-nums">{naira(top.price + jeans.price)}</b></p>
              <button type="button" onClick={() => { cart.add(top.id, `UK ${lookSize}`); cart.add(jeans.id, `UK ${lookSize}`); show(`The full look in UK ${lookSize} added to your bag`) }} className="h-11 rounded-full bg-accent text-sm font-bold text-white transition hover:bg-accent-deep">Add both to bag</button>
            </div>
          </div>
        </section>

        <section id="size" className="mx-auto max-w-none px-4 pb-4 sm:px-8 lg:px-12">
          <h2 className="font-display text-[2rem]">Find your size</h2>
          <p className="mt-1 text-[0.82rem] text-muted">Tap your UK size and we only show what's in stock for you.</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {SIZES.map((s) => <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(size === s ? null : s)} className={`h-10 rounded-full border-[1.5px] border-ink px-3.5 text-xs font-bold transition ${size === s ? 'bg-ink text-white' : 'hover:bg-soft'}`}>UK {s}</button>)}
          </div>
          {size && <a href="#shop" className="mt-3 inline-block text-[0.82rem] font-bold text-accent">{inSize} pieces in UK {size} ›</a>}
        </section>

        <section id="shop" className="mx-auto max-w-none px-4 py-8 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-3"><h2 className="font-display text-[2rem]">Shop all</h2>{size && <button type="button" onClick={() => setSize(null)} className="rounded-full bg-soft px-3 py-1.5 text-xs font-bold">UK {size} ✕</button>}</div>
          <div className="-mx-4 mt-3 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
            {CATS.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`h-9 flex-none rounded-full px-4 text-xs font-bold transition ${cat === c ? 'bg-ink text-white' : 'bg-soft hover:bg-line'}`}>{c}</button>)}
          </div>
          {list.length ? <ul className="mt-5 grid grid-cols-2 gap-x-2.5 gap-y-6 lg:grid-cols-4">{list.map((p) => <Card key={p.id} p={p} />)}</ul>
            : <p className="mt-6 rounded-2xl bg-soft p-6 text-center text-sm">Nothing in UK {size} here yet. <a href={studioLink()} target="_blank" rel="noopener" className="font-bold underline">Ask us on WhatsApp</a> and we'll find it for you.</p>}
        </section>

        <section className="relative h-64 overflow-hidden lg:h-96">
          <img src={IMG('trio')} alt="Three women in striped woven outfits laughing" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.55),transparent_60%)]" />
          <div className="absolute bottom-5 left-[1.1rem] text-white sm:left-8 lg:left-[8%]"><h2 className="font-display text-5xl leading-[0.86] lg:text-7xl">Made in<br />Lagos</h2><p className="mt-1.5 text-xs opacity-90 lg:text-sm">Pieces from Nigerian designers</p></div>
        </section>

        <section className="py-8">
          <div className="mx-auto flex max-w-none items-center justify-between gap-2 px-4 sm:px-8 lg:px-12"><h2 className="font-display text-[1.9rem]">#MainCharacterNG</h2><span className="text-[0.7rem] font-bold">Tag us to be featured</span></div>
          <ul className="mx-auto mt-3 grid max-w-none grid-cols-3 gap-[3px] lg:grid-cols-6">{UGC.map((im) => <li key={im}><img src={IMG(im)} alt="" loading="lazy" className="aspect-square w-full object-cover" /></li>)}</ul>
        </section>

        <section className="mx-auto max-w-3xl px-4 pb-8 text-center sm:px-8 lg:px-12">
          <span className="tracking-widest text-accent">★★★★★</span>
          <p className="mt-2 font-display text-2xl leading-tight sm:text-3xl">Your Google reviews show here, pulled in live from your profile.</p>
          <a href={studioLink()} target="_blank" rel="noopener" className="mt-3 inline-block text-sm font-bold underline underline-offset-4">Write a review</a>
        </section>

        <section id="track" className="mx-auto max-w-none px-4 pb-12 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-soft p-5 sm:p-8">
            <h2 className="font-display text-[2rem]">Track your order</h2>
            <div className="mt-3"><TrackOrder prefix="MC" current={3} rider="Ifeanyi" steps={[{title: 'Order received', note: 'Fri, 8:47pm'}, {title: 'Payment confirmed', note: 'Fri, 8:52pm'}, {title: 'Checked and packed', note: 'Sat, 10:15am'}, {title: 'Out for delivery', note: 'Lagos dispatch'}, {title: 'Delivered', note: 'Ready for your moment'}]} inputClass="h-12 w-full rounded-full border border-line bg-white px-5 outline-none focus:border-ink" buttonClass="h-12 rounded-full bg-ink px-8 text-sm font-bold text-white transition hover:bg-accent" /></div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-center text-white">
        <div className="px-4 pt-10 sm:px-8 lg:px-12 lg:pt-14">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 text-[0.82rem] leading-8 lg:grid-cols-4 lg:text-sm">
            <div><p className="font-bold text-accent">Shop</p><ul>{NAV.slice(0, 4).map(([l, h]) => <li key={h}><a href={h} className="hover:text-accent">{l}</a></li>)}</ul></div>
            <div><p className="font-bold text-accent">Help</p><ul><li><a href="#track" className="hover:text-accent">Track order</a></li><li><a href="#size" className="hover:text-accent">Size guide</a></li><li>Returns in 7 days</li><li><a href={studioLink()} target="_blank" rel="noopener" className="hover:text-accent">WhatsApp us</a></li></ul></div>
            <div><p className="font-bold text-accent">Visit</p><ul><li>Lekki Phase 1, Lagos</li><li>Mon to Sat, 10am to 7pm</li><li>Pickup available</li></ul></div>
            <div><p className="font-bold text-accent">Pay with</p><ul><li>Card</li><li>Bank transfer</li><li>USSD</li></ul></div>
          </div>
          <p className="mt-10 whitespace-nowrap font-display text-[19vw] leading-[0.84] lg:mt-14 lg:text-[13.6vw]">Main<br className="lg:hidden" /> <span className="text-accent">Character</span></p>
          <p className="py-5 text-[0.7rem] text-white/60">Photos are for display only. We do not own these pictures.</p>
        </div>
        <p className="border-t border-white/15 px-4 py-4 text-xs text-white/60">Website by <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><WhatsAppIcon className="h-7 w-7" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your bag`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}
