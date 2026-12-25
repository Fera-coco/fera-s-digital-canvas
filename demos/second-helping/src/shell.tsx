import {useEffect, useRef, useState} from 'react'
import {AREAS, type AreaId} from './content'
import {getLang, money, setLang, t2, tr} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useActive} from './motion'
import {keyOf, show, studioLink, type Bag} from './store'

export const BASE = import.meta.env.BASE_URL
export const pic = (name: string) => (/^\d{10}/.test(name) ? `https://images.unsplash.com/photo-${name}?auto=format&fit=crop&q=75&w=240&h=240` : `${BASE}img/${name}.webp`)

const LINKS: [id: string, en: string, fr: string][] = [
  ["home", "Home", "Accueil"],
  ["menu", "Menu", "Menu"],
  ["party", "Party trays", "Plateaux de fête"],
  ["table", "Book a table", "Réserver"],
  ["visit", "Visit us", "Nous trouver"],
]

export function Nav({count = 0, onBag}: {count?: number; onBag?: () => void}) {
  const [open, setOpen] = useState(false)
  const links = LINKS.map(([id, en, fr]) => [id, tr(en, fr)] as const)
  const active = useActive(links.map((l) => l[0]))
  return (
    <header className="nav" data-open={open || undefined}>
      <a className="brand" href="#home">Second Helping</a>
      <nav aria-label={tr('Main menu', 'Menu principal')}>
        {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button type="button" className="lang" onClick={() => setLang(getLang() === 'en' ? 'fr' : 'en')} aria-label={tr('Passer en français', 'Switch to English')}>{tr('FR', 'EN')}</button>
      {onBag && <button type="button" className="iconbtn" onClick={onBag} aria-label={tr(`Bag, ${count} items`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <b>{count}</b>}</button>}
      <button type="button" className="iconbtn burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={tr('Menu', 'Menu')}><Icon name={open ? 'close' : 'menu'} /></button>
    </header>
  )
}

export function useFlash(): [boolean, () => void] {
  const [on, set] = useState(false)
  useEffect(() => { if (!on) return; const t = setTimeout(() => set(false), 1600); return () => clearTimeout(t) }, [on])
  return [on, () => set(true)]
}

export function Footer() {
  return (
    <footer>
      <a className="brand" href="#home">Second Helping</a>
      <span>{tr("Admiralty Way, Lekki, Lagos", "Admiralty Way, Lekki, Lagos")}</span>
      <a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a>
      <a className="credit" href="https://ferasstudio.vercel.app/websites">Website by Fera's Studio</a>
    </footer>
  )
}

export function BagPanel({bag, open, onClose}: {bag: Bag; open: boolean; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])
  return (
    <dialog ref={ref} className="bag" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} aria-label={tr('Your bag', 'Votre panier')}>
      <div className="bagin">
        <div className="baghead"><h2>{tr('Your bag', 'Votre panier')}</h2><button type="button" className="iconbtn" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
        {!bag.lines.length ? <p className="none">{tr("Your order is empty. Pick a plate from the menu.", "Votre commande est vide. Choisissez un plat dans le menu.")}</p> : (
          <>
            <ul className="lines">
              {bag.lines.map((l) => {
                const p = show(l)
                return (
                  <li key={keyOf(l)}>
                    <img src={pic(p.image)} alt="" />
                    <div><b>{p.name}</b>{p.detail && <span>{p.detail}</span>}<span>{money(p.price * l.qty)}</span></div>
                    <div className="qty">
                      <button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => bag.change(l, -1)}><Icon name="minus" /></button>
                      <span>{l.qty}</span>
                      <button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => bag.change(l, 1)}><Icon name="plus" /></button>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="form">
              <label>{tr('Deliver to', 'Livrer à')}
                <select value={bag.area} onChange={(e) => bag.setArea(e.target.value as AreaId)}>{AREAS.map((a) => <option key={a.id} value={a.id}>{t2(a.name)}</option>)}</select>
              </label>
              <label>{tr('Your name', 'Votre nom')}<input value={bag.name} onChange={(e) => bag.setName(e.target.value)} autoComplete="name" /></label>
              <label>{tr('Address', 'Adresse')}<input value={bag.address} onChange={(e) => bag.setAddress(e.target.value)} autoComplete="street-address" /></label>
            </div>
            <dl className="sums">
              <div><dt>{tr("Food", "Plats")}</dt><dd>{money(bag.goods)}</dd></div>
              <div><dt>{tr('Delivery', 'Livraison')}</dt><dd>{bag.delivery === null ? tr('We confirm on WhatsApp', 'Confirmé sur WhatsApp') : money(bag.delivery)}</dd></div>
              <div className="big"><dt>Total</dt><dd>{money(bag.total)}</dd></div>
            </dl>
            <a className="btn full" href={bag.link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a>
            <p className="small">{tr("Pay by bank transfer when we confirm your order. Hot food reaches you in about 60 minutes.", "Vous payez par virement quand nous confirmons la commande. Le plat arrive chaud en 60 minutes environ.")}</p>
          </>
        )}
      </div>
    </dialog>
  )
}
