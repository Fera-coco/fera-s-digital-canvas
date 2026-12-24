import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Colour = {name: Two; hex: string}
export type Kind = 'seats' | 'lamps' | 'decor'
export type Piece = {id: string; name: Two; size: string; price: number; kind: Kind; big?: boolean; made?: boolean; colours: Colour[]}

const c = (en: string, fr: string, hex: string): Colour => ({name: [en, fr], hex})
const pink = c('Pink', 'Rose', '#ff7fb2')
const blue = c('Blue', 'Bleu', '#2f5bea')
const red = c('Red', 'Rouge', '#e2231a')
const yellow = c('Yellow', 'Jaune', '#ffc02e')
const green = c('Green', 'Vert', '#12805c')

/* The order of colours matches the picture files: sofa-0.webp is the first colour. */
export const PIECES: Piece[] = [
  {id: 'sofa', name: ['Two seater sofa', 'Canapé deux places'], size: '210 × 90 cm', price: 890000, kind: 'seats', big: true, made: true, colours: [pink, blue, c('Coral', 'Corail', '#f0523a')]},
  {id: 'chair', name: ['Round armchair', 'Fauteuil rond'], size: '95 × 85 cm', price: 385000, kind: 'seats', big: true, made: true, colours: [green, yellow, pink]},
  {id: 'floorlamp', name: ['Floor lamp', 'Lampadaire'], size: '165 cm', price: 120000, kind: 'lamps', big: true, colours: [red, yellow, blue]},
  {id: 'cloud', name: ['Side table', "Table d'appoint"], size: '45 × 45 cm', price: 95000, kind: 'decor', colours: [c('White and red', 'Blanc et rouge', 'linear-gradient(#fff 50%, #e2231a 50%)'), c('Pink and coral', 'Rose et corail', 'linear-gradient(#ffb3d1 50%, #ff5a3c 50%)'), c('White and blue', 'Blanc et bleu', 'linear-gradient(#fff 50%, #2f5bea 50%)')]},
  {id: 'mirror', name: ['Wavy mirror', 'Miroir ondulé'], size: '80 × 100 cm', price: 68000, kind: 'decor', colours: [blue, red, yellow]},
  {id: 'rug', name: ['Rug', 'Tapis'], size: '300 × 180 cm', price: 145000, kind: 'decor', big: true, colours: [blue, pink, green]},
  {id: 'em', name: ['Arch stool', 'Tabouret arche'], size: '50 × 40 cm', price: 78000, kind: 'seats', colours: [yellow, red, green]},
  {id: 'vase', name: ['Fluted vase', 'Vase cannelé'], size: '30 cm', price: 22000, kind: 'decor', colours: [pink, c('Mint', 'Menthe', '#58b98a'), yellow]},
  {id: 'pebble', name: ['Dome lamp', 'Lampe dôme'], size: '45 cm', price: 72000, kind: 'lamps', colours: [red, yellow, blue]},
  {id: 'tulip', name: ['Pleated lamp', 'Lampe plissée'], size: '42 cm', price: 58000, kind: 'lamps', colours: [pink, red, yellow]},
  {id: 'noodle', name: ['Loop lamp', 'Lampe boucle'], size: '48 cm', price: 85000, kind: 'lamps', colours: [blue, c('Plum', 'Prune', '#7a1230'), red]},
  {id: 'stack', name: ['Three ring lamp', 'Lampe trois anneaux'], size: '44 cm', price: 64000, kind: 'lamps', colours: [c('Coral', 'Corail', '#ff8a76'), pink, yellow]},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

/* The pieces that can stand in the room, back to front. */
export const ROOM = ['rug', 'mirror', 'floorlamp', 'sofa', 'chair', 'em', 'cloud', 'vase'] as const
export type RoomId = (typeof ROOM)[number]
/* The order they arrive in, and the order of the tray. */
export const ARRIVE: RoomId[] = ['sofa', 'rug', 'floorlamp', 'cloud', 'vase', 'mirror', 'chair', 'em']

export type Look = Record<RoomId, number>
export const FIRST_LOOK: Look = {rug: 0, mirror: 0, floorlamp: 0, sofa: 0, chair: 0, em: 0, cloud: 0, vase: 0}
export const WARM_LOOK: Look = {rug: 1, mirror: 1, floorlamp: 0, sofa: 2, chair: 2, em: 1, cloud: 0, vase: 0}

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; time: Two; small?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], time: ['1 to 3 days', '1 à 3 jours'], small: 5000, big: 25000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], time: ['4 to 7 days', '4 à 7 jours']},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou'], time: ['4 to 7 days', '4 à 7 jours']},
]
/* Share paid to start a piece that is made to order. */
export const DEPOSIT = 0.5
