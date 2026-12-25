import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Option = {name: Two; image: string; price?: number}
export type Kind = 'agbada' | 'senator' | 'extra'
/* image is a file in public/img. y is how far down the photo to look when it is cropped. sized: false means no size to choose. */
export type Piece = {id: string; name: Two; line: Two; price: number; kind: Kind; y?: string; sized?: false; heavy?: boolean; options: Option[]}
const one = (image: string): Option[] => [{name: ['', ''], image}]

export const PIECES: Piece[] = [
  {id: 'cow', name: ['Brown agbada, cowhide panel', 'Agbada marron, bande en peau'], line: ['Three pieces, gold thread on the neck', 'Trois pièces, fil doré au col'], price: 240000, kind: 'agbada', y: '0%', options: one('cow')},
  {id: 'slate', name: ['Slate blue agbada', 'Agbada bleu ardoise'], line: ['Three pieces and a cap, no embroidery', 'Trois pièces et un bonnet, sans broderie'], price: 180000, kind: 'agbada', y: '40%', options: one('slate')},
  {id: 'navy', name: ['Navy waffle agbada', 'Agbada bleu marine gaufré'], line: ['Three pieces and a cap, embroidered hem', 'Trois pièces et un bonnet, ourlet brodé'], price: 210000, kind: 'agbada', y: '40%', options: one('navy')},
  {id: 'black', name: ['Black beaded set', 'Ensemble noir perlé'], line: ['Open robe, long kaftan and cap', 'Robe ouverte, long kaftan et bonnet'], price: 320000, kind: 'agbada', y: '66%', options: one('blackset')},
  {id: 'gold', name: ['Gold beaded set', 'Ensemble doré perlé'], line: ['Beaded robe, wide trousers, cap and beads', 'Robe perlée, pantalon large, bonnet et colliers'], price: 450000, kind: 'agbada', y: '30%', options: one('gold')},
  {id: 'white', name: ['White and red set', 'Ensemble blanc et rouge'], line: ['Open robe, long kaftan and cap', 'Robe ouverte, long kaftan et bonnet'], price: 285000, kind: 'agbada', y: '60%', options: one('whiteset')},
  {id: 'velvet', name: ['Velvet senator', 'Senator en velours'], line: ['Top, wide trousers and cap', 'Haut, pantalon large et bonnet'], price: 195000, kind: 'senator', y: '0%', options: one('velvet')},
  {id: 'cap', name: ['Cowhide cap', 'Bonnet en peau'], line: ['Lined with cotton', 'Doublé de coton'], price: 32000, kind: 'extra', options: one('cap')},
  {id: 'cuffs', name: ['Beaded cuffs', 'Manchettes perlées'], line: ['Sold as a pair', 'Vendues par paire'], price: 18000, kind: 'extra', sized: false, options: one('cuffs')},
  {id: 'shoes', name: ['Brown lace-up shoes', 'Chaussures marron à lacets'], line: ['Real leather, sizes 40 to 47', 'Cuir véritable, du 40 au 47'], price: 65000, kind: 'extra', options: one('shoes')},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!
/* The four parts of the brown look. photo is the close-up shown for each. */
export const LOOK: {id: string; photo: string}[] = [{id: 'cap', photo: 'cap'}, {id: 'cow', photo: 'agbada'}, {id: 'cuffs', photo: 'cuffs'}, {id: 'shoes', photo: 'shoes'}]

export const SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL']
export const SHOES = ['40', '41', '42', '43', '44', '45', '46', '47']
export const CAPS = ['21', '22', '23', '24']
/* The measurements a tailor needs, in inches. */
export const MEASURES: {id: string; name: Two; how: Two; ph: string}[] = [
  {id: 'chest', name: ['Chest', 'Poitrine'], how: ['Around the widest part', 'Autour de la partie la plus large'], ph: '42'},
  {id: 'shoulder', name: ['Shoulder', 'Épaules'], how: ['From one edge to the other', "D'un bord à l'autre"], ph: '18'},
  {id: 'sleeve', name: ['Sleeve', 'Manche'], how: ['Shoulder to wrist', "De l'épaule au poignet"], ph: '25'},
  {id: 'top', name: ['Top length', 'Longueur du haut'], how: ['Shoulder to where it should stop', "De l'épaule jusqu'où il s'arrête"], ph: '38'},
  {id: 'waist', name: ['Waist', 'Taille'], how: ['Where your trousers sit', 'Là où se pose le pantalon'], ph: '34'},
  {id: 'trouser', name: ['Trouser length', 'Longueur du pantalon'], how: ['Waist to ankle', 'De la taille à la cheville'], ph: '41'},
]

/* Group price for weddings: the more men, the less each one pays. */
export const off = (men: number) => (men >= 20 ? 0.15 : men >= 10 ? 0.1 : men >= 5 ? 0.05 : 0)

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 4000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 6500},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
