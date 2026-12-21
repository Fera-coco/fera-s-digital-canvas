import {useEffect, useState} from 'react'
import {CFA_PER_NAIRA, type Product, type Service} from './content'

/* English with naira, French with CFA. The choice is kept as visitors move between pages. */
export type Lang = 'en' | 'fr'
const KEY = 'demo-lang-99j'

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

/* Pick the English or French text. */
export const tr = (en: string, fr: string) => (current === 'fr' ? fr : en)

const group = (n: number) => n.toLocaleString('en-NG').replace(/,/g, ' ')
export const money = (n: number) => (current === 'fr' ? `${group(Math.round(n * CFA_PER_NAIRA))} FCFA` : '₦' + n.toLocaleString('en-NG'))

export const pName = (p: Product) => tr(p.name, p.nameFr)
export const pNote = (p: Product) => tr(p.note, p.noteFr)
export const pDetail = (p: Product) => tr(p.detail, p.detailFr)
export const sName = (s: Service) => tr(s.name, s.nameFr)
export const sTime = (s: Service) => tr(s.time, s.timeFr)

const CAT: Record<string, [string, string]> = {
  All: ['All', 'Tout'],
  Wigs: ['Wigs', 'Perruques'],
  Extensions: ['Extensions & bundles', 'Extensions et mèches'],
  Ponytails: ['Ponytails', 'Queues de cheval'],
}
export const catName = (c: string) => tr(...(CAT[c] ?? [c, c]))

const TEX: Record<string, [string, string]> = {
  All: ['All textures', 'Toutes textures'],
  Straight: ['Straight', 'Lisse'],
  'Body wave': ['Body wave', 'Body wave'],
  'Deep wave': ['Deep wave', 'Deep wave'],
  Curly: ['Curly', 'Bouclé'],
}
export const texName = (t: string) => tr(...(TEX[t] ?? [t, t]))

const OPT: Record<string, string> = {Length: 'Longueur', Texture: 'Texture', Colour: 'Couleur', Choose: 'Choisir'}
export const optLabel = (l?: string) => tr(l ?? 'Choose', OPT[l ?? 'Choose'] ?? l ?? 'Choisir')
/* "20 inch" reads "20 pouces" in French. */
export const optValue = (v: string) => (current === 'fr' ? v.replace(/ inch$/, ' pouces') : v)
