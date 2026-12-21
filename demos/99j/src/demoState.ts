import {useEffect, useState} from 'react'

/* Demo-only shared state between the owner dashboard and the store:
   sold out wigs and blocked days show up on the shop and booking pages straight away. */
type Shared = {soldOut: string[]; daysOff: string[]}
const KEY = 'demo-owner-99j'

const read = (): Shared => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return {soldOut: [], daysOff: [], ...JSON.parse(raw)}
  } catch {
    /* storage unavailable */
  }
  return {soldOut: [], daysOff: []}
}

let state = read()
const listeners = new Set<(s: Shared) => void>()

const save = (next: Shared) => {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((fn) => fn(next))
}

export const toggleSoldOut = (id: string) =>
  save({...state, soldOut: state.soldOut.includes(id) ? state.soldOut.filter((x) => x !== id) : [...state.soldOut, id]})
export const toggleDayOff = (day: string) =>
  save({...state, daysOff: state.daysOff.includes(day) ? state.daysOff.filter((x) => x !== day) : [...state.daysOff, day]})

export function useShared() {
  const [s, set] = useState(state)
  useEffect(() => {
    listeners.add(set)
    return () => void listeners.delete(set)
  }, [])
  return s
}

/* Sundays, Christmas, Boxing Day and New Year's Day are closed. */
export const isOpen = (d: Date) => d.getDay() !== 0 && !['12-25', '12-26', '1-1'].includes(`${d.getMonth() + 1}-${d.getDate()}`)

/* The next six open days, as dates. Sundays, Christmas, Boxing Day and New Year's Day are closed. */
export function nextDays(count = 6, skip = 0) {
  const out: Date[] = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + skip)
  while (out.length < count) {
    d.setDate(d.getDate() + 1)
    if (isOpen(d)) out.push(new Date(d))
  }
  return out
}
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
