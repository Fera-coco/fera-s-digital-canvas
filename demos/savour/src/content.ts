import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Option = {name: Two; image: string; price?: number}
export type Kind = 'swallow' | 'rice' | 'more' | 'bowl' | 'chops' | 'drink'
/* ask is the question we put to the customer. image '' means the menu shows words only. */
/* card is the name on the plate, with the swallow in the photo. usual is that swallow, picked first. */
export type Piece = {id: string; name: Two; card?: Two; usual?: number; line: Two; price: number; kind: Kind; ask?: 'swallow' | 'pepper'; heavy?: boolean; options: Option[]}
const one = (image: string): Option[] => [{name: ['', ''], image}]
const sizes = (image: string, two: number, four: number): Option[] => [{name: ['2 litres', '2 litres'], image, price: two}, {name: ['4 litres', '4 litres'], image, price: four}]

export const PIECES: Piece[] = [
  {id: 'egusi', name: ['Egusi and assorted meat', 'Egusi et viandes assorties'], card: ['Egusi and assorted meat with poundo', 'Egusi, viandes assorties et poundo'], line: ['Choose your swallow', 'Choisissez votre pâte'], price: 9500, kind: 'swallow', ask: 'swallow', options: one('poundo')},
  {id: 'amala', name: ['Amala, gbegiri and ewedu', 'Amala, gbegiri et ewedu'], line: ['With assorted meat', 'Avec viandes assorties'], price: 8000, kind: 'swallow', options: one('amala')},
  {id: 'vegetable', name: ['Vegetable soup', 'Soupe de légumes'], card: ['Vegetable soup with semo', 'Soupe de légumes et semo'], usual: 3, line: ['Choose your swallow', 'Choisissez votre pâte'], price: 7000, kind: 'swallow', ask: 'swallow', options: one('semo')},
  {id: 'jollof', name: ['Party jollof and beef', 'Riz jollof et bœuf'], line: ['A full plate', 'Une assiette bien remplie'], price: 8500, kind: 'rice', options: one('jollof')},
  {id: 'ofada', name: ['Ofada rice and ayamase', 'Riz ofada et ayamase'], line: ['With assorted meat and an egg', 'Avec viandes assorties et un œuf'], price: 8500, kind: 'rice', ask: 'pepper', options: one('ofada')},
  {id: 'ricebeans', name: ['Rice and beans, stew and dodo', 'Riz et haricots, sauce et dodo'], line: ['With an egg in the stew', 'Avec un œuf dans la sauce'], price: 7000, kind: 'rice', options: one('riceandbeans')},
  {id: 'friedrice', name: ['Fried rice and grilled chicken', 'Riz frit et poulet grillé'], line: ['With coleslaw and peppered gizzard', 'Avec coleslaw et gésiers pimentés'], price: 8000, kind: 'rice', options: one('friedrice')},
  {id: 'whiterice', name: ['White rice, stew and chicken', 'Riz blanc, sauce et poulet'], line: ['Two pieces of chicken', 'Deux morceaux de poulet'], price: 7500, kind: 'rice', options: one('whiterice')},
  {id: 'peppersoup', name: ['Goat meat pepper soup', 'Pepper soup de chèvre'], line: ['A full bowl', 'Un grand bol'], price: 6500, kind: 'more', ask: 'pepper', options: one('peppersoup')},
  {id: 'beans', name: ['Beans, dodo and ata dindin', 'Haricots, dodo et ata dindin'], line: ['No meat', 'Sans viande'], price: 5000, kind: 'more', options: one('beans')},
  {id: 'yam', name: ['Boiled yam, plantain and chicken', 'Igname, plantain et poulet'], line: ['With pepper sauce', 'Avec sauce piment'], price: 7000, kind: 'more', ask: 'pepper', options: one('yam')},
  {id: 'egusibowl', name: ['Egusi soup bowl', 'Bol de soupe egusi'], line: ['With assorted meat, no swallow', 'Avec viandes assorties, sans pâte'], price: 24000, kind: 'bowl', options: sizes('egusi', 24000, 44000)},
  {id: 'vegetablebowl', name: ['Vegetable soup bowl', 'Bol de soupe de légumes'], line: ['With ponmo and fish, no swallow', 'Avec ponmo et poisson, sans pâte'], price: 20000, kind: 'bowl', options: sizes('vegetable', 20000, 36000)},
  {id: 'ayamasebowl', name: ['Ayamase bowl', 'Bol d’ayamase'], line: ['With assorted meat and eggs', 'Avec viandes assorties et œufs'], price: 26000, kind: 'bowl', options: sizes('ayamase', 26000, 48000)},
  {id: 'peppersoupbowl', name: ['Goat meat pepper soup bowl', 'Bol de pepper soup de chèvre'], line: ['Enough for a small family', 'Pour une petite famille'], price: 26000, kind: 'bowl', options: sizes('peppersoup', 26000, 48000)},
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
export const GROUPS: [Kind, Two][] = [['swallow', ['Swallow', 'Pâtes et soupes']], ['rice', ['Rice', 'Riz']], ['more', ['Pepper soup and more', 'Pepper soup et plus']], ['bowl', ['Soup bowls for the house', 'Bols de soupe pour la maison']], ['chops', ['Small chops', 'Small chops']], ['drink', ['Drinks', 'Boissons']]]

export const SWALLOWS: Two[] = [['poundo', 'poundo'], ['amala', 'amala'], ['eba', 'eba'], ['semo', 'semo'], ['fufu', 'fufu']]
/* Extra meat, offered with every meal that comes with swallow or rice. */
export const EXTRAS: {id: string; name: Two; price: number}[] = [
  {id: 'goat', name: ['Goat meat', 'Chèvre'], price: 3500},
  {id: 'turkey', name: ['Turkey', 'Dinde'], price: 4000},
  {id: 'fish', name: ['Fried fish', 'Poisson frit'], price: 3500},
  {id: 'ponmo', name: ['Ponmo', 'Ponmo'], price: 1500},
]
export const DRINKS = ['zobo', 'chapman', 'malt', 'water']
export const PEPPERS: Two[] = [['a little pepper', 'peu de piment'], ['normal pepper', 'piment normal'], ['plenty pepper', 'beaucoup de piment']]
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
