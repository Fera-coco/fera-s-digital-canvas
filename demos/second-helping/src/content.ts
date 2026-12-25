import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. */
export const photo = (id: string, w: number, h: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=78&w=${w}&h=${h}${crop}`

export type Option = {name: Two; image: string; price?: number}
export type Kind = 'rice' | 'soup' | 'grill' | 'side'
/* ask is the question we put to the customer: which swallow with the soup, or how much pepper. */
export type Piece = {id: string; name: Two; line: Two; price: number; kind: Kind; ask?: 'swallow' | 'pepper'; heavy?: boolean; options: Option[]}

const one = (image: string): Option[] => [{name: ['', ''], image}]
export const EGUSI = '1763048443535-1243379234e2'
export const PIECES: Piece[] = [
  {id: 'jollof', name: ['Jollof rice and roast chicken', 'Riz jollof et poulet rôti'], line: ['Two pieces of chicken', 'Deux morceaux de poulet'], price: 7500, kind: 'rice', options: one('1603496987674-79600a000f55')},
  {id: 'skewer', name: ['Jollof rice and chicken skewers', 'Riz jollof et brochettes de poulet'], line: ['Three skewers with peppers', 'Trois brochettes aux poivrons'], price: 9000, kind: 'rice', options: one('1664992960082-0ea299a9c53e')},
  {id: 'fried', name: ['Fried rice and grilled chicken', 'Riz frit et poulet grillé'], line: ['One big chicken leg', 'Une grosse cuisse de poulet'], price: 8000, kind: 'rice', options: one('1772693471187-6e7d364f99ee')},
  {id: 'fillet', name: ['Jollof rice and fish fillet', 'Riz jollof et filet de poisson'], line: ['Grilled croaker, onion salad', 'Poisson grillé, salade d’oignons'], price: 11000, kind: 'rice', options: one('1664993101841-036f189719b6')},
  {id: 'egusi', name: ['Egusi with assorted meat', 'Egusi aux viandes assorties'], line: ['Choose your swallow', 'Choisissez votre pâte'], price: 9500, kind: 'soup', ask: 'swallow', options: one(EGUSI)},
  {id: 'efo', name: ['Vegetable soup', 'Soupe de légumes'], line: ['Choose your swallow', 'Choisissez votre pâte'], price: 7000, kind: 'soup', ask: 'swallow', options: one('1604329760661-e71dc83f8f26')},
  {id: 'pepper', name: ['Goat meat pepper soup', 'Pepper soup de chèvre'], line: ['A full bowl', 'Un grand bol'], price: 6500, kind: 'soup', ask: 'pepper', options: one('1708782340377-882559d544fb')},
  {id: 'fish', name: ['Whole grilled tilapia', 'Tilapia entier grillé'], line: ['Feeds two', 'Pour deux personnes'], price: 15000, kind: 'grill', ask: 'pepper', options: one('1666437469803-c6d5ba853a50')},
  {id: 'asun', name: ['Asun', 'Asun'], line: ['Peppered goat meat with onions', 'Chèvre pimentée aux oignons'], price: 8500, kind: 'grill', ask: 'pepper', options: one('1628294895950-9805252327bc')},
  {id: 'platter', name: ['Grilled chicken platter', 'Plateau de poulet grillé'], line: ['Feeds three or four', 'Pour trois ou quatre'], price: 21000, kind: 'grill', ask: 'pepper', options: one('1793881012840-e85d16d03f64')},
  {id: 'plantain', name: ['Fried plantain', 'Banane plantain frite'], line: ['One bowl', 'Un bol'], price: 2500, kind: 'side', options: one('1683531731340-ff35378582a4')},
  {id: 'puff', name: ['Puff puff', 'Puff puff'], line: ['Ten pieces', 'Dix pièces'], price: 2000, kind: 'side', options: one('1664993085274-80c6ba725ccc')},
  {id: 'chapman', name: ['Chapman', 'Chapman'], line: ['Large glass, very cold', 'Grand verre bien frais'], price: 3500, kind: 'side', options: one('1557935260-03ada3026d41')},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

export const ASK: Record<'swallow' | 'pepper', {label: Two; choices: Two[]}> = {
  swallow: {label: ['Swallow', 'Pâte'], choices: [['pounded yam', 'igname pilée'], ['eba', 'eba'], ['semo', 'semo']]},
  pepper: {label: ['Pepper', 'Piment'], choices: [['a little pepper', 'peu de piment'], ['normal pepper', 'piment normal'], ['plenty pepper', 'beaucoup de piment']]},
}

/* Party trays. Each one feeds ten people. */
export const TRAYS: {id: string; name: Two; price: number; image: string}[] = [
  {id: 'jollof', name: ['Jollof rice', 'Riz jollof'], price: 45000, image: '1666190092689-e3968aa0c32c'},
  {id: 'chicken', name: ['Grilled chicken', 'Poulet grillé'], price: 65000, image: '1790959589540-e9d778d11f67'},
  {id: 'puff', name: ['Puff puff', 'Puff puff'], price: 18000, image: '1664993090321-b2caff794431'},
]
export const COUPLE = '1742134517713-63b4455d5f7b'

export type AreaId = 'lekki' | 'vi' | 'main' | 'pickup'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lekki', name: ['Lekki and Ajah', 'Lekki et Ajah'], fee: 2500},
  {id: 'vi', name: ['Victoria Island and Ikoyi', 'Victoria Island et Ikoyi'], fee: 3500},
  {id: 'main', name: ['Lagos mainland', 'Lagos Mainland'], fee: 5500},
  {id: 'pickup', name: ["I'll pick it up in Lekki", 'Je passe la prendre à Lekki'], fee: 0},
]
