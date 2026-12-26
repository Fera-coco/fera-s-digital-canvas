import {useEffect, useState} from 'react'
import {AREAS, EXTRAS, PIECES, piece, type AreaId} from './content'
import {money, t2, tr, type Two} from './i18n'

const STUDIO_WA = '2290161067468'
export const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`
export const sent = () => tr("(Sent from the Savour demo by Fera's Studio)", "(Envoyé depuis la démo Savour de Fera's Studio)")

export const studioLink = () => wa(tr("Hi Fera, I saw the Savour website you built. I'd like a website like this for my business.", "Bonjour Fera, j'ai vu le site Savour que vous avez créé. J'aimerais un site comme celui-ci pour mon activité."))
export const askLink = () => wa(tr("Hi, I'm on the Savour demo website by Fera's Studio. I'd like to ask about the menu.", "Bonjour, je suis sur le site de démonstration Savour de Fera's Studio. J'ai une question sur le menu."))

/* opt is the colour or version picked. note is anything else the customer chose, in both languages. */
export type Line = {id: string; opt: number; note?: Two; extra?: string[]; qty: number}
export type NewLine = Omit<Line, 'qty'>
export const keyOf = (l: NewLine) => `${l.id}-${l.opt}-${l.note?.[0] ?? ''}-${(l.extra ?? []).join('+')}`
export const show = (l: NewLine) => {
  const p = piece(l.id)
  const o = p.options[l.opt]
  const more = EXTRAS.filter((x) => l.extra?.includes(x.id))
  return {name: t2(p.name), image: o.image, price: (o.price ?? p.price) + more.reduce((n, x) => n + x.price, 0), detail: [p.options.length > 1 ? t2(o.name) : '', l.note ? t2(l.note) : '', ...more.map((x) => `${tr('extra ', 'supplément ')}${t2(x.name).toLowerCase()}`)].filter(Boolean).join(', ')}
}
const KEY = 'demo-bag-savour'
const read = (): Line[] => {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Line[]
    return Array.isArray(x) ? x.filter((l) => PIECES.some((p) => p.id === l.id && p.options[l.opt]) && l.qty >= 1 && l.qty <= 50) : []
  } catch {
    return []
  }
}

/* extra is anything else the message should carry, such as measurements. */
export function useBag(extra: string[] = []) {
  const [lines, set] = useState(read)
  const [area, setArea] = useState<AreaId>(AREAS[0].id)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [when, setWhen] = useState('')
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable */
    }
  }, [lines])

  const add = (l: NewLine, n = 1) => set((x) =>
    x.some((y) => keyOf(y) === keyOf(l)) ? x.map((y) => (keyOf(y) === keyOf(l) ? {...y, qty: Math.min(50, y.qty + n)} : y)) : [...x, {...l, qty: n}])
  const change = (l: Line, by: number) => set((x) => x.map((y) => (keyOf(y) === keyOf(l) ? {...y, qty: Math.min(50, y.qty + by)} : y)).filter((y) => y.qty > 0))

  const goods = lines.reduce((n, l) => n + show(l).price * l.qty, 0)
  const place = AREAS.find((a) => a.id === area)!
  const heavy = lines.some((l) => piece(l.id).heavy)
  const delivery = place.fee === undefined ? null : heavy ? place.big ?? place.fee : place.fee
  const total = goods + (delivery ?? 0)
  const is = tr(': ', '\u00a0: ')
  const link = wa(
    [
      tr("Hi Savour, I'd like to order:", "Bonjour Savour, je voudrais commander :"),
      ...lines.map((l) => { const s = show(l); return `${l.qty} x ${s.name}${s.detail ? ` (${s.detail})` : ''}${is}${money(s.price * l.qty)}` }),
      '',
      `${tr('Delivery', 'Livraison')}${is}${t2(place.name)}, ${delivery === null ? tr('please tell me the fee', 'merci de me dire le prix') : delivery === 0 ? tr('no fee', 'sans frais') : money(delivery)}`,
      `Total${is}${money(total)}`,
      ...(when ? [`${tr('Bring it', 'Livrer')}${is}${when}`] : []),
      ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
      ...(address.trim() ? [`${tr('Address', 'Adresse')}${is}${address.trim()}`] : []),
      ...(extra.length ? ['', ...extra] : []),
      '',
      sent(),
    ].join('\n'),
  )
  return {lines, add, change, count: lines.reduce((n, l) => n + l.qty, 0), goods, area, setArea, delivery, total, name, setName, address, setAddress, when, setWhen, link}
}
export type Bag = ReturnType<typeof useBag>
