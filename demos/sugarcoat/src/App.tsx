import {useCallback, useState, type ReactNode} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {FLAVOURS, INSTA, PRODUCTS, SIZES, type Category, type Product} from './content'
import {Bag, IMG, ProductSheet, Toast, naira, studioLink, useCart, useReveal, useToast} from './store'

const NAV = [['Home', '#home'], ['Cakes', '#menu'], ['Flavours', '#flavours'], ['Order for a date', '#order'], ['Track order', '#track']] as const
const minDate = () => new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10)

const svg = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">{d}</svg>
const CATS: {name: Category; icon: ReactNode; bg: string}[] = [
  {name: 'Cakes', bg: 'bg-hot', icon: svg(<><path d="M4 21h16M5 21v-7h14v7" /><path d="M5 14c2 0 2-1.5 3.5-1.5S10 14 12 14s2-1.5 3.5-1.5S17 14 19 14M12 9v3M12 5a1 1 0 0 1 0 2" /></>)},
  {name: 'Bento', bg: 'bg-wine', icon: svg(<><rect x="4" y="7" width="16" height="13" rx="2" /><path d="M8 11h8" /></>)},
  {name: 'Cupcakes', bg: 'bg-cherry', icon: svg(<path d="M6 12h12l-2 9H8zM6 12a6 6 0 0 1 12 0" />)},
  {name: 'Boxes', bg: 'bg-hot', icon: svg(<path d="M3 8h18v12H3zM3 8l2-4h14l2 4M12 8v12" />)},
  {name: 'Small chops', bg: 'bg-wine', icon: svg(<path d="M3 15a9 5 0 0 0 18 0zM5 15c1-4 4-6 7-6s6 2 7 6" />)},
]
const CARD_BG = ['bg-wine', 'bg-hot', 'bg-cherry']
const TREATS = ['Layer cakes', 'Bento cakes', 'Cupcakes', 'Wedding tiers', 'Slice boxes', 'Small chops']

function Spark({className = ''}: {className?: string}) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" /></svg>
}
function Wave({top, bottom}: {top: string; bottom: string}) {
  return <svg viewBox="0 0 390 30" preserveAspectRatio="none" className={`block h-6 w-full sm:h-8 ${top}`} aria-hidden="true"><path d="M0 15 Q 24 0 48 15 T 97 15 T 146 15 T 195 15 T 244 15 T 292 15 T 341 15 T 390 15 V30 H0z" className={bottom} /></svg>
}

export default function App() {
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [cat, setCat] = useState<Category | null>(null)
  const [sizeI, setSizeI] = useState(0)
  const [flavour, setFlavour] = useState('Pink velvet')
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const shown = cat ? PRODUCTS.filter((p) => p.category === cat) : PRODUCTS.filter((p) => p.category === 'Cakes')
  const total = SIZES[sizeI].price + (FLAVOURS.find((f) => f.name === flavour)?.extra ?? 0)
  const hero = PRODUCTS[3]

  return (
    <>
      <p className="bg-cherry px-4 py-2 text-center text-xs font-semibold text-white">Cakes need 48 hours · Slice boxes go out today</p>
      <header className="sticky top-0 z-40 bg-baby">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <button type="button" className="-ml-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <Icon name={menu ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
          <a href="#home" className="font-display text-[2rem] text-hot">sugarcoat</a>
          <nav className="hidden gap-2 lg:flex" aria-label="Main">{NAV.map(([l, h]) => <a key={h} href={h} className="pill" aria-current={h === '#home' ? 'page' : undefined}>{l}</a>)}</nav>
          <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={`Open box, ${cart.count} items`}>
            <Icon name="bag" className="h-6 w-6" />
            {cart.count > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-hot px-1 text-[0.68rem] font-bold text-white">{cart.count}</span>}
          </button>
        </div>
        <nav aria-label="Mobile" className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${menu ? 'max-h-96' : 'max-h-0'}`}>
          <ul className="px-4 pb-3">{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setMenu(false)} className="flex items-center justify-between border-b border-hot/25 py-3.5 font-display text-2xl last:border-0">{l}<Icon name="arrow" className="h-5 w-5 text-hot" /></a></li>)}</ul>
        </nav>
      </header>

      <main id="home">
        <section className="relative overflow-hidden bg-baby">
          <div className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:pb-16">
            <Spark className="absolute left-5 top-3 h-5 w-5 text-white" />
            <Spark className="absolute right-8 top-14 h-7 w-7 text-hot" />
            <div className="text-center lg:text-left">
              <nav className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-6 lg:hidden" aria-label="Quick links">{NAV.map(([l, h]) => <a key={h} href={h} className="pill" aria-current={h === '#home' ? 'page' : undefined}>{l}</a>)}</nav>
              <h1 className="rise font-display text-[3.7rem] text-hot sm:text-8xl">Love at<br /><span className="text-wine">first slice.</span></h1>
              <p className="rise mx-auto mt-4 max-w-sm text-[0.95rem] lg:mx-0 lg:text-lg">Birthday cakes, wedding tiers, bentos and slice boxes, baked to order in Lagos.</p>
              <div className="rise mt-6 flex justify-center gap-2 lg:justify-start">
                <a href="#order" className="btn-primary px-6">Order a cake</a>
                <a href="#menu" onClick={() => setCat('Boxes')} className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[0.95rem] font-bold text-hot transition hover:bg-soft">Today's treats</a>
              </div>
            </div>
            <div className="relative mx-auto mt-8 aspect-square w-[min(19rem,82vw)] lg:mt-0 lg:w-[28rem]">
              <img src={IMG('pearls')} alt="Tall pink birthday cake covered in pearls" className="zoom h-full w-full rounded-full border-8 border-white object-cover object-[50%_62%]" />
              <span className="absolute -left-3 top-6 -rotate-12 grid h-24 w-24 place-items-center rounded-full bg-cherry text-center text-[0.68rem] font-extrabold uppercase leading-tight text-white lg:h-28 lg:w-28">Baked to<br />order in<br />Lagos</span>
              <button type="button" onClick={() => setSheet(hero)} className="absolute -right-3 bottom-6 flex items-center gap-2 rounded-2xl bg-white p-2 pr-3 text-left shadow-xl shadow-wine/20 transition hover:-translate-y-0.5">
                <img src={IMG(hero.img)} alt="" className="h-11 w-11 rounded-xl object-cover" />
                <span><span className="flex gap-px text-hot">{'★★★★★'}</span><b className="block text-[0.78rem] leading-tight">{hero.name}</b><span className="text-[0.72rem] font-bold text-cherry">from {naira(hero.price)}</span></span>
              </button>
            </div>
          </div>
        </section>
        <Wave top="bg-baby" bottom="fill-white" />

        <div className="-mx-4 my-2 -rotate-2 overflow-hidden bg-wine py-2.5 text-white" aria-hidden="true">
          <div className="marquee flex w-max gap-6 font-display text-xl uppercase">{[...TREATS, ...TREATS, ...TREATS, ...TREATS].map((t, i) => <span key={i} className="flex items-center gap-6">{t}<Spark className="h-4 w-4 text-baby" /></span>)}</div>
        </div>

        <section id="menu" className="mx-auto max-w-6xl px-4 pt-12 sm:px-8">
          <div className="text-center"><span className="sticker">Fresh picks</span><h2 className="mt-3 font-display text-4xl sm:text-5xl">What are you<br />craving today?</h2></div>
          <ul className="mt-7 flex justify-between gap-2 sm:justify-center sm:gap-6">
            {CATS.map((c, i) => (
              <li key={c.name}>
                <button type="button" onClick={() => setCat(cat === c.name ? null : c.name)} aria-pressed={cat === c.name} className="group flex w-16 flex-col items-center gap-2 text-xs font-semibold sm:w-20">
                  <span className={`grid h-14 w-14 place-items-center rounded-[1.1rem] text-white transition group-hover:-translate-y-1 sm:h-16 sm:w-16 ${c.bg} ${i % 2 ? 'rotate-3' : '-rotate-3'} ${cat === c.name ? 'ring-4 ring-baby ring-offset-2' : ''}`}>{c.icon}</span>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-baseline justify-between"><h3 className="font-display text-2xl">{cat ?? 'Bestseller cakes'}</h3>{cat && <button type="button" onClick={() => setCat(null)} className="text-sm font-semibold text-hot underline underline-offset-4">Show cakes</button>}</div>
        </section>
        <ul className="mx-auto mt-4 flex max-w-6xl snap-x gap-3 overflow-x-auto px-4 pb-4 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {shown.map((p, i) => (
            <li key={p.id} className={`w-[13.5rem] flex-none snap-start rounded-3xl p-4 text-center text-white lg:w-auto ${CARD_BG[i % 3]}`}>
              <button type="button" onClick={() => setSheet(p)} className="block w-full">
                <span className="relative mx-auto block w-fit">
                  <img src={IMG(p.img)} alt={p.alt} loading="lazy" className="h-40 w-40 rounded-full border-[5px] border-white/25 object-cover" />
                  {p.tag && <span className="absolute -right-2 top-1 rounded-full bg-white px-2 py-0.5 text-[0.65rem] font-extrabold uppercase text-cherry">{p.tag}</span>}
                </span>
                <span className="mt-3 block font-display text-xl">{p.name}</span>
                <span className="mt-1 block text-[0.8rem] opacity-85">{p.detail}</span>
                <span className="mt-1 block text-sm font-bold">from {naira(p.price)}</span>
              </button>
              <button type="button" onClick={() => { cart.add(p.id, p.options?.[0]?.label); show(`${p.name} added to your box`) }} className="mt-3 inline-flex h-10 items-center rounded-full bg-white px-5 text-xs font-extrabold text-wine transition hover:scale-105">Add to box</button>
            </li>
          ))}
        </ul>

        <Wave top="bg-white" bottom="fill-soft" />
        <section id="flavours" className="bg-soft">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
            <span className="sticker">Our flavours</span>
            <h2 className="mt-3 font-display text-4xl text-hot sm:text-5xl">Made by our baker,<br /><span className="text-wine">loved by Lagos.</span></h2>
            <ul className="mt-7 grid grid-cols-3 gap-x-3 gap-y-5 lg:grid-cols-6">
              {FLAVOURS.map((f) => (
                <li key={f.name} data-reveal>
                  <a href="#order" onClick={() => setFlavour(f.name)} className="group block text-center">
                    <span className="relative block">
                      <img src={IMG(f.img)} alt={`${f.name} cake`} loading="lazy" className="aspect-square w-full rounded-[30%] object-cover transition duration-500 group-hover:rounded-[45%]" />
                      {f.top && <span className="absolute -right-1 -top-2 rounded-full bg-cherry px-2 py-0.5 text-[0.62rem] font-extrabold text-white">Top</span>}
                    </span>
                    <span className="mt-2 block text-[0.8rem] font-bold">{f.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-sm text-muted">Tap a flavour to put it on your cake.</p>
          </div>
        </section>
        <Wave top="bg-soft" bottom="fill-white" />

        <section id="order" className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
          <div className="text-center"><span className="sticker">Order for a date</span><h2 className="mt-3 font-display text-4xl sm:text-5xl">Time to get<br />your treats!</h2></div>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <form data-reveal className="space-y-3 rounded-3xl bg-wine p-5 text-white sm:p-8" onSubmit={(e) => { e.preventDefault(); show('Thank you. We will confirm your cake on WhatsApp.'); (e.target as HTMLFormElement).reset() }}>
              <h3 className="font-display text-2xl text-baby">Design your cake</h3>
              <label className="block text-xs font-semibold text-white/75">Size<select value={sizeI} onChange={(e) => setSizeI(+e.target.value)} className="field mt-1">{SIZES.map((s, i) => <option key={s.label} value={i}>{s.label}</option>)}</select></label>
              <label className="block text-xs font-semibold text-white/75">Flavour<select value={flavour} onChange={(e) => setFlavour(e.target.value)} className="field mt-1">{FLAVOURS.map((f) => <option key={f.name}>{f.name}</option>)}</select></label>
              <label className="block text-xs font-semibold text-white/75">Message on top<input maxLength={30} placeholder="Happy 30th, Amara" className="field mt-1" /></label>
              <label className="block text-xs font-semibold text-white/75">Date<input type="date" required min={minDate()} className="field mt-1" /></label>
              <div className="flex items-end justify-between gap-3 pt-3">
                <p><span className="block text-xs text-white/70">Total</span><span className="font-display text-3xl tabular-nums" aria-live="polite">{naira(total)}</span></p>
                <button className="btn-primary px-6">Request my cake</button>
              </div>
            </form>
            <div className="grid gap-4">
              <div data-reveal className="flex items-center gap-4 rounded-3xl bg-hot p-4 text-white">
                <img src={IMG('cherryslice')} alt="Slice of vanilla cake with a cherry on a red plate" loading="lazy" className="h-24 w-24 flex-none rounded-2xl object-cover" />
                <div><h3 className="font-display text-xl">Pickup &amp; delivery</h3><p className="mt-1 text-sm leading-relaxed">Mon to Sat, 9am to 7pm<br />Delivery across Lagos from ₦3,500</p></div>
              </div>
              <div data-reveal className="relative rounded-3xl bg-baby p-5">
                <Spark className="absolute right-5 top-5 h-6 w-6 text-white" />
                <span className="sticker bg-wine">Sugarcoat club</span>
                <h3 className="mt-3 font-display text-3xl text-hot">Every 10th cake,<br /><span className="text-wine">a bento on us.</span></h3>
                <ol className="mt-4 grid grid-cols-5 gap-2" aria-label="3 of 10 stamps collected">
                  {Array.from({length: 10}, (_, i) => <li key={i} className={`grid aspect-square place-items-center rounded-full ${i < 3 ? 'bg-hot text-white' : 'border-2 border-dashed border-hot bg-white/50'}`}>{i < 3 && <Icon name="check" className="h-4 w-4" />}</li>)}
                </ol>
                <p className="mt-3 text-sm">We stamp your card on WhatsApp after every order.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-8">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-3xl">Fresh on<br /><span className="text-hot">Instagram</span></h2>
            <a href={studioLink()} target="_blank" rel="noopener" className="rounded-full bg-wine px-4 py-2 text-xs font-bold text-white">@sugarcoat.ng</a>
          </div>
          <ul className="mt-5 grid grid-cols-3 gap-2 lg:grid-cols-6">{INSTA.map((im) => <li key={im}><img src={IMG(im)} alt="" loading="lazy" className="aspect-square w-full rounded-xl object-cover" /></li>)}</ul>
        </section>

        <section className="mx-auto max-w-3xl px-4 pb-12 text-center sm:px-8">
          <span className="text-hot">★★★★★</span>
          <p className="mt-2 font-display text-2xl leading-snug sm:text-3xl">Your Google reviews show here, pulled in live from your profile.</p>
          <a href={studioLink()} target="_blank" rel="noopener" className="mt-3 inline-block text-sm font-semibold text-hot underline underline-offset-4">Write a review</a>
        </section>

        <section id="track" className="mx-auto max-w-6xl px-4 pb-14 sm:px-8">
          <div className="rounded-3xl bg-soft p-5 sm:p-8">
            <h2 className="font-display text-3xl">Track your order</h2>
            <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); show('Your order update is on its way to WhatsApp') }}>
              <label className="flex-1"><span className="sr-only">Order number</span><input required placeholder="Order number, e.g. SC-310" className="h-12 w-full rounded-full border border-line bg-white px-5 outline-none focus:border-hot" /></label>
              <button className="btn-primary">Track</button>
            </form>
          </div>
        </section>
      </main>

      <div className="flex" aria-hidden="true">{Array.from({length: 40}, (_, i) => <span key={i} className={`h-3 flex-1 ${i % 2 ? 'bg-hot' : 'bg-baby'}`} />)}</div>
      <footer className="overflow-hidden bg-wine text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-8">
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div><p className="font-bold text-baby">Explore</p><ul className="mt-2 space-y-1.5">{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></div>
            <div><p className="font-bold text-baby">Say hello</p><ul className="mt-2 space-y-1.5"><li><a href={studioLink()} target="_blank" rel="noopener">WhatsApp</a></li><li>Instagram</li><li>Lekki, Lagos</li><li>Card, transfer and USSD</li></ul></div>
          </div>
          <p className="mt-8 font-display text-[19vw] leading-[0.8] text-baby lg:text-[11rem]">sugarcoat</p>
          <p className="py-4 text-xs text-white/70">Photos are for display only. We do not own these pictures.</p>
        </div>
        <p className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/70">Website by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <a href={studioLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><WhatsAppIcon className="h-7 w-7" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(`${n} added to your box`)} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Toast msg={toast} />
    </>
  )
}
