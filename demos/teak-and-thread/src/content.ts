import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Fabric = {id: string; name: Two; swatch: string; about?: Two}
export const FABRICS: Fabric[] = [
  {id: 'aso', name: ['Wine aso oke', 'Aso oke bordeaux'], swatch: 'fabric-aso', about: ['Aso oke is woven by hand in long strips, then the strips are sewn together.', "L'aso oke est tissé à la main en longues bandes, puis les bandes sont cousues ensemble."]},
  {id: 'asog', name: ['Green aso oke', 'Aso oke vert'], swatch: 'fabric-asog', about: ['Aso oke is woven by hand in long strips, then the strips are sewn together.', "L'aso oke est tissé à la main en longues bandes, puis les bandes sont cousues ensemble."]},
  {id: 'adire', name: ['Blue adire', 'Adire bleu'], swatch: 'fabric-adire', about: ['Adire is cotton dyed with indigo. The patterns are the parts the dye did not touch.', "L'adire est un coton teint à l'indigo. Les motifs sont les parties que la teinture n'a pas touchées."]},
  {id: 'ankara', name: ['Yellow ankara', 'Wax jaune'], swatch: 'fabric-ankara', about: ['Ankara is printed cotton. It is bright, so it is good for a room that needs colour.', 'Le wax est un coton imprimé. Il est vif, parfait pour une pièce qui manque de couleur.']},
  {id: 'plain', name: ['Red velvet', 'Velours rouge'], swatch: 'fabric-plain', about: ['Velvet is plain and soft. It goes with any cushion or curtain.', 'Le velours est uni et doux. Il va avec tous les coussins et rideaux.']},
]
const F = Object.fromEntries(FABRICS.map((f) => [f.id, f]))

export type Option = {name: Two; image: string; swatch: string}
export type Kind = 'seats' | 'tables' | 'soft'
export type Piece = {id: string; name: Two; size: string; price: number; kind: Kind; big?: boolean; made?: boolean; options: Option[]}
const fabrics = (list: Fabric[], prefix: string): Option[] => list.map((f) => ({name: f.name, swatch: f.swatch, image: prefix + f.id}))

export const PIECES: Piece[] = [
  {id: 'sofa', name: ['L shape sofa', "Canapé d'angle"], size: '330 × 180 cm', price: 1650000, kind: 'seats', big: true, made: true, options: [
    {name: ['Wine', 'Bordeaux'], swatch: '#8c1539', image: 'sofa-wine'},
    {name: ['Grey', 'Gris'], swatch: '#c9ccd6', image: 'sofa-grey'},
    {name: ['Green', 'Vert'], swatch: '#0f5a46', image: 'sofa-green'},
  ]},
  {id: 'chair', name: ['Teak armchair', 'Fauteuil en teck'], size: '82 × 85 cm', price: 285000, kind: 'seats', big: true, made: true, options: fabrics(FABRICS, 'chair-')},
  {id: 'console', name: ['TV console', 'Meuble TV'], size: '220 × 45 cm', price: 420000, kind: 'tables', big: true, made: true, options: [{name: ['Teak', 'Teck'], swatch: '#7a3b1a', image: 'console'}]},
  {id: 'table', name: ['Marble centre table', 'Table basse en marbre'], size: '115 cm', price: 310000, kind: 'tables', big: true, options: [{name: ['White and gold', 'Blanc et or'], swatch: '#f7f7f8', image: 'table'}]},
  {id: 'pouf', name: ['Footstool', 'Repose-pieds'], size: '62 × 62 cm', price: 95000, kind: 'seats', made: true, options: fabrics([F.ankara, F.aso, F.asog, F.adire], 'pouf-')},
  {id: 'side', name: ['Side stool', "Table d'appoint"], size: '60 cm', price: 125000, kind: 'tables', options: [{name: ['White and gold', 'Blanc et or'], swatch: '#f7f7f8', image: 'side'}]},
  {id: 'cushions', name: ['Two cushions', 'Deux coussins'], size: '50 × 50 cm', price: 36000, kind: 'soft', options: fabrics([F.adire, F.ankara, F.aso, F.asog], 'cush-')},
  {id: 'rug', name: ['Round rug', 'Tapis rond'], size: '200 cm', price: 180000, kind: 'soft', big: true, options: fabrics([F.asog, F.aso], 'rug-')},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

/* The full parlour: sofa, two armchairs, TV console and centre table, for less than buying them one by one. */
export const SET_PRICE = 2700000
export const SET_FULL = piece('sofa').price + piece('chair').price * 2 + piece('console').price + piece('table').price

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; small?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], small: 6000, big: 35000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria']},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
/* Share paid to start a piece that is made to order. */
export const DEPOSIT = 0.7

/* Free Unsplash photo of a family at home. */
export const FAMILY = 'https://images.unsplash.com/photo-1745335126374-0daeefe4428f?auto=format&fit=max&q=75&w='
