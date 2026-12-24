import type {Two} from './i18n'

/* Everything a photographer would change lives here: photos, shoots, prices, hours. */

/* Naira to CFA: 400 CFA per ₦1,000, same as the 99J demo. */
export const CFA_PER_NAIRA = 0.4

export type Cat = 'portrait' | 'birthday' | 'wedding' | 'family'
export type Photo = {id: string; src: string; title: Two; cat: Cat; pos?: string; ratio?: number}

/* Free Unsplash photos. Swap src for the photographer's own files. */
export const PHOTOS: Photo[] = [
  {id: 'blue', src: '1571990455570-31e908d689c4', title: ['Gold Lips, editorial', 'Lèvres dorées, éditorial'], cat: 'portrait', pos: '50% 40%', ratio: 0.73},
  {id: 'coral', src: '1618999114008-fbf937170cdb', title: ['Osas and Kelvin, traditional', 'Osas et Kelvin, mariage traditionnel'], cat: 'wedding', pos: '0% 25%', ratio: 0.83},
  {id: 'mum', src: '1621052908141-bc5e4ddc54f4', title: ['Rita and her girls', 'Rita et ses filles'], cat: 'family', pos: '50% 40%', ratio: 0.9},
  {id: 'cake', src: '1789972517813-54d75f36c803', title: ['The cake shoot, family', 'La séance gâteau, famille'], cat: 'family', pos: '50% 25%', ratio: 0.9},
  {id: 'garden', src: '1695281535578-ce371088bb3e', title: ['Mary and David, garden wedding', 'Mary et David, mariage au jardin'], cat: 'wedding', pos: '60% 40%', ratio: 0.7},
  {id: 'print', src: '1666974931330-9b5bcc541347', title: ['Zainab, portrait', 'Zainab, portrait'], cat: 'portrait', pos: '50% 10%', ratio: 0.8},
  {id: 'one', src: '1657696155540-139ab18b2ee5', title: ['Junior turns one', 'Junior a un an'], cat: 'birthday', pos: '60% 60%', ratio: 0.8},
  {id: 'magenta', src: '1589199051916-92cd36b97ffa', title: ['Tolu and Kunle, engagement', 'Tolu et Kunle, fiançailles'], cat: 'wedding', pos: '50% 48%', ratio: 0.8},
  {id: 'suit', src: '1763757321139-e7e4de128cd9', title: ['Bola, birthday shoot', 'Bola, séance anniversaire'], cat: 'birthday', pos: '60% 30%', ratio: 0.74},
  {id: 'braid', src: '1643785767287-cc8ae6371353', title: ['Blessing at 25', 'Blessing, 25 ans'], cat: 'birthday', pos: '50% 45%', ratio: 0.8},
  {id: 'jacket', src: '1614594955631-e977926ea681', title: ['Samuel, headshots', 'Samuel, portraits pro'], cat: 'portrait', ratio: 0.82},
  {id: 'gele', src: '1783038312854-f84ae9a0cc2f', title: ['Gele season, editorial', 'La saison du gele, éditorial'], cat: 'portrait', ratio: 0.72},
  {id: 'kiss', src: '1695281536457-01f9a07c575b', title: ['Mary and David, first kiss', 'Mary et David, premier baiser'], cat: 'wedding', pos: '50% 65%', ratio: 0.8},
  {id: 'yellow', src: '1794663809390-e5bbe01bc4af', title: ['Efe, portrait', 'Efe, portrait'], cat: 'portrait', pos: '40% 30%', ratio: 0.8},
  {id: 'stool', src: '1733679597725-2efed0f04657', title: ['Amara, birthday shoot', 'Amara, séance anniversaire'], cat: 'birthday', pos: '55% 45%', ratio: 0.8},
  {id: 'black', src: '1790563378465-572d52edf0b1', title: ['Sarah and Michael, pre-wedding', 'Sarah et Michael, avant le mariage'], cat: 'wedding', pos: '45% 50%', ratio: 0.72},
  {id: 'picnic', src: '1628517290972-74a92219db50', title: ['Sunday picnic, family', 'Pique-nique du dimanche, famille'], cat: 'family', ratio: 1.3},
  {id: 'teal', src: '1771358342198-3c36bfeb41db', title: ['Colour story, editorial', 'Histoire de couleurs, éditorial'], cat: 'portrait', pos: '50% 25%', ratio: 0.72},
  {id: 'dad', src: '1643818649658-112db8a3d1c7', title: ['Daddy and Ife', 'Papa et Ife'], cat: 'family', ratio: 0.8},
  {id: 'pink', src: '1648389824823-483ec5ca228a', title: ['Tobi, portrait', 'Tobi, portrait'], cat: 'portrait', pos: '50% 20%', ratio: 0.8},
]
export const photo = (id: string) => PHOTOS.find((p) => p.id === id)!

/* The curved strip under the hero. */
export const STRIP = ['gele', 'suit', 'black', 'teal', 'kiss', 'braid', 'pink', 'magenta', 'yellow', 'cake', 'print', 'garden']

export const HERO_SMALL = ['1614709444769-e9443393fca6', '1794663809390-e5bbe01bc4af']
export const WIDE = '1569098446737-c22abf95abf7'

export type Shoot = {id: string; name: Two; price: number; from?: boolean; note: Two; fullDay?: boolean}
export const SHOOTS: Shoot[] = [
  {id: 'studio', name: ['Studio portrait', 'Portrait studio'], price: 80000, note: ['1 outfit, 45 minutes in the studio and 4 edited photos. Good for headshots, or for no reason at all.', '1 tenue, 45 minutes en studio et 4 photos retouchées. Pour un portrait pro, ou juste pour le plaisir.']},
  {id: 'birthday', name: ['Birthday shoot', 'Séance anniversaire'], price: 150000, note: ['2 outfits, 90 minutes in the studio and 8 edited photos. Bring your cake, and your friends for the last 15 minutes.', '2 tenues, 90 minutes en studio et 8 photos retouchées. Venez avec le gâteau, et vos amis pour les 15 dernières minutes.']},
  {id: 'family', name: ['Family shoot', 'Séance famille'], price: 180000, note: ['Up to 5 people, 1 hour in the studio and 10 edited photos. We go at the children’s speed.', 'Jusqu’à 5 personnes, 1 heure en studio et 10 photos retouchées. On va au rythme des enfants.']},
  {id: 'outdoor', name: ['Outdoor shoot', 'Séance en extérieur'], price: 200000, note: ['2 outfits, 2 hours anywhere in Lagos and 10 edited photos. Transport within Lagos is included.', '2 tenues, 2 heures où vous voulez à Lagos et 10 photos retouchées. Transport dans Lagos inclus.']},
  {id: 'wedding', name: ['Wedding day', 'Jour de mariage'], price: 650000, from: true, fullDay: true, note: ['One full day, two photographers, 200 edited photos and a 20-page album. Traditional and white wedding on two days? I’ll send you one price for both.', 'Une journée entière, deux photographes, 200 photos retouchées et un album de 20 pages. Traditionnel et mariage blanc sur deux jours ? Je vous envoie un seul prix.']},
]

export const EXTRAS: {id: string; name: Two; price: number}[] = [
  {id: 'makeup', name: ['Makeup artist', 'Maquilleuse'], price: 35000},
  {id: 'outfit', name: ['One more outfit', 'Une tenue en plus'], price: 20000},
  {id: 'frame', name: ['Framed print', 'Photo encadrée'], price: 30000},
]

/* Open Tuesday to Saturday. 0 is Sunday. */
export const CLOSED = [0, 1]
export const SLOTS = [10, 12, 14, 16]
