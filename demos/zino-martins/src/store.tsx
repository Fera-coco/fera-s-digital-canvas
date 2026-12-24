import {useEffect, useMemo, useState} from 'react'
import {CLOSED, EXTRAS, SHOOTS, SLOTS} from './content'
import {longDate, money, t2, timeName, tr} from './i18n'

/* Booking state, day and time availability, and the WhatsApp links. */

const STUDIO_WA = '2290161067468'
const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`

export const studioLink = () =>
  wa(tr(
    "Hi Fera, I saw the Zino Martins photography website you built. I'd like a website like this for my business.",
    "Bonjour Fera, j'ai vu le site du photographe Zino Martins que vous avez créé. J'aimerais un site comme celui-ci pour mon activité.",
  ))

export const hello = () => wa(tr("Hi, I'm on the Zino Martins demo website by Fera's Studio and I have a question.", "Bonjour, je suis sur le site de démonstration Zino Martins de Fera's Studio et j'ai une question."))

/* ---------- days ---------- */

export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const seed = (d: Date) => (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 7919
/* Sample diary: the same days always show as taken. A real site reads the photographer's own calendar. */
const HOLIDAYS = ['12-25', '12-26', '1-1']
const taken = (d: Date) => seed(d) % 11 < 3 || HOLIDAYS.includes(`${d.getMonth() + 1}-${d.getDate()}`)
export const isFree = (d: Date) => {
  const tomorrow = new Date()
  tomorrow.setHours(0, 0, 0, 0)
  tomorrow.setDate(tomorrow.getDate() + 1)
  return d >= tomorrow && !CLOSED.includes(d.getDay()) && !taken(d)
}
export const slotFree = (d: Date, h: number) => (seed(d) + h * 31) % 5 !== 0

const nextFree = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  /* Late in the month, open on the next one so there are days to choose from. */
  if (d.getDate() > 23) d.setMonth(d.getMonth() + 1, 0)
  for (let i = 0; i < 60; i++) {
    d.setDate(d.getDate() + 1)
    if (isFree(d)) break
  }
  return d
}
const firstSlot = (d: Date) => SLOTS.find((h) => slotFree(d, h)) ?? SLOTS[0]

/* ---------- booking ---------- */

const KEY = 'demo-booking-zino-martins'
type Saved = {shoot: string; extras: string[]; name: string}
const read = (): Saved => {
  const base = {shoot: 'birthday', extras: [], name: ''}
  try {
    const s = {...base, ...JSON.parse(localStorage.getItem(KEY) ?? '{}')} as Saved
    return {
      shoot: SHOOTS.some((x) => x.id === s.shoot) ? s.shoot : base.shoot,
      extras: Array.isArray(s.extras) ? s.extras.filter((e) => EXTRAS.some((x) => x.id === e)) : [],
      name: typeof s.name === 'string' ? s.name : '',
    }
  } catch {
    return base
  }
}

export function useBooking() {
  const [shootId, setShoot] = useState(() => read().shoot)
  const [extras, setExtras] = useState<string[]>(() => read().extras)
  const [name, setName] = useState(() => read().name)
  const [day, setDayRaw] = useState(nextFree)
  const [hour, setHour] = useState(() => firstSlot(day))

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({shoot: shootId, extras, name}))
    } catch {
      /* storage unavailable */
    }
  }, [shootId, extras, name])

  const shoot = SHOOTS.find((s) => s.id === shootId)!
  const total = useMemo(() => shoot.price + EXTRAS.filter((e) => extras.includes(e.id)).reduce((n, e) => n + e.price, 0), [shoot, extras])
  const deposit = total / 2

  const setDay = (d: Date) => {
    setDayRaw(d)
    setHour((h) => (slotFree(d, h) ? h : firstSlot(d)))
  }
  const toggleExtra = (id: string) => setExtras((x) => (x.includes(id) ? x.filter((e) => e !== id) : [...x, id]))

  const when = `${longDate(day)}, ${shoot.fullDay ? tr('full day', 'journée entière') : timeName(hour)}`
  const added = EXTRAS.filter((e) => extras.includes(e.id)).map((e) => t2(e.name)).join(', ')
  const link = wa(
    [
      tr(`Hi Zino, I'd like to book a shoot.`, `Bonjour Zino, je voudrais réserver une séance.`),
      '',
      `${tr('Name', 'Nom')}: ${name.trim()}`,
      `${tr('Shoot', 'Séance')}: ${t2(shoot.name)}`,
      ...(added ? [`${tr('Extras', 'En plus')}: ${added}`] : []),
      `${tr('Date', 'Date')}: ${when}`,
      `${tr('Price', 'Prix')}: ${shoot.from ? tr('from ', 'à partir de ') : ''}${money(total)}`,
      `${tr('Deposit', 'Acompte')}: ${money(deposit)}`,
      '',
      tr("(Sent from the Zino Martins demo by Fera's Studio)", "(Envoyé depuis la démo Zino Martins de Fera's Studio)"),
    ].join('\n'),
  )
  return {shoot, setShoot, extras, toggleExtra, name, setName, day, setDay, hour, setHour, total, deposit, when, link}
}
export type Booking = ReturnType<typeof useBooking>
