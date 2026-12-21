import {useEffect, useState} from 'react'

/* Demo-only shared state between the owner dashboard and the store:
   sold out wigs and blocked days show up on the shop and booking pages straight away. */
export type Lock = {on: boolean; opensAt: string; headline: string; headlineFr: string; password: string}
type Shared = {soldOut: string[]; daysOff: string[]; lock: Lock}
const defaultLock = (): Lock => {
  const d = new Date(Date.now() + 2 * 24 * 3600 * 1000)
  d.setHours(18, 0, 0, 0)
  return {on: false, opensAt: d.toISOString(), headline: 'The biggest sale of the year', headlineFr: "Les plus grandes soldes de l'année", password: 'SALE99'}
}
const KEY = 'demo-owner-99j'

const read = (): Shared => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const v = JSON.parse(raw)
      return {soldOut: [], daysOff: [], ...v, lock: {...defaultLock(), ...(v.lock ?? {})}}
    }
  } catch {
    /* storage unavailable */
  }
  return {soldOut: [], daysOff: [], lock: defaultLock()}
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

export const setLock = (patch: Partial<Lock>) => save({...state, lock: {...state.lock, ...patch}})

/* A visitor who typed the early-access password gets in for this visit. */
let early = false
try { early = sessionStorage.getItem('demo-early-99j') === '1' } catch { /* storage unavailable */ }
export const hasEarlyAccess = () => early
export const grantEarlyAccess = () => {
  early = true
  try { sessionStorage.setItem('demo-early-99j', '1') } catch { /* storage unavailable */ }
  listeners.forEach((fn) => fn(state))
}

export function useShared() {
  const [s, set] = useState(state)
  useEffect(() => {
    const on = (n: Shared) => set({...n})
    listeners.add(on)
    return () => void listeners.delete(on)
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
