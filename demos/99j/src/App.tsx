import {useCallback, useMemo, useState} from 'react'
import {Icon, Stars, WhatsAppIcon} from './icons'
import {PRODUCTS, TEXTURES, type Product} from './content'
import {TrackOrder, useActiveSection} from './track'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['Wigs', '#shop'], ['Bundles', '#bundles'], ['Custom colour', '#custom'], ['Track order', '#track']] as const
const CIRCLES = [['Straight', 'sleek-bob'], ['Body wave', 'highlight-bw'], ['Deep wave', 'loose-deep'], ['Curly', 'pixie-curl']] as const

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const active = useActiveSection(['home', 'shop', 'custom', 'bundles', 'track'])
  const [toast, show] = useToast()
  const [tex, setTex] = useState<(typeof TEXTURES)[number]>('All')
  const [all, setAll] = useState(false)
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const wigs = useMemo(() => PRODUCTS.filter((p) => p.category === 'Wigs' && (tex === 'All' || p.texture === tex)), [tex])
  const shown = all || tex !== 'All' ? wigs : wigs.slice(0, 4)
  const bundles = PRODUCTS.filter((p) => p.category !== 'Wigs')
  const pick = (t: (typeof TEXTURES)[number]) => { setTex(t); document.getElementById('shop')?.scrollIntoView({behavior: 'smooth'}) }

  return (
    <>
      <p className="caps bg-ink px-4 py-2.5 text-center !text-[0.6rem] text-white">Same-day delivery in Lagos · Order by 12pm</p>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
          <div className="flex items-center">
            <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              <Icon name={menu ? 'close' : 'menu'} className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <nav className="hidden gap-7 lg:flex" aria-label="Main">{NAV.slice(0, 3).map(([l, h]) => <a key={h} href={h} aria-current={active === h.slice(1) ? 'page' : undefined} className={`caps nav-link !text-[0.62rem] ${active === h.slice(1) ? 'border-b border-ink pb-0.5 text-ink' : ''}`}>{l}</a>)}</nav>
          </div>
          <a href="#home" className="disp pl-[0.3em] text-[1.6rem] tracking-[0.3em]">99J</a>
          <div className="flex items-center justify-end gap-1">
            <nav className="mr-5 hidden gap-7 lg:flex" aria-label="More">{NAV.slice(3).map(([l, h]) => <a key={h} href={h} aria-current={active === h.slice(1) ? 'page' : undefined} className={`caps nav-link !text-[0.62rem] ${active === h.slice(1) ? 'border-b border-ink pb-0.5 text-ink' : ''}`}>{l}</a>)}</nav>
            <a href="#shop" className="grid h-11 w-11 place-items-center" aria-label="Search wigs"><Icon name="search" className="h-5 w-5" strokeWidth={1.4} /></a>
            <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={`Open bag, ${cart.count} items`}>
              <Icon name="bag" className="h-5 w-5" strokeWidth={1.4} />
              {cart.count > 0 && <span className="absolute right-1 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-pink px-1 text-[0.6rem] font-semibold text-white">{cart.count}</span>}
            </button>
          </div>
        </div>
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96 border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className={`disp flex items-center justify-between border-b border-line py-4 text-xl last:border-0 ${active === h.slice(1) ? 'text-pink' : ''}`}>{l}<Icon name="arrow" className="h-4 w-4" strokeWidth={1.4} /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home">
        <section className="relative h-[35rem] overflow-hidden bg-soft sm:h-[42rem]">
          <img src={IMG('hero-duo')} alt="Two models, one in a platinum blonde wig and one in a long jet black straight wig" className="zoom absolute inset-0 h-full w-full object-cover object-[center_25%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/50" />
          <div className="rise absolute inset-x-0 bottom-9 px-4 text-center text-white sm:bottom-14">
            <p className="caps !text-[0.6rem]">Raw hair, HD lace</p>
            <h1 className="disp mt-3 text-[2.4rem] sm:text-6xl">Luxury hair,</h1>
            <p className="script -mt-2 text-[2.8rem] leading-tight sm:text-7xl">made to be seen</p>
            <a href="#shop" className="btn-line on-dark mt-4">Shop wigs</a>
          </div>
        </section>
        <p className="caps border-b border-line py-3 text-center !text-[0.6rem] text-muted">100% raw hair · HD lace · Ships from Lagos</p>

        <section className="mx-auto max-w-6xl px-3 pt-12 sm:px-8 sm:pt-16">
          <div className="text-center"><p className="caps text-pink">Shop by</p><h2 className="disp mt-2 text-[1.7rem] sm:text-4xl">Texture</h2></div>
          <ul className="mx-auto mt-6 grid max-w-xl grid-cols-4 gap-2">
            {CIRCLES.map(([t, img]) => (
              <li key={t}><button type="button" onClick={() => pick(t)} className="group flex w-full flex-col items-center gap-2.5">
                <img src={IMG(img)} alt="" className={`aspect-square w-[4.6rem] rounded-full object-cover ring-1 ring-offset-2 transition sm:w-28 ${tex === t ? 'ring-pink' : 'ring-transparent group-hover:ring-line'}`} />
                <span className="caps !text-[0.58rem] !tracking-[0.18em]">{t}</span>
              </button></li>
            ))}
          </ul>
        </section>

        <section id="shop" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-14 sm:px-8">
          <div className="text-center"><p className="caps text-pink">{tex === 'All' ? 'New in' : 'Texture'}</p><h2 className="disp mt-2 text-[1.7rem] sm:text-4xl">{tex === 'All' ? 'Bestsellers' : tex}</h2></div>
          {tex !== 'All' && <p className="mt-3 text-center"><button type="button" onClick={() => setTex('All')} className="caps !text-[0.6rem] underline underline-offset-4">Show every texture</button></p>}
          <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {shown.map((p) => <li key={p.id}><Tile p={p} onOpen={() => setSheet(p)} /></li>)}
          </ul>
          {tex === 'All' && !all && <p className="mt-9 text-center"><button type="button" onClick={() => setAll(true)} className="btn-line">View all</button></p>}
        </section>

        <section id="custom" className="mt-16 bg-blush px-6 py-14 text-center sm:py-20">
          <div className="mx-auto mb-8 grid max-w-md grid-cols-2 gap-3">
            <img src={IMG('burgundy-bob')} alt="Burgundy layered bob wig on a mannequin" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <img src={IMG('blonde-waves')} alt="Platinum blonde wig in Hollywood waves" loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
          </div>
          <h2 className="disp text-[1.6rem] sm:text-4xl">Your colour,</h2>
          <p className="script -mt-1 text-[2.3rem] leading-tight text-pink sm:text-6xl">your length</p>
          <p className="mx-auto mt-3 max-w-sm text-[0.9rem] leading-relaxed text-muted">99J, honey, copper or ginger. Built to order and fitted with you on a video call. Ready in 5 working days.</p>
          <a href={studioLink()} target="_blank" rel="noopener" className="btn-line mt-6">Start a custom unit</a>
        </section>

        <section id="bundles" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:px-8">
          <div className="text-center"><p className="caps text-pink">Raw and single donor</p><h2 className="disp mt-2 text-[1.7rem] sm:text-4xl">Bundles &amp; ponytails</h2></div>
          <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-5">
            {bundles.map((p) => <li key={p.id}><Tile p={p} onOpen={() => setSheet(p)} /></li>)}
          </ul>
          <div className="mt-12 border border-ink px-6 py-9 text-center">
            <p className="caps text-pink">Bundle deal</p>
            <p className="disp mt-2 text-[1.5rem] sm:text-3xl">3 bundles + closure</p>
            <p className="mt-2 font-display text-2xl"><s className="mr-2 text-lg text-muted">{naira(245000)}</s>{naira(210000)}</p>
            <a href={studioLink()} target="_blank" rel="noopener" className="btn-line mt-5">Build your deal</a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-8">
          <ul className="grid gap-8 border-y border-line py-10 text-center sm:grid-cols-3">
            {[['shield', '100% raw hair', 'Single donor. Colour it, curl it, keep it for years.'], ['sparkle', 'HD lace', 'Pre-plucked, melts on every skin tone.'], ['truck', 'Same day in Lagos', 'Order by 12pm. Nationwide in 2 to 4 days.']].map(([i, t, d]) => (
              <li key={t} data-reveal><Icon name={i} className="mx-auto h-6 w-6" strokeWidth={1.3} /><p className="caps mt-3">{t}</p><p className="mx-auto mt-2 max-w-[16rem] text-sm text-muted">{d}</p></li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-14 text-center">
          <p className="caps text-pink">Reviews</p>
          <div className="mt-3 flex justify-center text-ink"><Stars className="h-3.5 w-3.5" /></div>
          <p className="disp mt-4 text-[1.35rem] leading-snug sm:text-3xl" style={{textTransform: 'none', letterSpacing: 0}}><i>Your customers' Google reviews show here, pulled in live from your profile.</i></p>
          <a href={studioLink()} target="_blank" rel="noopener" className="btn-line mt-6">Leave a review</a>
        </section>

        <section id="track" className="mx-auto max-w-xl scroll-mt-20 px-6 pb-16 text-center">
          <h2 className="disp text-[1.5rem] sm:text-3xl">Track your order</h2>
          <div className="mt-5"><TrackOrder prefix="99J" current={3} steps={[{title: 'Order received', note: 'Mon, 9:14am'}, {title: 'Payment confirmed', note: 'Mon, 9:20am'}, {title: 'Wig styled and packed', note: 'Mon, 1:05pm'}, {title: 'Out for delivery', note: 'With our Lagos rider'}, {title: 'Delivered', note: 'Signed for at your door'}]} inputClass="h-12 w-full border border-line px-4 text-sm outline-none focus:border-ink" buttonClass="btn-line bg-ink text-white hover:!bg-white hover:!text-ink" /></div>
        </section>
      </main>

      <footer className="border-t border-line px-4 py-12 text-center">
        <p className="disp pl-[0.3em] text-3xl tracking-[0.3em]">99J</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">{NAV.map(([l, h]) => <li key={h}><a href={h} className="caps !text-[0.6rem] text-muted hover:text-ink">{l}</a></li>)}</ul>
        <p className="mx-auto mt-6 max-w-sm text-xs leading-relaxed text-muted">Photos are for display only. We do not own these pictures.</p>
        <p className="mt-2 text-xs text-muted">Card, transfer and USSD · Website by <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-13 w-13 place-items-center rounded-full bg-[#25D366] text-white shadow-lg" style={{width: '3.25rem', height: '3.25rem'}}><WhatsAppIcon className="h-6 w-6" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your bag`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}

function Tile({p, onOpen}: {p: Product; onOpen: () => void}) {
  const from = p.options && new Set(p.options.map((o) => o.price)).size > 1
  return (
    <button type="button" onClick={onOpen} className="group block w-full text-left" data-reveal>
      <div className="relative overflow-hidden bg-soft">
        <img src={IMG(p.img)} alt={p.alt} loading="lazy" className={`aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.03] ${p.contain ? 'bg-white object-contain p-2' : 'object-cover'}`} />
        {p.tag && <span className="caps absolute left-2 top-2 bg-white px-2 py-1 !text-[0.55rem] !tracking-[0.2em]">{p.tag}</span>}
      </div>
      <p className="caps mt-3 !text-[0.62rem] !tracking-[0.16em] leading-relaxed">{p.name}</p>
      <p className="mt-0.5 font-display text-[1.1rem] tabular-nums">{from && 'from '}{naira(p.options ? Math.min(...p.options.map((o) => o.price)) : p.price)}</p>
    </button>
  )
}
