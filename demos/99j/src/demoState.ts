import {useEffect, useState} from 'react'
import {PRODUCTS, type Product} from './content'

/* Demo-only shared state between the owner dashboard and the store:
   sold out wigs and blocked days show up on the shop and booking pages straight away. */
export type Lock = {on: boolean; opensAt: string; headline: string; headlineFr: string; password: string}
type Shared = {soldOut: string[]; daysOff: string[]; lock: Lock; added: Product[]; orderStatus: Record<string, number>; look: Record<string, string>; accent: string}
const defaultLock = (): Lock => {
  const d = new Date(Date.now() + 2 * 24 * 3600 * 1000)
  d.setHours(18, 0, 0, 0)
  return {on: false, opensAt: d.toISOString(), headline: 'The biggest sale of the year', headlineFr: "Les plus grandes soldes de l'année", password: 'SALE99'}
}
const KEY = 'demo-owner-99j'
const blank = (): Shared => ({soldOut: [], daysOff: [], lock: defaultLock(), added: [], orderStatus: {}, look: {}, accent: ''})

const read = (): Shared => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const v = JSON.parse(raw)
      return {...blank(), ...v, lock: {...defaultLock(), ...(v.lock ?? {})}}
    }
  } catch {
    /* storage unavailable */
  }
  return blank()
}

let state = read()

/* Wigs the owner adds go to the front of the shop. */
const BASE = [...PRODUCTS]
const syncProducts = () => PRODUCTS.splice(0, PRODUCTS.length, ...state.added, ...BASE)
syncProducts()

export const ACCENTS: [string, string, string, string][] = [
  ['', 'Pink', 'Rose', '#d9468c'],
  ['gold', 'Gold', 'Or', '#a87a2c'],
  ['wine', 'Wine', 'Bordeaux', '#8a1c3c'],
  ['black', 'Black', 'Noir', '#141414'],
]
const BLUSH: Record<string, string> = {gold: '#f8f1e4', wine: '#f8ecef', black: '#f2f2f2'}
const applyAccent = () => {
  const a = ACCENTS.find((x) => x[0] === state.accent) ?? ACCENTS[0]
  const root = document.documentElement.style
  if (!state.accent) { root.removeProperty('--color-pink'); root.removeProperty('--color-blush'); return }
  root.setProperty('--color-pink', a[3])
  root.setProperty('--color-blush', BLUSH[state.accent] ?? '#fbf1f6')
}
applyAccent()
const listeners = new Set<(s: Shared) => void>()

const save = (next: Shared) => {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage unavailable */
  }
  syncProducts()
  applyAccent()
  listeners.forEach((fn) => fn(next))
}

export const addProduct = (p: Product) => save({...state, added: [p, ...state.added]})
export const removeProduct = (id: string) => save({...state, added: state.added.filter((x) => x.id !== id)})
export const setOrderStatus = (id: string, n: number) => save({...state, orderStatus: {...state.orderStatus, [id]: n}})
export const setLook = (key: string, value: string) => save({...state, look: {...state.look, [key]: value}})
export const setAccent = (accent: string) => save({...state, accent})
export const getLook = () => state.look

/* Everything the visitor changed lives in this browser only. Reset puts the demo back. */
export const resetDemo = () => {
  try {
    ;['demo-owner-99j', 'demo-notify-99j', 'demo-cart-99j'].forEach((k) => localStorage.removeItem(k))
    sessionStorage.removeItem('demo-early-99j')
  } catch {
    /* storage unavailable */
  }
  location.hash = '#/owner'
  location.reload()
}

export const toggleSoldOut = (id: string) =>
  save({...state, soldOut: state.soldOut.includes(id) ? state.soldOut.filter((x) => x !== id) : [...state.soldOut, id]})
export const toggleDayOff = (day: string) =>
  save({...state, daysOff: state.daysOff.includes(day) ? state.daysOff.filter((x) => x !== day) : [...state.daysOff, day]})

export const setLock = (patch: Partial<Lock>) => save({...state, lock: {...state.lock, ...patch}})

/* The owner can look around her own locked store for this visit. */
let early = false
try { early = sessionStorage.getItem('demo-early-99j') === '1' } catch { /* storage unavailable */ }
export const hasEarlyAccess = () => early
export const grantEarlyAccess = (on = true) => {
  early = on
  try { if (on) sessionStorage.setItem('demo-early-99j', '1'); else sessionStorage.removeItem('demo-early-99j') } catch { /* storage unavailable */ }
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
