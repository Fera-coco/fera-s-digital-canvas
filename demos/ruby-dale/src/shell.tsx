import {useEffect, useState} from 'react'

import {getLang, setLang, tr} from './i18n'
import {Icon} from './icons'
import {useActive} from './motion'
import {studioLink} from './store'

export const BASE = import.meta.env.BASE_URL
export const pic = (name: string) => (/^\d{10}/.test(name) ? `https://images.unsplash.com/photo-${name}?auto=format&fit=crop&q=75&w=240&h=240` : `${BASE}img/${name}.webp`)

const LINKS: [id: string, en: string, fr: string][] = [
  ["home", "Home", "Accueil"],
  ["faces", "Faces", "Visages"],
  ["included", "What you get", "Compris"],
  ["book", "Book a date", "Réserver"],
  ["before", "Before the day", "Avant le jour"],
]

export function Nav({count = 0, onBag}: {count?: number; onBag?: () => void}) {
  const [open, setOpen] = useState(false)
  const links = LINKS.map(([id, en, fr]) => [id, tr(en, fr)] as const)
  const active = useActive(links.map((l) => l[0]))
  return (
    <header className="nav" data-open={open || undefined}>
      <a className="brand" href="#home">Ruby Dale</a>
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
      <a className="brand" href="#home">Ruby Dale</a>
      <span>{tr("Bode Thomas, Surulere, Lagos", "Bode Thomas, Surulere, Lagos")}</span>
      <a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a>
      <a className="credit" href="https://ferasstudio.vercel.app/websites">Website by Fera's Studio</a>
    </footer>
  )
}


