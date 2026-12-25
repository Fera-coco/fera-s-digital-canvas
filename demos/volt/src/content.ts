import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Option = {name: Two; image: string; price?: number}
export type Kind = 'phone' | 'laptop' | 'sound' | 'watch' | 'game' | 'camera'
/* was is the old price, shown crossed out. facts are the lines on the product page. */
export type Piece = {id: string; name: Two; line: Two; price: number; was?: number; kind: Kind; heavy?: boolean; what?: Two; options: Option[]; facts: Two[]}
const one = (image: string): Option[] => [{name: ['', ''], image}]

/* image is a file in public/img, a real product photo with the background cut out. */
export const PIECES: Piece[] = [
  {id: 'buds', name: ['AirPods Pro', 'AirPods Pro'], line: ['Noise cancelling earbuds', 'Écouteurs à réduction de bruit'], price: 310000, was: 345000, kind: 'sound', options: one('buds'), facts: [['Up to 6 hours, 30 with the case', "Jusqu'à 6 heures, 30 avec le boîtier"], ['Works with iPhone and Android', 'Compatible iPhone et Android'], ['Three ear tip sizes in the box', 'Trois tailles d’embouts dans la boîte']]},
  {id: 'pad', name: ['Xbox controller', 'Manette Xbox'], line: ['Wireless, for Xbox and PC', 'Sans fil, pour Xbox et PC'], price: 78000, kind: 'game', options: one('pad'), facts: [['Works with Xbox, PC and phones', 'Compatible Xbox, PC et téléphones'], ['Two AA batteries in the box', 'Deux piles AA dans la boîte'], ['Up to 40 hours of play', "Jusqu'à 40 heures de jeu"]]},
  {id: 'speaker', name: ['Marble Bluetooth speaker', 'Enceinte Bluetooth marbrée'], line: ['No two look the same', 'Chaque pièce est unique'], price: 42000, kind: 'sound', options: one('speaker'), facts: [['10 hours on one charge', '10 heures par charge'], ['Made from recycled plastic', 'En plastique recyclé'], ['USB-C cable in the box', 'Câble USB-C dans la boîte']]},
  {id: 'macbook', name: ['MacBook Air 13 inch', 'MacBook Air 13 pouces'], line: ['Light, quiet, all day battery', 'Léger, silencieux, autonomie d’une journée'], price: 890000, kind: 'laptop', heavy: true, what: ['Storage', 'Stockage'], options: [{name: ['256GB', '256 Go'], image: 'macbook'}, {name: ['512GB', '512 Go'], image: 'macbook', price: 1050000}], facts: [['8GB memory', '8 Go de mémoire'], ['Charger in the box', 'Chargeur dans la boîte'], ['We set it up with you for free', 'Nous l’installons avec vous, gratuitement']]},
  {id: 'max', name: ['AirPods Max', 'AirPods Max'], line: ['Silver over-ear headphones', 'Casque argent'], price: 850000, was: 920000, kind: 'sound', options: one('max'), facts: [['20 hours of music on one charge', '20 heures de musique par charge'], ['Noise cancelling', 'Réduction de bruit'], ['Case and cable in the box', 'Étui et câble dans la boîte']]},
  {id: 'iphone', name: ['iPhone 15 Pro Max', 'iPhone 15 Pro Max'], line: ['New, sealed in the box', 'Neuf, boîte scellée'], price: 1650000, kind: 'phone', what: ['Storage', 'Stockage'], options: [{name: ['256GB', '256 Go'], image: 'iphone'}, {name: ['512GB', '512 Go'], image: 'iphone', price: 1890000}], facts: [['Takes any Nigerian SIM', 'Accepte toutes les cartes SIM'], ['USB-C cable in the box', 'Câble USB-C dans la boîte'], ['We move your photos and chats for free', 'Transfert gratuit de vos photos et messages']]},
  {id: 'watch', name: ['Apple Watch', 'Apple Watch'], line: ['Black case, grey loop strap', 'Boîtier noir, bracelet gris'], price: 420000, kind: 'watch', what: ['Size', 'Taille'], options: [{name: ['41mm', '41 mm'], image: 'watch'}, {name: ['45mm', '45 mm'], image: 'watch', price: 465000}], facts: [['Needs an iPhone', 'Nécessite un iPhone'], ['18 hours on one charge', '18 heures par charge'], ['Safe in the pool', 'Résiste à la piscine']]},
  {id: 'fold', name: ['Galaxy Z Fold', 'Galaxy Z Fold'], line: ['A phone that opens into a tablet', 'Un téléphone qui s’ouvre en tablette'], price: 1450000, kind: 'phone', what: ['Storage', 'Stockage'], options: [{name: ['256GB', '256 Go'], image: 'fold'}, {name: ['512GB', '512 Go'], image: 'fold', price: 1620000}], facts: [['Takes two SIM cards', 'Double SIM'], ['Screen protector already on', 'Protection d’écran déjà posée'], ['We move your photos and chats for free', 'Transfert gratuit de vos photos et messages']]},
  {id: 'polaroid', name: ['Polaroid camera', 'Appareil photo Polaroid'], line: ['Classic, cleaned and tested', 'Classique, nettoyé et testé'], price: 160000, kind: 'camera', options: one('polaroid'), facts: [['Prints each photo straight away', 'Imprime chaque photo aussitôt'], ['One pack of film in the box', 'Un paquet de film dans la boîte'], ['Neck strap in the box', 'Sangle dans la boîte']]},
  {id: 'drone', name: ['Mavic Pro drone', 'Drone Mavic Pro'], line: ['4K camera, folds small', 'Caméra 4K, pliable'], price: 980000, kind: 'camera', heavy: true, options: one('drone'), facts: [['27 minutes in the air', '27 minutes de vol'], ['Two batteries in the box', 'Deux batteries dans la boîte'], ['We tell you what permit you need', 'Nous vous indiquons le permis nécessaire']]},
  {id: 'purple', name: ['Purple earbuds', 'Écouteurs violets'], line: ['Bright sound, small case', 'Son clair, petit boîtier'], price: 48000, kind: 'sound', options: one('purple'), facts: [['24 hours with the case', '24 heures avec le boîtier'], ['Works with iPhone and Android', 'Compatible iPhone et Android'], ['USB-C cable in the box', 'Câble USB-C dans la boîte']]},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

export const KINDS: {id: Kind; name: Two; image: string}[] = [
  {id: 'phone', name: ['Phones', 'Téléphones'], image: 'iphone'},
  {id: 'laptop', name: ['Laptops', 'Ordinateurs'], image: 'macbook'},
  {id: 'sound', name: ['Sound', 'Son'], image: 'max'},
  {id: 'watch', name: ['Watches', 'Montres'], image: 'watch'},
  {id: 'game', name: ['Gaming', 'Jeux'], image: 'pad'},
  {id: 'camera', name: ['Cameras', 'Caméras'], image: 'polaroid'},
]

/* Video calls: times we call, Lagos time. */
export const TIMES = ['10:00', '12:00', '14:00', '16:00', '18:00']

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 3500, big: 6000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 6000, big: 10000},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
