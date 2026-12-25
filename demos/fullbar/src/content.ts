import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. crop picks the part of the photo to show. */
export const photo = (id: string, w: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${crop}`
export const HERO = '1611703372231-02ffff8abee6'
export const HOME = '1714646184340-14977f192c6e'

export type Option = {name: Two; hex?: string; image: string; price?: number}
export type Kind = 'power' | 'air' | 'sound' | 'small'
export type Piece = {id: string; name: Two; line: Two; price: number; kind: Kind; heavy?: boolean; crop?: string; options: Option[]}
const one = (image: string): Option[] => [{name: ['', ''], image}]

export const PIECES: Piece[] = [
  {id: 'bank10', name: ['10,000mAh power bank', 'Batterie 10 000 mAh'], line: ['Small enough for a pocket', 'Tient dans la poche'], price: 18500, kind: 'power', options: one('1706275399494-fb26bbc5da63')},
  {id: 'bank20', name: ['20,000mAh power bank', 'Batterie 20 000 mAh'], line: ['22.5W fast charging', 'Charge rapide 22,5 W'], price: 28000, kind: 'power', options: one('1585995603413-eb35b5f4a50b')},
  {id: 'bank30', name: ['30,000mAh power bank', 'Batterie 30 000 mAh'], line: ['Charges three phones at once', 'Charge trois téléphones à la fois'], price: 39500, kind: 'power', options: one('1760708825913-65a50b3dc39b')},
  {id: 'station', name: ['1000W power station', 'Station électrique 1000 W'], line: ['For lights, Wi-Fi, fan and laptop', 'Pour lampes, Wi-Fi, ventilateur, ordinateur'], price: 850000, kind: 'power', heavy: true, crop: '&crop=focalpoint&fp-x=0.8&fp-y=0.83&fp-z=2.1', options: one('1678776292498-b0697d51eadf')},
  {id: 'station15', name: ['Jackery 1500 power station', 'Station Jackery 1500'], line: ['Adds a TV and a small fridge', 'Ajoute une TV et un petit frigo'], price: 1650000, kind: 'power', heavy: true, crop: '&crop=focalpoint&fp-x=0.62&fp-y=0.6&fp-z=1.35', options: one('1650785652040-5a2fc88ce902')},
  {id: 'fan', name: ['Rechargeable table fan', 'Ventilateur rechargeable'], line: ['8 hours on one charge', '8 heures par charge'], price: 42000, kind: 'air', options: one('1665298455913-dd43714f5ad1')},
  {id: 'fan2', name: ['Small USB desk fan', 'Petit ventilateur USB'], line: ['Plugs into any power bank', 'Se branche sur une batterie'], price: 19500, kind: 'air', options: one('1564510182791-29645da7fac4')},
  {id: 'lamp', name: ['Bedside lamp', 'Lampe de chevet'], line: ['Comes with an LED bulb', "Livrée avec une ampoule LED"], price: 24000, kind: 'air', options: one('1617363020293-62faac14783d')},
  {id: 'heads', name: ['Sony wireless headphones', 'Casque sans fil Sony'], line: ['35 hours of music', '35 heures de musique'], price: 145000, kind: 'sound', options: one('1612858249816-5a91a9fb9886')},
  {id: 'buds', name: ['Wireless earbuds', 'Écouteurs sans fil'], line: ['24 hours with the case', '24 heures avec le boîtier'], price: 26500, kind: 'sound', options: [{name: ['Black', 'Noir'], hex: '#23262a', image: '1655560378428-7605bda51749'}, {name: ['Lilac', 'Lilas'], hex: '#d9d2ec', image: '1755182529034-189a6051faae'}]},
  {id: 'speaker', name: ['Bluetooth speaker', 'Enceinte Bluetooth'], line: ['Splash proof, 12 hours', 'Résiste aux éclaboussures, 12 heures'], price: 38000, kind: 'sound', options: one('1637175429892-22a433e8c04f')},
  {id: 'watch', name: ['Fitness watch', 'Montre de sport'], line: ['Steps, sleep and heart rate', 'Pas, sommeil et rythme cardiaque'], price: 45000, kind: 'sound', options: one('1660844817855-3ecc7ef21f12')},
  {id: 'watch2', name: ['Apple Watch', 'Apple Watch'], line: ['Black, 44mm', 'Noir, 44 mm'], price: 420000, kind: 'sound', options: one('1546868871-7041f2a55e12')},
  {id: 'speaker2', name: ['Small travel speaker', 'Petite enceinte de voyage'], line: ['With a strap to hang it', 'Avec une sangle pour la suspendre'], price: 22000, kind: 'sound', options: one('1547052178-7f2c5a20c332')},
  {id: 'stand', name: ['Wireless charging stand', 'Support de charge sans fil'], line: ['For a phone and a watch', 'Pour un téléphone et une montre'], price: 34000, kind: 'small', options: one('1778854096628-0266421cac9e')},
  {id: 'plug', name: ['Fast charger', 'Chargeur rapide'], line: ['33W, with a UK adapter', '33 W, avec adaptateur'], price: 14000, kind: 'small', options: one('1770417999831-1c070eb628e6')},
  {id: 'cable', name: ['2 metre charging cable', 'Câble de charge 2 mètres'], line: ['USB-C, braided', 'USB-C, tressé'], price: 6500, kind: 'small', options: one('1595756630452-736bc8ef3693')},
]
export const piece = (id: string) => PIECES.find((p) => p.id === id)!

/* ---------- which battery ---------- */

/* What each thing uses in watts. The phone is an average over the day. */
export type DeviceId = 'phone' | 'lamp' | 'router' | 'fan' | 'laptop'
export const DEVICES: {id: DeviceId; name: Two; icon: 'phone' | 'bulb' | 'wifi' | 'fan' | 'laptop'; watts: number}[] = [
  {id: 'phone', name: ['Phone', 'Mobile'], icon: 'phone', watts: 4},
  {id: 'lamp', name: ['Lamp', 'Lampe'], icon: 'bulb', watts: 7},
  {id: 'router', name: ['Wi-Fi', 'Wi-Fi'], icon: 'wifi', watts: 10},
  {id: 'fan', name: ['Fan', 'Ventilo'], icon: 'fan', watts: 45},
  {id: 'laptop', name: ['Laptop', 'Ordi'], icon: 'laptop', watts: 45},
]
/* Usable energy in watt hours, after what the battery loses while it works. */
export const BATTERIES = [
  {id: 'bank10', usable: 30, phoneOnly: true, short: '10,000mAh'},
  {id: 'bank20', usable: 59, phoneOnly: true, short: '20,000mAh'},
  {id: 'bank30', usable: 89, phoneOnly: true, short: '30,000mAh'},
  {id: 'station', usable: 850, phoneOnly: false, short: '1000W'},
  {id: 'station15', usable: 1300, phoneOnly: false, short: '1500W'},
]
export const pick = (on: DeviceId[], hours: number) => {
  const watts = DEVICES.filter((d) => on.includes(d.id)).reduce((n, d) => n + d.watts, 0)
  const only = on.length === 1 && on[0] === 'phone'
  const list = BATTERIES.filter((b) => b.phoneOnly === only)
  const best = list.find((b) => b.usable >= watts * hours) ?? list[list.length - 1]
  return {best, lasts: watts ? best.usable / watts : 0, enough: best.usable >= watts * hours, used: Math.min(100, Math.round((watts * hours * 100) / best.usable))}
}
/* One phone charge is about 21 Wh. The small set is a lamp, Wi-Fi and a phone. */
export const charges = (usable: number) => Math.floor((usable / 21) * 2) / 2
export const smallSet = (usable: number) => Math.floor(usable / 21)

export type AreaId = 'lagos' | 'state' | 'cotonou'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'lagos', name: ['Lagos', 'Lagos'], fee: 3500, big: 8000},
  {id: 'state', name: ['Other states in Nigeria', 'Autres États du Nigeria'], fee: 6000, big: 15000},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
]
