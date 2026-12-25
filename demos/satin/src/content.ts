import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. */
export const photo = (id: string, w: number, h: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}${crop}`

export type Option = {name: Two; image: string; price?: number}
/* job is the word on the shelf. how is what to do with it. */
export type Piece = {id: string; name: Two; job: Two; how: Two; size: string; price: number; heavy?: boolean; options: Option[]}
const one = (image: string): Option[] => [{name: ['', ''], image}]
export const PIECES: Piece[] = [
  {id: 'wash', name: ['Honey face wash', 'Nettoyant au miel'], job: ['Wash', 'Laver'], how: ['Two pumps on a wet face, then rinse', 'Deux pressions sur visage mouillé, puis rincez'], size: '150ml', price: 9500, options: one('1623143445418-40c192fa3d11')},
  {id: 'soap', name: ['Charcoal and shea soap', 'Savon charbon et karité'], job: ['Wash', 'Laver'], how: ['Rub in your hands first, never on your face', 'Faites mousser dans les mains, jamais sur le visage'], size: '120g', price: 4500, options: one('1607006344380-b6775a0824a7')},
  {id: 'toner', name: ['Rice water toner', 'Tonique eau de riz'], job: ['Calm', 'Apaiser'], how: ['Pat on with your palms', 'Tapotez avec les paumes'], size: '200ml', price: 10500, options: one('1597317628840-d3472f7aa7fc')},
  {id: 'vitc', name: ['Vitamin C serum', 'Sérum vitamine C'], job: ['Brighten', 'Éclat'], how: ['Four drops, mornings only', 'Quatre gouttes, le matin seulement'], size: '30ml', price: 16500, options: one('1576426863848-c21f53c60b19')},
  {id: 'spot', name: ['Dark spot serum', 'Sérum anti-taches'], job: ['Fade spots', 'Taches'], how: ['A drop on each spot, nights only', 'Une goutte sur chaque tache, le soir'], size: '30ml', price: 18000, options: one('1707539160277-e39464517645')},
  {id: 'day', name: ['Light day cream', 'Crème de jour légère'], job: ['Moisturise', 'Hydrater'], how: ['A small scoop for face and neck', 'Une noisette pour visage et cou'], size: '50ml', price: 13500, options: one('1654967073950-2293abdf1c5b')},
  {id: 'night', name: ['Rich night cream', 'Crème de nuit riche'], job: ['Moisturise', 'Hydrater'], how: ['Press it in before you sleep', 'Pressez-la avant de dormir'], size: '50ml', price: 15500, options: one('1785581778868-79100f7fe56c')},
  {id: 'sun', name: ['Sunscreen SPF 50', 'Crème solaire SPF 50'], job: ['Protect', 'Protéger'], how: ['Two fingers long. Leaves no white face', 'Deux doigts de crème. Aucune trace blanche'], size: '50ml', price: 14000, options: one('1638609927040-8a7e97cd9d6a')},
  {id: 'body', name: ['Milk body lotion', 'Lait pour le corps'], job: ['Body', 'Corps'], how: ['Right after your bath', 'Juste après la douche'], size: '400ml', price: 12500, options: one('1597931752949-98c74b5b159f')},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

export const SKINS: {id: string; name: Two; am: string[]; pm: string[]}[] = [
  {id: 'oily', name: ['shines by noon', 'brille dès midi'], am: ['soap', 'toner', 'day', 'sun'], pm: ['soap', 'toner', 'day']},
  {id: 'dry', name: ['feels tight and dry', 'tire et se dessèche'], am: ['wash', 'vitc', 'day', 'sun'], pm: ['wash', 'toner', 'night']},
  {id: 'spots', name: ['has dark spots', 'a des taches'], am: ['wash', 'vitc', 'day', 'sun'], pm: ['wash', 'spot', 'night']},
  {id: 'bumps', name: ['breaks out', 'fait des boutons'], am: ['soap', 'toner', 'vitc', 'sun'], pm: ['soap', 'spot', 'day']},
]
export const FACE = '1527203561188-dae1bc1a417f'
export const SMILE = '1646457417455-77a66a9fcf34'
export const MIRROR = '1570554634503-9d0f79c97dd5'

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 3000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 5000},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
