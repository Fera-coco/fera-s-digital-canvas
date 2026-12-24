import type {Two} from './i18n'

/* Everything the business would edit: photos, events, tickets, services and team. */

export const CFA_PER_NAIRA = 0.4
export const DEPOSIT = 0.3
export const MIN_GUESTS = 20
export const MAX_GUESTS = 600
/* Shortest notice, in days. */
export const NOTICE = 14

/* dim darkens bright photos so the headline stays easy to read. */
export type Photo = {src: string; pos?: string; phonePos?: string; dim?: number}

export type EventId = 'wedding' | 'birthday' | 'corporate' | 'other'
export const EVENTS: {id: EventId; name: Two; we: Two; hero: Photo}[] = [
  {id: 'wedding', name: ['Wedding', 'Mariage'], we: ['A wedding', 'Un mariage'], hero: {src: '1784202388318-a2caaeffe4b7', pos: '50% 60%', phonePos: '49% 50%'}},
  {id: 'birthday', name: ['Birthday', 'Anniversaire'], we: ['A birthday', 'Un anniversaire'], hero: {src: '1773040835778-53b8ed84f0cb', pos: '50% 12%', phonePos: '51% 50%'}},
  {id: 'corporate', name: ['Corporate', 'Entreprise'], we: ['A work event', 'Une soirée pro'], hero: {src: '1739298061709-cfc57e6b620e', pos: '60% 10%', phonePos: '51% 50%', dim: 0.7}},
  {id: 'other', name: ['Something else', 'Autre chose'], we: ['Something else', 'Autre chose'], hero: {src: '1773040835778-53b8ed84f0cb', pos: '50% 12%', phonePos: '51% 50%'}},
]

export type Ticket = {id: string; name: Two; text: Two; price: number; from?: boolean}
export const SMALL: Ticket = {id: 'small', name: ['Small and sweet', 'Petit comité'], text: ['Up to 50 guests. Decor, cake, food and one host on the day.', "Jusqu'à 50 invités. Déco, gâteau, repas et une hôtesse le jour J."], price: 250000}
export const BIG: Ticket = {id: 'big', name: ['The big birthday', 'Le grand anniversaire'], text: ['Up to 150 guests. Theme, hall, DJ, small chops and drinks.', "Jusqu'à 150 invités. Thème, salle, DJ, amuse-bouches et boissons."], price: 500000}
const PARTY: Ticket = {...BIG, name: ['The big party', 'La grande fête']}
const WEDDING: Ticket = {id: 'full', name: ['The full wedding', 'Le grand mariage'], text: ['Traditional and white wedding, with a crew of ten.', 'Dot et mariage, avec une équipe de dix personnes.'], price: 1500000, from: true}
const COMPANY: Ticket = {id: 'full', name: ['The company night', "La soirée d'entreprise"], text: ['Launches, award dinners and end of year parties, with stage and sound.', 'Lancements, remises de prix et fêtes de fin d’année, scène et son compris.'], price: 900000, from: true}
const OWAMBE: Ticket = {id: 'full', name: ['The full owambe', 'La très grande fête'], text: ['150 guests and above. Every vendor, with a crew of eight.', 'Plus de 150 invités. Tous les prestataires, avec une équipe de huit personnes.'], price: 900000, from: true}
export const DAY: Ticket = {id: 'day', name: ['Help on the day', 'Aide le jour J'], text: ['', ''], price: 350000}

/* The three tickets on show depend on the kind of event. */
export const ticketsFor = (e: EventId): Ticket[] => [SMALL, e === 'other' ? PARTY : BIG, e === 'corporate' ? COMPANY : e === 'birthday' || e === 'other' ? OWAMBE : WEDDING]

export type Slim = {name: Two; note: Two; photo: Photo; wide?: boolean}
export const GALLERY: Slim[] = [
  {name: ['Traditional', 'Dots et traditions'], note: ['Introductions and engagements', 'Présentations et fiançailles'], photo: {src: '1692135842396-308698676718', pos: '50% 60%'}},
  {name: ['Decor', 'Décoration'], note: ['Flowers, lights and mirror balls', 'Fleurs, lumières et boules à facettes'], photo: {src: '1708601421010-2f082baf3327'}, wide: true},
  {name: ['Weddings', 'Mariages'], note: ['46 weddings this year', '46 mariages cette année'], photo: {src: '1689152496387-7c91e1ad129e', pos: '55% 45%'}},
  {name: ['Receptions', 'Réceptions'], note: ['From first dance to last song', 'De la première danse à la dernière chanson'], photo: {src: '1665944141453-e501168a9891', pos: '74% 50%'}, wide: true},
  {name: ['Birthdays', 'Anniversaires'], note: ['30, 50 or 70, we show up', '30, 50 ou 70 ans, on est là'], photo: {src: '1660528682209-cf7d403c2613', pos: '55% 40%'}},
]

export type Service = {name: Two; text: Two; photo: Photo; go: {event?: EventId; day?: boolean}}
export const SERVICES: Service[] = [
  {name: ['The whole wedding', 'Tout le mariage'], text: ['Every vendor, from the first call to the last guest.', 'Tous les prestataires, du premier appel au dernier invité.'], photo: {src: '1763553113332-800519753e40', pos: '68% 50%'}, go: {event: 'wedding'}},
  {name: ['Birthdays and parties', 'Anniversaires et fêtes'], text: ['Big birthdays, proposals, bridal showers and dinners at home.', 'Grands âges, demandes en mariage et dîners à la maison.'], photo: {src: '1777332546888-8d188d8cd21d'}, go: {event: 'birthday'}},
  {name: ['Work events', "Soirées d'entreprise"], text: ['Launches, award dinners and end of year parties that start on time.', "Des lancements et des dîners qui commencent à l'heure."], photo: {src: '1739300293390-da9b6b474ed9', pos: '66% 50%'}, go: {event: 'corporate'}},
  {name: ['Help on the day', 'Aide le jour J'], text: ["Planned it all yourself? Four of us will come and run the day, so you can enjoy it.", 'Vous avez tout organisé ? Quatre personnes de l'équipe gèrent la journée, et vous en profitez.'], photo: {src: '1617201460038-6e5555a8a1f5'}, go: {day: true}},
]

export const TEAM: {name: string; job: Two; photo: Photo; alt: Two}[] = [
  {name: 'Zainab', job: ['Leads weddings', 'Mariages'], photo: {src: '1611432579402-7037e3e2c1e4', pos: '50% 28%'}, alt: ['Zainab in a yellow blazer, holding a tablet', 'Zainab en blazer jaune, une tablette à la main']},
  {name: 'Amaka', job: ['Runs the day', 'Jour J'], photo: {src: '1686628332798-757c624c4b08', pos: '50% 8%'}, alt: ['Amaka in a black suit and glasses', 'Amaka en tailleur noir et lunettes']},
  {name: 'Tolu', job: ['Leads corporate', 'Entreprises'], photo: {src: '1682616443619-455923c3cae1', pos: '50% 62%'}, alt: ['Tolu in a wine blazer at her desk', 'Tolu en blazer bordeaux à son bureau']},
]
