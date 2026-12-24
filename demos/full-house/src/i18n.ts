import {useEffect, useState} from 'react'
import {CFA_PER_NAIRA} from './content'

/* English shows naira first, French shows CFA first. The choice is remembered. */
export type Lang = 'en' | 'fr'
export type Two = readonly [en: string, fr: string]
const KEY = 'demo-lang-full-house'

let current: Lang = (() => {
  try {
    return localStorage.getItem(KEY) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
})()
const listeners = new Set<(l: Lang) => void>()

export const getLang = () => current
export const setLang = (l: Lang) => {
  current = l
  try {
    localStorage.setItem(KEY, l)
  } catch {
    /* storage unavailable */
  }
  document.documentElement.lang = l
  listeners.forEach((fn) => fn(l))
}

export function useLang() {
  const [lang, set] = useState<Lang>(current)
  useEffect(() => {
    document.documentElement.lang = current
    listeners.add(set)
    return () => void listeners.delete(set)
  }, [])
  return lang
}

/* French puts a space before ? ! and :, and it must not wrap onto a new line. */
export const tr = (en: string, fr: string) => (current === 'fr' ? fr.replace(/ ([?!:])/g, '\u00a0$1') : en)
export const t2 = (p: Two) => tr(p[0], p[1])

const naira = (n: number) => '₦' + n.toLocaleString('en-NG')
const cfa = (n: number) => {
  const s = Math.round(n * CFA_PER_NAIRA).toLocaleString('en-NG')
  return current === 'fr' ? `${s.replace(/,/g, '\u00a0')}\u00a0FCFA` : `${s} CFA`
}
export const money = (n: number) => (current === 'fr' ? cfa(n) : naira(n))
export const otherMoney = (n: number) => (current === 'fr' ? naira(n) : cfa(n))

const locale = () => (current === 'fr' ? 'fr-FR' : 'en-GB')
export const longDate = (d: Date) => d.toLocaleDateString(locale(), {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})
export const shortDate = (d: Date) => d.toLocaleDateString(locale(), {day: 'numeric', month: 'long'})
export const tinyDate = (d: Date) => d.toLocaleDateString(locale(), {day: 'numeric', month: 'short'})
export const weekday = (d: Date) => d.toLocaleDateString(locale(), {weekday: 'long'})
export const monthName = (d: Date) => {
  const s = d.toLocaleDateString(locale(), {month: 'long', year: 'numeric'})
  return s[0].toUpperCase() + s.slice(1)
}
