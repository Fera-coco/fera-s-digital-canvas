import {useEffect} from 'react'
import {Link, NavLink, Outlet, useLocation} from 'react-router-dom'
import {BASE, shop, wa} from '../lib/shop'
import {BagIcon, ChatIcon, InstagramIcon} from '../components/Icons'
import {useBag} from '../lib/bag'
import {DemoBanner, Watermark} from '../components/Watermark'

function ScrollManager() {
  const {pathname, hash} = useLocation()
  useEffect(() => {
    if (hash) return void document.getElementById(hash.slice(1))?.scrollIntoView()
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const pill = ({isActive}: {isActive: boolean}) =>
  `shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${isActive ? 'bg-cobalt text-white' : 'hover:text-cobalt'}`

export function BlueLayout() {
  const chat = wa(`Hi ${shop.shopName}, I have a question.`)
  const {items} = useBag()
  return (
    <>
      <ScrollManager />
      <DemoBanner />
      <header className="sticky top-0 z-30 bg-haze/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:py-4 xl:px-12">
          <Link to="/" aria-label={`${shop.shopName} home`}>
            <img src={`${BASE}brand-blue/logo.svg`} alt={shop.shopName} width={190} height={50} className="h-9 w-auto sm:h-10" />
          </Link>
          <nav aria-label="Main" className="order-3 flex w-full gap-1 sm:w-auto overflow-x-auto rounded-full bg-white p-1 no-scrollbar lg:order-none lg:w-auto">
            <NavLink to="/" end className={pill}>
              Home
            </NavLink>
            <Link to="/#rail" className={pill({isActive: false})}>
              The rail
            </Link>
            <Link to="/#worn" className={pill({isActive: false})}>
              Worn by you
            </Link>
            <Link to="/#how" className={`${pill({isActive: false})} hidden sm:block`}>
              How to order
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <a href={chat} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3 py-2 text-sm font-bold text-white hover:bg-cobalt-deep sm:px-4">
              <ChatIcon className="size-4" /> <span className="hidden sm:inline">Chat on WhatsApp</span>
            </a>
            <Link to="/checkout" aria-label={`Bag, ${items.length} ${items.length === 1 ? 'shirt' : 'shirts'}`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold hover:text-cobalt">
              <BagIcon className="size-4" /> Bag
              <span className="grid size-5 place-items-center rounded-full bg-sun text-xs text-ink">{items.length}</span>
            </Link>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-24 bg-cobalt text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-[1fr_auto] sm:px-6">
          <div>
            <img src={`${BASE}brand-blue/logo-white.svg`} alt={shop.shopName} width={300} height={70} className="h-14 w-auto" />
            <p className="mt-4 font-wide text-xl text-sun">Loud prints for everyone.</p>
          </div>
          <ul className="flex flex-wrap items-start gap-3">
            <li>
              <a href={chat} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 font-bold text-ink hover:bg-white">
                <ChatIcon className="size-4" /> WhatsApp
              </a>
            </li>
            {shop.instagram ? (
              <li>
                <a href={`https://instagram.com/${shop.instagram}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-4 py-2 font-bold">
                  <InstagramIcon className="size-4" /> @{shop.instagram}
                </a>
              </li>
            ) : null}
          </ul>
          <p className="text-sm text-white/60 sm:col-span-2">
            © {new Date().getFullYear()} {shop.shopName}. Website by{' '}
            <a href="https://ferasportfolio.vercel.app" className="underline hover:text-sun">
              Fera's Studio
            </a>
            .
          </p>
        </div>
      </footer>
      <Watermark />
    </>
  )
}
