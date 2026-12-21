import {useCallback, useEffect, useState} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {type Product} from './content'
import {Bag, ProductSheet, Toast, studioLink, useCart, useReveal, useToast, type Cart} from './store'
import {setLang, tr, useLang} from './i18n'
import {Packages} from './Packages'
import {HomePage} from './pages/Home'
import {ShopPage, type ShopCat} from './pages/Shop'
import {BookPage} from './pages/Book'
import {TrackPage} from './pages/Track'
import {OwnerPage} from './pages/Owner'

/* Pages live in the hash so the demo works as one static build: #/shop/wigs, #/book, #/owner. */
type Route = {page: 'home' | 'shop' | 'book' | 'track' | 'owner'; cat: ShopCat}
const CATS: Record<string, ShopCat> = {wigs: 'Wigs', extensions: 'Extensions', ponytails: 'Ponytails'}
function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/')
  const [p, c] = parts
  if (p === 'shop' || p === 'bundles') return {page: 'shop', cat: CATS[c] ?? (p === 'bundles' ? 'Extensions' : 'All')}
  if (p === 'book' || p === 'track' || p === 'owner') return {page: p, cat: 'All'}
  return {page: 'home', cat: 'All'}
}
function useRoute() {
  const [route, setRoute] = useState(() => parse(location.hash))
  useEffect(() => {
    const on = () => {
      setRoute(parse(location.hash))
      window.scrollTo({top: 0})
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export type StoreKit = {cart: Cart; open: (p: Product) => void}

export default function App() {
  const lang = useLang()
  const route = useRoute()
  const cart = useCart()
  const [sheet, setSheet] = useState<Product | null>(null)
  const [bag, setBag] = useState(false)
  const [menu, setMenu] = useState(false)
  const [packs, setPacks] = useState(false)
  const [toast, show] = useToast()
  useReveal()
  const closeSheet = useCallback(() => setSheet(null), [])
  const closeBag = useCallback(() => setBag(false), [])
  const kit: StoreKit = {cart, open: setSheet}

  useEffect(() => setMenu(false), [route])
  useEffect(() => {
    document.title = route.page === 'owner' ? '99J | Owner dashboard (demo)' : tr('99J | Raw hair, wigs and bundles', '99J | Cheveux bruts, perruques et mèches')
  }, [route, lang])

  const active = route.page === 'shop' ? (route.cat === 'Wigs' ? 'wigs' : route.cat === 'Extensions' ? 'ext' : 'shop') : route.page
  const NAV: [string, string, string][] = [
    ['home', tr('Home', 'Accueil'), '#/'],
    ['shop', tr('Shop', 'Boutique'), '#/shop'],
    ['wigs', tr('Wigs', 'Perruques'), '#/shop/wigs'],
    ['ext', tr('Extensions & bundles', 'Extensions'), '#/shop/extensions'],
    ['book', tr('Book', 'Rendez-vous'), '#/book'],
    ['track', tr('Track order', 'Suivre ma commande'), '#/track'],
  ]

  if (route.page === 'owner') return <OwnerPage onPackages={() => setPacks(true)} packages={<Packages open={packs} onClose={() => setPacks(false)} />} />

  return (
    <>
      <p className="caps bg-ink px-4 py-2.5 text-center !text-[0.6rem] text-white">{tr('Same-day delivery in Lagos · Order by 12pm', 'Livraison partout au Bénin · Commandez avant 12 h')}</p>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
          <div className="flex items-center">
            <button type="button" className="-ml-2 grid h-11 w-11 place-items-center xl:hidden" aria-label={menu ? tr('Close menu', 'Fermer le menu') : tr('Open menu', 'Ouvrir le menu')} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              <Icon name={menu ? 'close' : 'menu'} className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <nav className="hidden gap-5 xl:flex" aria-label={tr('Main', 'Principal')}>
              {NAV.slice(0, 5).map(([k, l, h]) => (
                <a key={k} href={h} aria-current={active === k ? 'page' : undefined} className={`caps nav-link !text-[0.62rem] ${active === k ? 'border-b border-ink pb-0.5 text-ink' : ''}`}>{l}</a>
              ))}
            </nav>
          </div>
          <a href="#/" className="disp pl-[0.3em] text-[1.6rem] tracking-[0.3em]">99J</a>
          <div className="flex items-center justify-end gap-1">
            <a href="#/track" aria-current={active === 'track' ? 'page' : undefined} className={`caps nav-link mr-4 hidden !text-[0.62rem] xl:inline ${active === 'track' ? 'border-b border-ink pb-0.5' : ''}`}>{NAV[5][1]}</a>
            <LangSwitch />
            <button type="button" onClick={() => setBag(true)} className="relative -mr-2 grid h-11 w-11 place-items-center" aria-label={tr(`Open bag, ${cart.count} items`, `Ouvrir le panier, ${cart.count} articles`)}>
              <Icon name="bag" className="h-5 w-5" strokeWidth={1.4} />
              {cart.count > 0 && <span className="absolute right-1 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-pink px-1 text-[0.6rem] font-semibold text-white">{cart.count}</span>}
            </button>
          </div>
        </div>
        <nav aria-label={tr('Mobile', 'Mobile')} className={`overflow-hidden transition-[max-height] duration-500 xl:hidden ${menu ? 'max-h-[30rem] border-t border-line' : 'max-h-0'}`}>
          <ul className="px-4 py-2">
            {NAV.map(([k, l, h]) => (
              <li key={k}><a href={h} tabIndex={menu ? 0 : -1} aria-current={active === k ? 'page' : undefined} className={`disp flex items-center justify-between border-b border-line py-4 text-xl last:border-0 ${active === k ? 'text-pink' : ''}`}>{l}<Icon name="arrow" className="h-4 w-4" strokeWidth={1.4} /></a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main key={`${route.page}-${route.cat}`}>
        {route.page === 'home' && <HomePage kit={kit} />}
        {route.page === 'shop' && <ShopPage kit={kit} start={route.cat} />}
        {route.page === 'book' && <BookPage />}
        {route.page === 'track' && <TrackPage />}
      </main>

      <footer className="border-t border-line px-4 py-12 text-center">
        <p className="disp pl-[0.3em] text-3xl tracking-[0.3em]">99J</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">{NAV.map(([k, l, h]) => <li key={k}><a href={h} className="caps !text-[0.6rem] text-muted hover:text-ink">{l}</a></li>)}</ul>
        <p className="mt-5"><a href="#/owner" className="text-xs text-muted underline underline-offset-2 hover:text-ink">{tr('Owner login (demo)', 'Espace gérante (démo)')}</a></p>
        <p className="mx-auto mt-4 max-w-sm text-xs leading-relaxed text-muted">{tr('Photos are for display only. We do not own these pictures.', 'Photos à titre d\'illustration. Ces images ne nous appartiennent pas.')}</p>
        <p className="mt-2 text-xs text-muted">{tr('Card, transfer and USSD', 'Carte, virement et Mobile Money')} · {tr('Website by', 'Site par')} <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-2">Fera's Studio</a></p>
      </footer>

      <button type="button" onClick={() => setPacks(true)} className="fixed bottom-5 left-4 z-30 flex h-11 items-center gap-2 rounded-full bg-pink px-4 text-[0.62rem] sm:h-12 sm:px-5 sm:text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white shadow-lg">
        <Icon name="layout" className="h-4 w-4" strokeWidth={1.6} />
        <span className="sm:hidden">{tr('Packages', 'Formules')}</span>
        <span className="hidden sm:inline">{tr('See packages', 'Voir les formules')}</span>
      </button>
      <a href={studioLink()} target="_blank" rel="noopener" aria-label={tr('Chat on WhatsApp', 'Discuter sur WhatsApp')} className="fixed bottom-5 right-4 z-30 grid place-items-center rounded-full bg-[#25D366] text-white shadow-lg" style={{width: '3.25rem', height: '3.25rem'}}><WhatsAppIcon className="h-6 w-6" /></a>
      <ProductSheet p={sheet} onClose={closeSheet} cart={cart} onAdded={(n) => show(tr(`${n} added to your bag`, `${n} ajouté au panier`))} />
      <Bag open={bag} onClose={closeBag} cart={cart} />
      <Packages open={packs} onClose={() => setPacks(false)} />
      <Toast msg={toast} />
    </>
  )
}

export function LangSwitch({dark = false}: {dark?: boolean}) {
  const lang = useLang()
  const on = dark ? 'bg-white text-ink' : 'bg-ink text-white'
  return (
    <div role="group" aria-label={tr('Language and currency', 'Langue et devise')} className={`mr-1 inline-flex overflow-hidden rounded-full border sm:mr-2 text-[0.62rem] tracking-[0.12em] ${dark ? 'border-white' : 'border-ink'}`}>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} className={`h-8 px-2.5 sm:px-3 ${lang === 'en' ? on : ''}`}>EN<span className="hidden sm:inline"> ₦</span></button>
      <button type="button" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')} className={`h-8 px-2.5 sm:px-3 ${lang === 'fr' ? on : ''}`}>FR<span className="hidden sm:inline"> CFA</span></button>
    </div>
  )
}
