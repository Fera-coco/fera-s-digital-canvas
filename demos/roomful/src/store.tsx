import {useEffect, useState} from 'react'
import {AREAS, DEPOSIT, PIECES, piece, type AreaId} from './content'
import {money, t2, tr} from './i18n'

const STUDIO_WA = '2290161067468'
const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`

export const studioLink = () =>
  wa(tr(
    "Hi Fera, I saw the Roomful website you built. I'd like a website like this for my business.",
    "Bonjour Fera, j'ai vu le site Roomful que vous avez créé. J'aimerais un site comme celui-ci pour mon activité.",
  ))
export const roomPicture = () => wa(tr(
  "Hi, I'm on the Roomful demo website by Fera's Studio. I'd like help choosing pieces for my room. Here is a picture:",
  "Bonjour, je suis sur le site de démonstration Roomful de Fera's Studio. J'aimerais de l'aide pour choisir des pièces pour mon salon. Voici une photo :",
))

export type Line = {id: string; colour: number; qty: number}
const KEY = 'demo-bag-roomful'
const read = (): Line[] => {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Line[]
    return Array.isArray(x) ? x.filter((l) => PIECES.some((p) => p.id === l.id && p.colours[l.colour]) && l.qty >= 1 && l.qty <= 20) : []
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
  /* Ordering the room twice must not double it. */
  const addRoom = (room: {id: string; colour: number}[]) => set((x) => [...x, ...room.filter((r) => !x.some((l) => same(l, r.id, r.colour))).map((r) => ({...r, qty: 1}))])
  const change = (id: string, colour: number, by: number) => set((x) => x.map((l) => (same(l, id, colour) ? {...l, qty: Math.min(20, l.qty + by)} : l)).filter((l) => l.qty > 0))

  const goods = lines.reduce((n, l) => n + piece(l.id).price * l.qty, 0)
  const place = AREAS.find((a) => a.id === area)!
  const delivery = place.small === undefined ? null : lines.some((l) => piece(l.id).big) ? place.big! : place.small
  const total = goods + (delivery ?? 0)
  const made = lines.filter((l) => piece(l.id).made)
  const later = made.reduce((n, l) => n + piece(l.id).price * l.qty, 0) * (1 - DEPOSIT)
  const now = total - later

  const is = tr(': ', '\u00a0: ')
  const link = wa(
    [
      tr("Hi Roomful, I'd like to order:", 'Bonjour Roomful, je voudrais commander :'),
      ...lines.map((l) => `${l.qty} x ${t2(piece(l.id).name)} (${t2(piece(l.id).colours[l.colour].name)}): ${money(piece(l.id).price * l.qty)}`),
      '',
      `${tr('Delivery', 'Livraison')}${is}${t2(place.name)}, ${delivery === null ? tr('please tell me the fee', 'merci de me dire le prix') : money(delivery)}`,
      `${tr('Total', 'Total')}${is}${money(total)}`,
      ...(later ? [`${tr('To pay now', 'À payer maintenant')}${is}${money(now)}`] : []),
      ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
      ...(address.trim() ? [`${tr('Address', 'Adresse')}${is}${address.trim()}`] : []),
      '',
      tr("(Sent from the Roomful demo by Fera's Studio)", "(Envoyé depuis la démo Roomful de Fera's Studio)"),
    ].join('\n'),
  )
  return {lines, add, addRoom, change, count: lines.reduce((n, l) => n + l.qty, 0), goods, area, setArea, place, delivery, total, now, later, name, setName, address, setAddress, link}
}
export type Bag = ReturnType<typeof useBag>
