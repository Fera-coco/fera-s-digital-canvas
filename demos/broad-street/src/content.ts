import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. */
export const photo = (id: string, w: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=78&w=${w}${crop}`

export type Option = {name: Two; hex?: string; image: string; price?: number}
export type Kind = 'senator' | 'kaftan' | 'agbada'
export type Piece = {id: string; name: Two; line: Two; price: number; kind: Kind; heavy?: boolean; options: Option[]}

/* One man, one cut, nine colours. tint is the page colour behind each one. */
export const LOOKS: {id: string; opt: number; name: Two; what: Two; hex: string; tint: string; image: string}[] = [
  {id: 'senator', opt: 0, name: ['Navy', 'Bleu marine'], what: ['Senator set', 'Ensemble senator'], hex: '#1f2745', tint: '#dfe5ee', image: '1731595758794-42a3146c81f5'},
  {id: 'senator', opt: 1, name: ['Wine', 'Bordeaux'], what: ['Senator set', 'Ensemble senator'], hex: '#8e2747', tint: '#f0e0e2', image: '1731595758959-6fd1eb3a1629'},
  {id: 'senator', opt: 2, name: ['Royal blue', 'Bleu roi'], what: ['Senator set', 'Ensemble senator'], hex: '#1540a8', tint: '#dce6f5', image: '1731595758664-a49841e32ba6'},
  {id: 'senator', opt: 3, name: ['Brown', 'Marron'], what: ['Senator set', 'Ensemble senator'], hex: '#5b3a2a', tint: '#ebe3dc', image: '1731595758951-d7f852342113'},
  {id: 'senator', opt: 4, name: ['Butter', 'Beurre'], what: ['Senator set', 'Ensemble senator'], hex: '#ecc887', tint: '#f4ecd9', image: '1731595758668-3d2fabfe1fdb'},
  {id: 'senator', opt: 5, name: ['Teal', 'Bleu canard'], what: ['Senator set', 'Ensemble senator'], hex: '#7fb9c9', tint: '#dcecf0', image: '1731595758750-325dbf210b47'},
  {id: 'senator', opt: 6, name: ['Black', 'Noir'], what: ['Senator set', 'Ensemble senator'], hex: '#1b1b1c', tint: '#e7e7e8', image: '1731595758644-b6dd573a38d7'},
  {id: 'short', opt: 0, name: ['Sky', 'Bleu ciel'], what: ['Short sleeve senator', 'Senator manches courtes'], hex: '#6ba4e6', tint: '#deebf9', image: '1731595758457-9928fd0b0890'},
  {id: 'grey', opt: 0, name: ['Grey', 'Gris'], what: ['Three piece agbada', 'Agbada trois pièces'], hex: '#7d7f82', tint: '#e8e9e9', image: '1731595758998-675d8ac32e36'},
]

export const PIECES: Piece[] = [
  {id: 'senator', name: ['Senator set', 'Ensemble senator'], line: ['Top and trousers, embroidered pocket', 'Haut et pantalon, poche brodée'], price: 78000, kind: 'senator', options: LOOKS.filter((l) => l.id === 'senator').map((l) => ({name: l.name, hex: l.hex, image: l.image}))},
  {id: 'short', name: ['Short sleeve senator', 'Senator manches courtes'], line: ['Top and trousers, trimmed hem', 'Haut et pantalon, ourlet brodé'], price: 65000, kind: 'senator', options: [{name: ['Sky', 'Bleu ciel'], hex: '#6ba4e6', image: '1731595759055-2c2ecd282d74'}]},
  {id: 'gold', name: ['Butter senator, crest pocket', 'Senator beurre, poche motif'], line: ['Top and trousers', 'Haut et pantalon'], price: 84000, kind: 'senator', options: [{name: ['Butter', 'Beurre'], hex: '#ecc887', image: '1731595759176-beaca5f8ebd3'}]},
  {id: 'cocoa', name: ['Brown senator, gold thread', 'Senator marron, fil doré'], line: ['Top and trousers', 'Haut et pantalon'], price: 88000, kind: 'senator', options: [{name: ['Brown', 'Marron'], hex: '#5b3a2a', image: '1731595759307-e84599f5291a'}]},
  {id: 'purple', name: ['Purple kaftan', 'Kaftan violet'], line: ['Plain top, buttoned cuffs', 'Haut uni, poignets boutonnés'], price: 58000, kind: 'kaftan', options: [{name: ['Purple', 'Violet'], hex: '#5a2a6b', image: '1645395375692-502558949baa'}]},
  {id: 'teal', name: ['Teal kaftan and cap', 'Kaftan bleu canard et bonnet'], line: ['Top, trousers and cap', 'Haut, pantalon et bonnet'], price: 72000, kind: 'kaftan', options: [{name: ['Teal', 'Bleu canard'], hex: '#2f7485', image: '1652702954883-622efc786f70'}]},
  {id: 'print', name: ['Printed kaftan', 'Kaftan imprimé'], line: ['Cotton, short sleeves', 'Coton, manches courtes'], price: 54000, kind: 'kaftan', options: [{name: ['Print', 'Imprimé'], hex: '#8d8078', image: '1763823132521-72f373850de2'}]},
  {id: 'grey', name: ['Grey agbada', 'Agbada gris'], line: ['Three pieces, white embroidery', 'Trois pièces, broderie blanche'], price: 185000, kind: 'agbada', heavy: true, options: [{name: ['Grey', 'Gris'], hex: '#7d7f82', image: '1731595759478-baaa99a4a6fe'}]},
  {id: 'coral', name: ['Coral agbada', 'Agbada corail'], line: ['Three pieces, full chest embroidery', 'Trois pièces, broderie sur la poitrine'], price: 210000, kind: 'agbada', heavy: true, options: [{name: ['Coral', 'Corail'], hex: '#d9797a', image: '1776880470556-21bd84d081e1'}]},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

export const SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL']
/* The measurements a tailor needs, in inches. */
export const MEASURES: {id: string; name: Two; how: Two; ph: string}[] = [
  {id: 'chest', name: ['Chest', 'Poitrine'], how: ['Around the widest part', "Autour de la partie la plus large"], ph: '42'},
  {id: 'shoulder', name: ['Shoulder', 'Épaules'], how: ['From one edge to the other', "D'un bord à l'autre"], ph: '18'},
  {id: 'sleeve', name: ['Sleeve', 'Manche'], how: ['Shoulder to wrist', "De l'épaule au poignet"], ph: '25'},
  {id: 'top', name: ['Top length', 'Longueur du haut'], how: ['Shoulder to where it should stop', "De l'épaule jusqu'où il s'arrête"], ph: '38'},
  {id: 'waist', name: ['Waist', 'Taille'], how: ['Where your trousers sit', 'Là où se pose le pantalon'], ph: '34'},
  {id: 'trouser', name: ['Trouser length', 'Longueur du pantalon'], how: ['Waist to ankle', 'De la taille à la cheville'], ph: '41'},
]

/* Group price for weddings: the more men, the less each one pays. */
export const GROUP = 78000
export const off = (men: number) => (men >= 20 ? 0.15 : men >= 10 ? 0.1 : men >= 5 ? 0.05 : 0)
export const COUPLE = '1589199051916-92cd36b97ffa'
export const DETAIL = '1731595759530-d576c7e2de3f'

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 4000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 6500},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
