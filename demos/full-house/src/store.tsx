import {useEffect, useState} from 'react'
import {DAY, DEPOSIT, EVENTS, MAX_GUESTS, MIN_GUESTS, NOTICE, ticketsFor, type EventId, type Ticket} from './content'
import {longDate, money, t2, tr} from './i18n'

/* The booking: event, guests and date. The right ticket follows from those. */

const STUDIO_WA = '2290161067468'
const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`

export const studioLink = () =>
  wa(tr(
    "Hi Fera, I saw the Full House Events website you built. I'd like a website like this for my business.",
    "Bonjour Fera, j'ai vu le site Full House Events que vous avez créé. J'aimerais un site comme celui-ci pour mon activité.",
  ))
export const hello = () => wa(tr("Hi, I'm on the Full House Events demo website by Fera's Studio and I have a question.", "Bonjour, je suis sur le site de démonstration Full House Events de Fera's Studio et j'ai une question."))

/* ---------- days ---------- */

export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const seed = (d: Date) => (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 7919
/* Sample diary: the same days always show as taken, Saturdays most of all. A real site reads the company's own calendar. */
const taken = (d: Date) => seed(d) % 13 < (d.getDay() === 6 ? 6 : 2)
export const firstDay = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + NOTICE)
  return d
}
export const isFree = (d: Date) => d >= firstDay() && !taken(d)

/* Starts on a free Saturday about three months away, the way most people plan. */
const startDay = () => {
  const d = firstDay()
  d.setDate(d.getDate() + 80)
  while (d.getDay() !== 6 || taken(d)) d.setDate(d.getDate() + 1)
  return d
}

/* ---------- which ticket ---------- */

export const fits = (event: EventId, guests: number, justDay: boolean): Ticket => {
  if (justDay) return DAY
  const [small, big, full] = ticketsFor(event)
  if (guests <= 50) return small
  if (guests <= 150 && (event === 'birthday' || event === 'other')) return big
  return full
}

/* ---------- booking ---------- */

const KEY = 'demo-booking-full-house'
type Saved = {event: EventId; guests: number; justDay: boolean}
const read = (): Saved => {
  const base: Saved = {event: 'wedding', guests: 300, justDay: false}
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Saved>
    return {
      event: EVENTS.some((e) => e.id === s.event) ? s.event! : base.event,
      guests: typeof s.guests === 'number' && s.guests >= MIN_GUESTS && s.guests <= MAX_GUESTS ? s.guests : base.guests,
      justDay: s.justDay === true,
    }
  } catch {
    return base
  }
}

export const guestText = (n: number) => (n >= MAX_GUESTS ? tr(`${MAX_GUESTS} or more`, `${MAX_GUESTS} ou plus`) : String(n))

export function useBooking() {
  const [s, set] = useState(read)
  const [day, setDay] = useState(startDay)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s))
    } catch {
      /* storage unavailable */
    }
  }, [s])

  const ticket = fits(s.event, s.guests, s.justDay)
  const deposit = ticket.price * DEPOSIT

  /* Tapping a ticket moves the event and guests to match it. */
  const pick = (t: Ticket) => set((x) => {
    if (t.id === 'small') return {...x, justDay: false, guests: Math.min(50, x.guests)}
    if (t.id === 'big') return {event: x.event === 'other' ? 'other' : 'birthday', justDay: false, guests: x.guests > 50 && x.guests <= 150 ? x.guests : 150}
    return {...x, justDay: false, guests: x.guests > 150 ? x.guests : 300}
  })

  const event = EVENTS.find((e) => e.id === s.event)!
  const price = `${ticket.from ? tr('from ', 'à partir de ') : ''}${money(ticket.price)}`
  const link = wa(
    [
      tr("Hi Full House, I'd like to hold this date.", 'Bonjour Full House, je voudrais réserver cette date.'),
      '',
      `${tr('Ticket', 'Formule')}: ${t2(ticket.name)}`,
      `${tr('Event', 'Événement')}: ${t2(event.name)}`,
      `${tr('Date', 'Date')}: ${longDate(day)}`,
      `${tr('Guests', 'Invités')}: ${guestText(s.guests)}`,
      `${tr('Planning fee', "Frais d'organisation")}: ${price}`,
      `${tr('Deposit to hold it', 'Acompte pour réserver')}: ${money(deposit)}`,
      '',
      tr("(Sent from the Full House Events demo by Fera's Studio)", "(Envoyé depuis la démo Full House Events de Fera's Studio)"),
    ].join('\n'),
  )
  return {
    ...s, day, setDay, ticket, deposit, link, pick,
    setEvent: (event: EventId) => set((x) => ({...x, event})),
    setGuests: (guests: number) => set((x) => ({...x, guests})),
    setJustDay: (justDay: boolean) => set((x) => ({...x, justDay})),
  }
}
export type Booking = ReturnType<typeof useBooking>
