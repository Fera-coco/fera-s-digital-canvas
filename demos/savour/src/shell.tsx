import {useEffect, useRef, useState, type ReactNode} from 'react'
import {AREAS, type AreaId} from './content'
import {getLang, setLang, tr, money, t2} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {type Bag, type Line} from './store'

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

export function Qty({bag, line}: {bag: Bag; line: Line}) {
  return (
    <div className="qty">
      <button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => bag.change(line, -1)}><Icon name="minus" /></button>
      <span>{line.qty}</span>
      <button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => bag.change(line, 1)}><Icon name="plus" /></button>
    </div>
  )
}

/* Now, or a day in the next week and an hour we are open. */
function When({bag}: {bag: Bag}) {
  const [day, setDay] = useState(-1)
  const [time, setTime] = useState(tr('1pm', '13 h'))
  const loc = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const days = Array.from({length: 7}, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); const s = d.toLocaleDateString(loc, {weekday: 'long', day: 'numeric', month: 'long'}); return s[0].toUpperCase() + s.slice(1) })
  const put = (d: number, t: string) => { setDay(d); setTime(t); bag.setWhen(d < 0 ? '' : `${days[d]}, ${t}`) }
  return (
    <div className={day < 0 ? '' : 'two'}>
      <label>{tr('When do you want it?', 'Quand le voulez-vous ?')}<select value={day} onChange={(e) => put(+e.target.value, time)}><option value={-1}>{tr('Now, in about 60 minutes', 'Maintenant, en 60 minutes environ')}</option>{days.map((d, k) => <option key={d} value={k}>{d}</option>)}</select></label>
      {day >= 0 && <label>{tr('Time', 'Heure')}<select value={time} onChange={(e) => put(day, e.target.value)}>{Array.from({length: 11}, (_, k) => tr(k + 11 === 12 ? '12 noon' : k + 11 < 12 ? '11am' : `${k - 1}pm`, `${k + 11} h`)).map((t) => <option key={t}>{t}</option>)}</select></label>}
    </div>
  )
}

export function Fields({bag}: {bag: Bag}) {
  return (
    <div className="fields2">
      <label>{tr('Deliver to', 'Livrer à')}<select value={bag.area} onChange={(e) => bag.setArea(e.target.value as AreaId)}>{AREAS.map((a) => <option key={a.id} value={a.id}>{t2(a.name)}</option>)}</select></label>
      <When bag={bag} />
      <label>{tr('Your name', 'Votre nom')}<input value={bag.name} maxLength={50} onChange={(e) => bag.setName(e.target.value)} autoComplete="name" /></label>
      <label>{tr('Address', 'Adresse')}<input value={bag.address} maxLength={120} onChange={(e) => bag.setAddress(e.target.value)} autoComplete="street-address" /></label>
    </div>
  )
}

export function Sums({bag, goods}: {bag: Bag; goods: string}) {
  return (
    <dl className="sums">
      <div><dt>{goods}</dt><dd>{money(bag.goods)}</dd></div>
      <div><dt>{tr('Delivery', 'Livraison')}</dt><dd>{bag.delivery === null ? tr('We confirm on WhatsApp', 'Confirmé sur WhatsApp') : bag.delivery === 0 ? tr('No fee', 'Sans frais') : money(bag.delivery)}</dd></div>
      <div className="big"><dt>Total</dt><dd>{money(bag.total)}</dd></div>
    </dl>
  )
}

export const Send = ({bag}: {bag: Bag}) => <a className="send" href={bag.link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a>
