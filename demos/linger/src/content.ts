import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. */
export const photo = (id: string, w: number, h: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}${crop}`

export type Smell = 'fresh' | 'wood' | 'sweet' | 'spice'
export const SMELLS: [Smell, Two][] = [['fresh', ['Fresh and clean', 'Frais et propre']], ['wood', ['Wood and earth', 'Bois et terre']], ['sweet', ['Warm and sweet', 'Chaud et sucré']], ['spice', ['Spice and smoke', 'Épices et fumée']]]

export type Option = {name: Two; image: string; price?: number}
export type Piece = {id: string; name: Two; notes: Two; when: Two; price: number; smell?: Smell; body?: boolean; heavy?: boolean; options: Option[]}

export const ROLL = 9500
const sizes = (image: string): Option[] => [
  {name: ['10ml roll-on', 'Roll-on 10 ml'], image, price: ROLL},
  {name: ['30ml oil', 'Huile 30 ml'], image, price: 22000},
  {name: ['50ml spray', 'Spray 50 ml'], image, price: 38000},
]
export const PIECES: Piece[] = [
  {id: 'dry', name: ['Dry Season', 'Saison sèche'], notes: ['Sandalwood, warm sand, a little pepper', 'Santal, sable chaud, une touche de poivre'], when: ['For evenings and weddings', 'Pour les soirées et les mariages'], price: ROLL, smell: 'wood', options: sizes('1705899844877-81bb0a0665c1')},
  {id: 'rain', name: ['First Rain', 'Première pluie'], notes: ['Wet earth, vetiver, lime', 'Terre mouillée, vétiver, citron vert'], when: ['For every day', 'Pour tous les jours'], price: ROLL, smell: 'wood', options: sizes('1720423514789-15a33e59fc81')},
  {id: 'office', name: ['Monday Morning', 'Lundi matin'], notes: ['Bergamot, white tea, cedar', 'Bergamote, thé blanc, cèdre'], when: ['Light enough for the office', 'Léger, parfait au bureau'], price: ROLL, smell: 'fresh', options: sizes('1594125311687-3b1b3eafa9f4')},
  {id: 'white', name: ['Sunday White', 'Dimanche blanc'], notes: ['Clean cotton, jasmine, soft musk', 'Coton propre, jasmin, musc doux'], when: ['For church and family lunch', 'Pour l’église et le repas en famille'], price: ROLL, smell: 'fresh', options: sizes('1571206508927-2ef3026ada5d')},
  {id: 'amber', name: ['Amber Road', 'Route d’ambre'], notes: ['Amber, vanilla, oud', 'Ambre, vanille, oud'], when: ['For dinner and parties', 'Pour les dîners et les fêtes'], price: ROLL, smell: 'sweet', options: sizes('1638295916768-459f6cf440bc')},
  {id: 'honey', name: ['Honey Skin', 'Peau de miel'], notes: ['Honey, coconut, tonka bean', 'Miel, coco, fève tonka'], when: ['Stays close to the skin', 'Reste près de la peau'], price: ROLL, smell: 'sweet', options: sizes('1707539159818-191549055b46')},
  {id: 'grove', name: ['Orange Seller', 'Marchand d’oranges'], notes: ['Orange peel, ginger, neroli', 'Écorce d’orange, gingembre, néroli'], when: ['For hot afternoons', 'Pour les après-midis chauds'], price: ROLL, smell: 'fresh', options: sizes('1612798187806-a3f89fb22988')},
  {id: 'night', name: ['Night Market', 'Marché de nuit'], notes: ['Black pepper, leather, wood smoke', 'Poivre noir, cuir, fumée de bois'], when: ['The strongest one we make', 'Le plus fort de tous'], price: ROLL, smell: 'spice', options: sizes('1733660227168-444e3c751a1e')},
  {id: 'clove', name: ['Clove Hour', 'Heure de girofle'], notes: ['Clove, cardamom, dark woods', 'Girofle, cardamome, bois sombres'], when: ['For cool evenings', 'Pour les soirées fraîches'], price: ROLL, smell: 'spice', options: sizes('1709662217788-6a8a1b31562a')},
  {id: 'shea', name: ['Shea and sandalwood', 'Karité et santal'], notes: ['For dry skin, knees and elbows', 'Pour la peau sèche, genoux et coudes'], when: ['100ml', '100 ml'], price: 14000, body: true, options: [{name: ['100ml', '100 ml'], image: '1608571702600-5a5419d31475'}]},
  {id: 'coco', name: ['Coconut and lime', 'Coco et citron vert'], notes: ['Light, sinks in fast after a bath', 'Légère, pénètre vite après la douche'], when: ['100ml', '100 ml'], price: 12000, body: true, options: [{name: ['100ml', '100 ml'], image: '1608571424634-58ae03e6edcf'}]},
  {id: 'neroli', name: ['Neroli and honey', 'Néroli et miel'], notes: ['Leaves a soft glow on the skin', 'Laisse un éclat doux sur la peau'], when: ['100ml', '100 ml'], price: 15000, body: true, options: [{name: ['100ml', '100 ml'], image: '1793100123538-396050d9f5c1'}]},
  {id: 'box', name: ['Box of three roll-ons', 'Coffret de trois roll-ons'], notes: ['', ''], when: ['', ''], price: 25000, options: [{name: ['', ''], image: '1718466044521-d38654f3ba0a'}]},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!
export const MAN = '1612214070442-3c806a722f0b'
export const COUPLE = '1769566025603-2e694fb2ff68'

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 3000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 5000},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
