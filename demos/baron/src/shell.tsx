import {useEffect, useRef, useState, type ReactNode} from 'react'
import {getLang, setLang, tr} from './i18n'

export const BASE = import.meta.env.BASE_URL
export const pic = (id: string, w = 240, h = 240) => (/^\d{10}/.test(id) ? `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=78&w=${w}&h=${h}` : `${BASE}img/${id}.webp`)

export function useFlash(): [boolean, () => void] {
  const [on, set] = useState(false)
  useEffect(() => { if (!on) return; const t = setTimeout(() => set(false), 1600); return () => clearTimeout(t) }, [on])
  return [on, () => set(true)]
}

export const Lang = () => <button type="button" className="lang" onClick={() => setLang(getLang() === 'en' ? 'fr' : 'en')} aria-label={tr('Passer en français', 'Switch to English')}>{tr('FR', 'EN')}</button>
export const Credit = () => <a className="credit" href="https://ferasstudio.vercel.app/websites">Website by Fera's Studio</a>

/* A layer over the page: closes with Escape, the back of the page stays still. */
export function Layer({open, onClose, className, label, children}: {open: boolean; onClose: () => void; className: string; label: string; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) { d.showModal(); d.scrollTop = 0 }
    if (!open && d.open) d.close()
    if (open) { document.documentElement.style.overflow = 'hidden'; return () => { document.documentElement.style.overflow = '' } }
  }, [open])
  return <dialog ref={ref} className={className} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} aria-label={label}>{open && children}</dialog>
}
