import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Option = {name: Two; image: string; price?: number}
export type Kind = 'swallow' | 'rice' | 'more' | 'chops' | 'drink'
/* ask is the question we put to the customer. image '' means the menu shows words only. */
export type Piece = {id: string; name: Two; line: Two; price: number; kind: Kind; ask?: 'swallow' | 'pepper'; heavy?: boolean; options: Option[]}
const one = (image: string): Option[] => [{name: ['', ''], image}]

export const PIECES: Piece[] = [
  {id: 'egusi', name: ['Egusi and assorted meat', 'Egusi et viandes assorties'], line: ['With the swallow you like', 'Avec la pâte de votre choix'], price: 9500, kind: 'swallow', ask: 'swallow', options: one('poundo')},
  {id: 'amala', name: ['Amala, ewedu and goat meat', 'Amala, ewedu et chèvre'], line: ['Gbegiri on request', 'Gbegiri sur demande'], price: 8000, kind: 'swallow', options: one('amala')},
  {id: 'vegetable', name: ['Vegetable soup', 'Soupe de légumes'], line: ['With the swallow you like', 'Avec la pâte de votre choix'], price: 7000, kind: 'swallow', ask: 'swallow', options: one('semo')},
  {id: 'jollof', name: ['Party jollof, dodo and chicken', 'Riz jollof, dodo et poulet'], line: ['With coleslaw', 'Avec salade coleslaw'], price: 8500, kind: 'rice', options: one('jollof')},
  {id: 'ofada', name: ['Ofada rice and ayamase', 'Riz ofada et ayamase'], line: ['With assorted meat and an egg', 'Avec viandes assorties et un œuf'], price: 8500, kind: 'rice', ask: 'pepper', options: one('ofada')},
  {id: 'ricebeans', name: ['Rice and beans, stew and dodo', 'Riz et haricots, sauce et dodo'], line: ['With one piece of chicken', 'Avec un morceau de poulet'], price: 7000, kind: 'rice', options: one('riceandbeans')},
  {id: 'friedrice', name: ['Fried rice and grilled chicken', 'Riz frit et poulet grillé'], line: ['One big chicken leg', 'Une grosse cuisse de poulet'], price: 8000, kind: 'rice', options: one('friedrice')},
  {id: 'whiterice', name: ['White rice, stew and chicken', 'Riz blanc, sauce et poulet'], line: ['Two pieces of chicken', 'Deux morceaux de poulet'], price: 7500, kind: 'rice', options: one('whiterice')},
  {id: 'peppersoup', name: ['Goat meat pepper soup', 'Pepper soup de chèvre'], line: ['A full bowl', 'Un grand bol'], price: 6500, kind: 'more', ask: 'pepper', options: one('peppersoup')},
  {id: 'beans', name: ['Beans, dodo and ata dindin', 'Haricots, dodo et ata dindin'], line: ['No meat', 'Sans viande'], price: 5000, kind: 'more', options: one('beans')},
  {id: 'yam', name: ['Boiled yam, plantain and chicken', 'Igname, plantain et poulet'], line: ['With pepper sauce', 'Avec sauce piment'], price: 7000, kind: 'more', ask: 'pepper', options: one('yam')},
  {id: 'puffpuff', name: ['Puff puff', 'Puff puff'], line: ['Ten pieces', 'Dix pièces'], price: 2000, kind: 'chops', options: one('puffpuff')},
  {id: 'samosa', name: ['Samosa', 'Samoussas'], line: ['Six pieces', 'Six pièces'], price: 3000, kind: 'chops', options: one('samosa')},
  {id: 'rolls', name: ['Spring rolls', 'Nems'], line: ['Six pieces', 'Six pièces'], price: 3000, kind: 'chops', options: one('rolls')},
  {id: 'pepperchicken', name: ['Peppered chicken', 'Poulet pimenté'], line: ['Six pieces', 'Six pièces'], price: 6000, kind: 'chops', options: one('pepperchicken')},
  {id: 'chopstray', name: ['Small chops tray', 'Plateau de small chops'], line: ['60 pieces, feeds fifteen people', '60 pièces, pour quinze personnes'], price: 38000, kind: 'chops', options: one('chops')},
  {id: 'zobo', name: ['Zobo', 'Zobo (bissap)'], line: ['', ''], price: 1500, kind: 'drink', options: one('')},
  {id: 'chapman', name: ['Chapman', 'Chapman'], line: ['', ''], price: 3500, kind: 'drink', options: one('')},
  {id: 'palmwine', name: ['Palm wine', 'Vin de palme'], line: ['', ''], price: 3000, kind: 'drink', options: one('')},
  {id: 'malt', name: ['Malt', 'Malt'], line: ['', ''], price: 1200, kind: 'drink', options: one('')},
  {id: 'water', name: ['Water', 'Eau'], line: ['', ''], price: 500, kind: 'drink', options: one('')},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!
export const HOME = ['egusi', 'jollof', 'amala', 'ofada', 'vegetable', 'ricebeans', 'peppersoup', 'beans']
export const GROUPS: [Kind, Two][] = [['swallow', ['Swallow', 'Pâtes et soupes']], ['rice', ['Rice', 'Riz']], ['more', ['Pepper soup and more', 'Pepper soup et plus']], ['chops', ['Small chops', 'Small chops']], ['drink', ['Drinks', 'Boissons']]]

export const SWALLOWS: Two[] = [['pounded yam', 'igname pilée'], ['amala', 'amala'], ['eba', 'eba'], ['semo', 'semo'], ['fufu', 'fufu']]
export const PEPPERS: Two[] = [['a little pepper', 'peu de piment'], ['normal pepper', 'piment normal'], ['plenty pepper', 'beaucoup de piment']]
/* The soups in the soup and swallow picker. */
export const SOUPS: {id: string; name: Two; image: string}[] = [
  {id: 'egusi', name: ['Egusi', 'Egusi'], image: 'egusi'},
  {id: 'vegetable', name: ['Vegetable', 'Légumes'], image: 'vegetable'},
  {id: 'peppersoup', name: ['Pepper soup', 'Pepper soup'], image: 'peppersoup'},
]

/* Party trays. Each one feeds ten people. */
export const TRAYS: {id: string; name: Two; price: number}[] = [
  {id: 'jollof', name: ['Jollof rice', 'Riz jollof'], price: 45000},
  {id: 'prawns', name: ['Fried rice and prawns', 'Riz frit et crevettes'], price: 60000},
  {id: 'snails', name: ['Vegetable soup and snails', 'Soupe de légumes et escargots'], price: 70000},
  {id: 'spaghetti', name: ['Spaghetti, turkey and eggs', 'Spaghettis, dinde et œufs'], price: 55000},
  {id: 'asun', name: ['Asun', 'Asun (chèvre pimentée)'], price: 80000},
]
/* Tables in the restaurant. Each one has its own QR code in public/qr. */
export const TABLES = 20
export const TIMES = ['12:00', '14:00', '16:00', '18:00', '19:30', '21:00']

export type AreaId = 'lekki' | 'vi' | 'main' | 'pickup'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lekki', name: ['Lekki and Ajah', 'Lekki et Ajah'], fee: 2500},
  {id: 'vi', name: ['Victoria Island and Ikoyi', 'Victoria Island et Ikoyi'], fee: 3500},
  {id: 'main', name: ['Lagos mainland', 'Lagos Mainland'], fee: 5500},
  {id: 'pickup', name: ["I'll pick it up in Lekki", 'Je passe la prendre à Lekki'], fee: 0},
]
