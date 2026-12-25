import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. */
export const photo = (id: string, w: number, h: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}${crop}`

/* mins is how long one face takes. */
export const LOOKS: {id: string; name: Two; what: Two; price: number; mins: number; image: string}[] = [
  {id: 'white', name: ['White wedding', 'Mariage blanc'], what: ['With a touch up before the reception', 'Avec retouche avant la réception'], price: 180000, mins: 120, image: '1501175635532-bdd01562edb2'},
  {id: 'trad', name: ['Traditional wedding', 'Mariage traditionnel'], what: ['Bold eyes, with gele or beads set in place', 'Regard intense, gele ou perles posés'], price: 200000, mins: 150, image: '1618998584360-10a0c28eec0f'},
  {id: 'owambe', name: ['Owambe guest', 'Invitée de fête'], what: ['Full face and gele tying', 'Visage complet et gele attaché'], price: 75000, mins: 90, image: '1726276262267-ebb01cfa0982'},
  {id: 'studio', name: ['Studio glam', 'Glam au studio'], what: ['For dinners and nights out, at our studio', 'Pour un dîner ou une sortie, au studio'], price: 45000, mins: 75, image: '1648671095177-d00c1f6264e9'},
  {id: 'shoot', name: ['Birthday shoot', 'Photos d’anniversaire'], what: ['Two looks, and we stay for the photos', 'Deux looks, et nous restons pour les photos'], price: 110000, mins: 90, image: '1613876215075-276fd62c89a4'},
  {id: 'registry', name: ['Registry wedding', 'Mariage civil'], what: ['Soft skin, light eyes, a strong lip', 'Teint doux, yeux légers, bouche marquée'], price: 120000, mins: 90, image: '1665416557437-6dd757e90ce8'},
]
/* Each extra person: bridesmaid, mother or friend. */
export const EXTRA = {price: 35000, mins: 45}
export const PLACES: {id: string; name: Two; fee?: number}[] = [
  {id: 'studio', name: ['Your studio in Surulere', 'Votre studio à Surulere'], fee: 0},
  {id: 'main', name: ['My place, Lagos mainland', 'Chez moi, Lagos Mainland'], fee: 20000},
  {id: 'island', name: ['My place, Lagos island', 'Chez moi, Lagos Island'], fee: 30000},
  {id: 'out', name: ['Outside Lagos', 'Hors de Lagos']},
]
/* Things to take home. A lipstick has shades. */
export const KIT: {id: string; name: Two; what: Two; price: number; image: string; shades?: {name: Two; hex: string}[]}[] = [
  {id: 'lip', name: ['Satin lipstick', 'Rouge à lèvres satiné'], what: ['The one we use on brides', 'Celui que portent nos mariées'], price: 12000, image: '1625093742435-6fa192b6fb10', shades: [{name: ['Terracotta', 'Terracotta'], hex: '#b8634a'}, {name: ['Coral', 'Corail'], hex: '#d9605a'}, {name: ['Hibiscus', 'Hibiscus'], hex: '#e0315f'}, {name: ['Red', 'Rouge'], hex: '#c9151e'}]},
  {id: 'lash', name: ['Full lashes', 'Faux cils fournis'], what: ['Wear them up to ten times', 'À porter jusqu’à dix fois'], price: 6500, image: '1630655491563-fe6ea47d06f5'},
  {id: 'brush', name: ['Brush set', 'Set de pinceaux'], what: ['Ten brushes for face and eyes', 'Dix pinceaux, visage et yeux'], price: 28000, image: '1620464003286-a5b0d79f32c2'},
]
export const MORE = ['1637851362556-46d07c374023', '1602058746409-a4adc6d68270', '1649677874593-a04cb075c7a0', '1786529743856-4b92beab03a3']
export const WORK = '1657563920440-0ac6d8932f20'
export const HANDS = '1648671095421-61976aabbd3f'
