import {useEffect, useState} from 'react'
import {AREAS, DEPOSIT, PIECES, SET_PRICE, piece, type AreaId} from './content'
import {money, t2, tr} from './i18n'

const STUDIO_WA = '2290161067468'
const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`

export const studioLink = () =>
  wa(tr(
    "Hi Fera, I saw the Teak & Thread website you built. I'd like a website like this for my business.",
    "Bonjour Fera, j'ai vu le site Teak & Thread que vous avez créé. J'aimerais un site comme celui-ci pour mon activité.",
  ))
export const askSize = () => wa(tr(
  "Hi, I'm on the Teak & Thread demo website by Fera's Studio. Please help me choose a sofa. The size of my parlour is:",
  "Bonjour, je suis sur le site de démonstration Teak & Thread de Fera's Studio. Aidez-moi à choisir un canapé. Les dimensions de mon salon sont :",
))

/* A full set is one line: the sofa colour and the chair fabric are kept in one number. */
export type Line = {id: string; colour: number; qty: number}
export const setCode = (sofa: number, chair: number) => sofa * 10 + chair
const good = (id: string, n: number) => (id === 'set' ? !!piece('sofa').options[Math.floor(n / 10)] && !!piece('chair').options[n % 10] : PIECES.some((p) => p.id === id && p.options[n]))
export const show = (l: Line) => {
  if (l.id === 'set') {
    const sofa = piece('sofa').options[Math.floor(l.colour / 10)]
    const chair = piece('chair').options[l.colour % 10]
    return {name: tr('Full parlour set', 'Salon complet'), image: sofa.image, price: SET_PRICE, big: true, made: true,
      detail: tr(`${sofa.name[0]} sofa, chairs in ${chair.name[0].toLowerCase()}, TV console, centre table`, `Canapé ${sofa.name[1].toLowerCase()}, fauteuils en ${chair.name[1].toLowerCase()}, meuble TV, table basse`)}
  }
  const p = piece(l.id)
  return {name: t2(p.name), image: p.options[l.colour].image, price: p.price, big: !!p.big, made: !!p.made, detail: t2(p.options[l.colour].name)}
}
const KEY = 'demo-bag-teak-and-thread'
const read = (): Line[] => {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Line[]
    return Array.isArray(x) ? x.filter((l) => good(l.id, l.colour) && l.qty >= 1 && l.qty <= 20) : []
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

  const same = (l: Line, id: string, colour: number) => l.id === id && l.colour === colour
  const add = (id: string, colour: number) => set((x) =>
    x.some((l) => same(l, id, colour)) ? x.map((l) => (same(l, id, colour) ? {...l, qty: Math.min(20, l.qty + 1)} : l)) : [...x, {id, colour, qty: 1}])
  const change = (id: string, colour: number, by: number) => set((x) => x.map((l) => (same(l, id, colour) ? {...l, qty: Math.min(20, l.qty + by)} : l)).filter((l) => l.qty > 0))

  const goods = lines.reduce((n, l) => n + show(l).price * l.qty, 0)
  const place = AREAS.find((a) => a.id === area)!
  const delivery = place.small === undefined ? null : lines.some((l) => show(l).big) ? place.big! : place.small
  const total = goods + (delivery ?? 0)
  const made = lines.filter((l) => show(l).made)
  const later = made.reduce((n, l) => n + show(l).price * l.qty, 0) * (1 - DEPOSIT)
  const now = total - later

  const is = tr(': ', '\u00a0: ')
  const link = wa(
    [
      tr("Hi Teak & Thread, I'd like to order:", 'Bonjour Teak & Thread, je voudrais commander :'),
      ...lines.map((l) => `${l.qty} x ${show(l).name} (${show(l).detail}): ${money(show(l).price * l.qty)}`),
      '',
      `${tr('Delivery', 'Livraison')}${is}${t2(place.name)}, ${delivery === null ? tr('please tell me the fee', 'merci de me dire le prix') : money(delivery)}`,
      `${tr('Total', 'Total')}${is}${money(total)}`,
      ...(later ? [`${tr('To pay now', 'À payer maintenant')}${is}${money(now)}`] : []),
      ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
      ...(address.trim() ? [`${tr('Address', 'Adresse')}${is}${address.trim()}`] : []),
      '',
      tr("(Sent from the Teak & Thread demo by Fera's Studio)", "(Envoyé depuis la démo Teak & Thread de Fera's Studio)"),
    ].join('\n'),
  )
  return {lines, add, change, count: lines.reduce((n, l) => n + l.qty, 0), goods, area, setArea, place, delivery, total, now, later, name, setName, address, setAddress, link}
}
export type Bag = ReturnType<typeof useBag>
