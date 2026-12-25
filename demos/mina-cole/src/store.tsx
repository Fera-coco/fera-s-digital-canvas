import {useEffect, useState} from 'react'
import {AREAS, FITS, PIECES, piece, type AreaId, type FitId} from './content'
import {money, t2, tr} from './i18n'

const STUDIO_WA = '2290161067468'
const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`

export const studioLink = () =>
  wa(tr(
    "Hi Fera, I saw the Mina Cole website you built. I'd like a website like this for my business.",
    "Bonjour Fera, j'ai vu le site Mina Cole que vous avez créé. J'aimerais un site comme celui-ci pour mon activité.",
  ))
export const askSize = () => wa(tr(
  "Hi, I'm on the Mina Cole demo website by Fera's Studio. I have a question about my shoe size. My foot length is:",
  "Bonjour, je suis sur le site de démonstration Mina Cole de Fera's Studio. J'ai une question sur ma pointure. La longueur de mon pied est :",
))

export type Line = {id: string; colour: number; size: number; fit: FitId; qty: number}
export const keyOf = (l: Omit<Line, 'qty'>) => `${l.id}-${l.colour}-${l.size}-${l.fit}`
const good = (l: Line) => FITS.some((f) => f.id === l.fit) && PIECES.some((p) => p.id === l.id && p.colours[l.colour] && p.sizes.includes(l.size))
export const show = (l: Line) => {
  const p = piece(l.id)
  return {name: t2(p.name), image: `${p.id}-${l.colour}`, price: p.price, detail: `${t2(p.colours[l.colour].name)}, EU ${l.size}, ${t2(FITS.find((f) => f.id === l.fit)!.line)}`}
}
const KEY = 'demo-bag-mina-cole'
const read = (): Line[] => {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Line[]
    return Array.isArray(x) ? x.filter((l) => good(l) && l.qty >= 1 && l.qty <= 20) : []
  } catch {
    return []
  }
}

export function useBag() {
  const [lines, set] = useState(read)
  const [area, setArea] = useState<AreaId>('lagos')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable */
    }
  }, [lines])

  const add = (l: Omit<Line, 'qty'>) => set((x) =>
    x.some((y) => keyOf(y) === keyOf(l)) ? x.map((y) => (keyOf(y) === keyOf(l) ? {...y, qty: Math.min(20, y.qty + 1)} : y)) : [...x, {...l, qty: 1}])
  const change = (l: Line, by: number) => set((x) => x.map((y) => (keyOf(y) === keyOf(l) ? {...y, qty: Math.min(20, y.qty + by)} : y)).filter((y) => y.qty > 0))

  const goods = lines.reduce((n, l) => n + show(l).price * l.qty, 0)
  const place = AREAS.find((a) => a.id === area)!
  const delivery = place.fee ?? null
  const total = goods + (delivery ?? 0)

  const is = tr(': ', '\u00a0: ')
  const link = wa(
    [
      tr("Hi Mina Cole, I'd like to order:", 'Bonjour Mina Cole, je voudrais commander :'),
      ...lines.map((l) => `${l.qty} x ${show(l).name} (${show(l).detail}): ${money(show(l).price * l.qty)}`),
      '',
      `${tr('Delivery', 'Livraison')}${is}${t2(place.name)}, ${delivery === null ? tr('please tell me the fee', 'merci de me dire le prix') : money(delivery)}`,
      `${tr('Total', 'Total')}${is}${money(total)}`,
      ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
      ...(address.trim() ? [`${tr('Address', 'Adresse')}${is}${address.trim()}`] : []),
      '',
      tr("(Sent from the Mina Cole demo by Fera's Studio)", "(Envoyé depuis la démo Mina Cole de Fera's Studio)"),
    ].join('\n'),
  )
  return {lines, add, change, count: lines.reduce((n, l) => n + l.qty, 0), goods, area, setArea, place, delivery, total, name, setName, address, setAddress, link}
}
export type Bag = ReturnType<typeof useBag>
