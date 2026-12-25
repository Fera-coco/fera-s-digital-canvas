import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* ---------- sizes ---------- */

export const MIN_CM = 22
export const MAX_CM = 28
export const FIRST_CM = 24.5
/* EU sizes count in steps of two thirds of a centimetre, with about 1.5 cm of room for the toes. */
export const sizeFor = (cm: number) => Math.min(44, Math.max(35, Math.round((cm + 1.5) * 1.5)))
/* One foot length for each EU size, for when a size is tapped instead. */
export const SIZES = Array.from({length: 10}, (_, k) => k + 35).map((eu) => {
  const all = Array.from({length: 13}, (_, k) => MIN_CM + k / 2).filter((cm) => sizeFor(cm) === eu)
  return {eu, cm: all[all.length - 1]}
})
export type FitId = 'slim' | 'normal' | 'wide'
export const FITS: {id: FitId; name: Two; line: Two}[] = [
  {id: 'slim', name: ['Slim', 'Fin'], line: ['slim fit', 'pied fin']},
  {id: 'normal', name: ['Normal', 'Normal'], line: ['normal fit', 'pied normal']},
  {id: 'wide', name: ['Wide', 'Large'], line: ['wide fit', 'pied large']},
]

/* ---------- shoes ---------- */

export type Colour = {name: Two; hex: string}
export type Piece = {id: string; name: Two; price: number; sizes: number[]; colours: Colour[]}
const c = (en: string, fr: string, hex: string): Colour => ({name: [en, fr], hex})
const pink = c('Pink', 'Rose', '#f47ba5')
const black = c('Black', 'Noir', '#161616')
const red = c('Red', 'Rouge', '#d3211c')
const blue = c('Blue', 'Bleu', '#3f7fe0')
const yellow = c('Yellow', 'Jaune', '#eeb63a')
const gold = c('Mustard', 'Moutarde', '#c9952f')
const half = (a: string, b: string) => `linear-gradient(90deg, ${a} 50%, ${b} 50%)`
const range = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k)

/* The order of colours matches the picture files: puffy-0.webp is the first colour. */
export const PIECES: Piece[] = [
  {id: 'puffy', name: ['Puffy platform', 'Plateforme matelassée'], price: 38000, sizes: range(35, 44), colours: [pink, black, blue, yellow]},
  {id: 'wide', name: ['Knot mule', 'Mule à nœud'], price: 52000, sizes: range(36, 42), colours: [pink, red, black]},
  {id: 'cross', name: ['Cross slide', 'Claquette croisée'], price: 29500, sizes: range(35, 44), colours: [c('White and black', 'Blanc et noir', half('#fff', '#161616')), c('Pink and red', 'Rose et rouge', half('#f47ba5', '#d3211c')), c('Yellow and white', 'Jaune et blanc', half('#eeb63a', '#fff'))]},
  {id: 'strappy', name: ['Evening sandal', 'Sandale du soir'], price: 58000, sizes: range(36, 41), colours: [black, gold, red]},
  {id: 'woven', name: ['Rope slide', 'Claquette tressée'], price: 36000, sizes: range(35, 44), colours: [c('Pink and white', 'Rose et blanc', half('#f47ba5', '#fff')), c('Green', 'Vert', half('#17694a', '#8fcfae')), c('Black and white', 'Noir et blanc', half('#161616', '#fff'))]},
  {id: 'wedge', name: ['Cork wedge', 'Compensée en liège'], price: 46000, sizes: range(36, 43), colours: [black, pink, blue]},
  {id: 'band', name: ['Low heel mule', 'Mule petit talon'], price: 44000, sizes: range(35, 42), colours: [red, c('White', 'Blanc', '#ffffff'), black]},
  {id: 'flatank', name: ['Flat strappy sandal', 'Sandale plate à brides'], price: 32000, sizes: range(35, 44), colours: [black, pink, gold]},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

/* The big shoe on the ruler, and the page colour that goes with it. */
export const HERO: (Colour & {image: string; page: string})[] = [
  {...pink, image: 'side-0', page: '#ffc4d8'},
  {...black, image: 'side-1', page: '#e6e6ea'},
  {...blue, image: 'side-2', page: '#bcd5fb'},
  {...yellow, image: 'side-3', page: '#ffe08a'},
]

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 4000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 6500},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
