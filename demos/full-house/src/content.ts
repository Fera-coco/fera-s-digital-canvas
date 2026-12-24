import type {Two} from './i18n'

/* Everything the business would edit: photos, events, tickets, services and team. */

export const CFA_PER_NAIRA = 0.4
export const DEPOSIT = 0.3
/* The slider and the dropdown both move through these. */
export const GUESTS = [30, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600]
export const MAX_GUESTS = 600
/* Shortest notice, in days. */
export const NOTICE = 14

/* dim darkens bright photos so the headline stays easy to read. */
export type Photo = {src: string; pos?: string; phonePos?: string; dim?: number}

export type EventId = 'wedding' | 'birthday' | 'corporate' | 'other'
export const EVENTS: {id: EventId; name: Two; we: Two; hero: Photo}[] = [
  {id: 'wedding', name: ['Wedding', 'Mariage'], we: ['A wedding', 'Un mariage'], hero: {src: '1784202388318-a2caaeffe4b7', pos: '50% 60%', phonePos: '49% 50%'}},
  {id: 'birthday', name: ['Birthday', 'Anniversaire'], we: ['A birthday', 'Un anniversaire'], hero: {src: '1773040835778-53b8ed84f0cb', pos: '50% 12%', phonePos: '51% 50%'}},
  {id: 'corporate', name: ['Work event', 'Entreprise'], we: ['A work event', 'Une soirée pro'], hero: {src: '1739298061709-cfc57e6b620e', pos: '60% 10%', phonePos: '51% 50%', dim: 0.7}},
  {id: 'other', name: ['Party', 'Fête'], we: ['A party', 'Une fête'], hero: {src: '1551381891-678fe677d619', pos: '50% 16%', phonePos: '47% 50%'}},
]

export type Ticket = {id: string; name: Two; text: Two; price: number; from?: boolean}
export const SMALL: Ticket = {id: 'small', name: ['Small and sweet', 'Petit comité'], text: ['Up to 50 guests. Decor, cake, food and one host on the day.', "Jusqu'à 50 invités. Déco, gâteau, repas et une hôtesse le jour J."], price: 250000}
export const BIG: Ticket = {id: 'big', name: ['The big birthday', 'Le grand anniversaire'], text: ['Up to 150 guests. Theme, hall, DJ, small chops and drinks.', "Jusqu'à 150 invités. Thème, salle, DJ, amuse-bouches et boissons."], price: 500000}
const PARTY: Ticket = {...BIG, name: ['The big party', 'La grande fête']}
const WEDDING: Ticket = {id: 'full', name: ['The full wedding', 'Le grand mariage'], text: ['Traditional and white wedding, with a crew of ten.', 'Dot et mariage, avec une équipe de dix personnes.'], price: 1500000, from: true}
const COMPANY: Ticket = {id: 'full', name: ['The company night', "La soirée d'entreprise"], text: ['Launches, award dinners and end of year parties, with stage and sound.', 'Lancements, remises de prix et fêtes de fin d’année, scène et son compris.'], price: 900000, from: true}
const OWAMBE: Ticket = {id: 'full', name: ['The full owambe', 'La très grande fête'], text: ['150 guests and above. Every vendor, with a crew of eight.', 'Plus de 150 invités. Tous les prestataires, avec une équipe de huit personnes.'], price: 900000, from: true}

/* The three tickets on show depend on the kind of event. */
export const ticketsFor = (e: EventId): Ticket[] => [SMALL, e === 'other' ? PARTY : BIG, e === 'corporate' ? COMPANY : e === 'birthday' || e === 'other' ? OWAMBE : WEDDING]

/* Each kind of event opens into its own set of sample photos. "tall" photos are upright. */
export type Sample = {src: string; tall?: boolean}
export type Slim = {name: Two; note: Two; photo: Photo; event: EventId; wide?: boolean; samples: Sample[]}
export const GALLERY: Slim[] = [
  {
    name: ['Traditional', 'Dots et traditions'], note: ['Introductions and engagements', 'Présentations et fiançailles'], event: 'wedding',
    photo: {src: '1692135842396-308698676718', pos: '50% 60%'},
    samples: [{src: '1665944017732-278d6811da07'}, {src: '1632948056627-41482f69c38c', tall: true}, {src: '1624361830379-2947c5c0f411'}, {src: '1665943806822-f359e8ac31d6', tall: true}, {src: '1661332306744-70f9ed1a7f40'}, {src: '1692135842396-308698676718', tall: true}],
  },
  {
    name: ['Decor', 'Décoration'], note: ['Flowers, lights and mirror balls', 'Fleurs, lumières et boules à facettes'], event: 'other', wide: true,
    photo: {src: '1708601421010-2f082baf3327'},
    samples: [{src: '1755704282977-340323fa52df', tall: true}, {src: '1763553113332-800519753e40'}, {src: '1755493872657-258e83e22279', tall: true}, {src: '1653821355736-0c2598d0a63e'}, {src: '1708601421010-2f082baf3327', tall: true}, {src: '1755704282718-1afe3790082b', tall: true}],
  },
  {
    name: ['Weddings', 'Mariages'], note: ['46 weddings this year', '46 mariages cette année'], event: 'wedding',
    photo: {src: '1689152496387-7c91e1ad129e', pos: '55% 45%'},
    samples: [{src: '1767964894160-5441e3fc554c'}, {src: '1665944141453-e501168a9891'}, {src: '1689152496387-7c91e1ad129e'}, {src: '1784202387839-05ad29074027'}, {src: '1784202388427-5c92c7a165a6'}, {src: '1784202387939-6ee3ab2da447'}],
  },
  {
    name: ['Work events', "Soirées d'entreprise"], note: ['Launches, talks and dinners', 'Lancements, conférences et dîners'], event: 'corporate', wide: true,
    photo: {src: '1756136837212-0defbbffb0dd', pos: '55% 50%'},
    samples: [{src: '1754373695753-1069438691f8'}, {src: '1731476027156-bc1f19652412'}, {src: '1756136837212-0defbbffb0dd'}, {src: '1773828755374-0ee802d9f44b'}, {src: '1644174547761-de211415598e'}, {src: '1778876088510-84d7d8defaaa'}],
  },
  {
    name: ['Birthdays', 'Anniversaires'], note: ['30, 50 or 70, we show up', '30, 50 ou 70 ans, on est là'], event: 'birthday',
    photo: {src: '1660528682209-cf7d403c2613', pos: '55% 40%'},
    samples: [{src: '1660528682201-6bc3b7173654'}, {src: '1774290687117-eb1769c33df3', tall: true}, {src: '1660528682209-cf7d403c2613'}, {src: '1777332546888-8d188d8cd21d', tall: true}, {src: '1704253801435-7850190f88f7'}, {src: '1711743658461-38c875d37c8e'}],
  },
]

export type Service = {name: Two; text: Two; photo: Photo; event: EventId}
export const SERVICES: Service[] = [
  {name: ['The whole wedding', 'Tout le mariage'], text: ['Every vendor, from the first call to the last guest.', 'Tous les prestataires, du premier appel au dernier invité.'], photo: {src: '1763553113332-800519753e40', pos: '68% 50%'}, event: 'wedding'},
  {name: ['Birthdays and parties', 'Anniversaires et fêtes'], text: ['Big birthdays, proposals, bridal showers and dinners at home.', 'Grands âges, demandes en mariage et dîners à la maison.'], photo: {src: '1777332546888-8d188d8cd21d'}, event: 'birthday'},
  {name: ['Work events', "Soirées d'entreprise"], text: ['Launches, award dinners and end of year parties that start on time.', "Des lancements et des dîners qui commencent à l'heure."], photo: {src: '1739300293390-da9b6b474ed9', pos: '66% 50%'}, event: 'corporate'},
]

export const TEAM: {name: string; job: Two; photo: Photo; alt: Two}[] = [
  {name: 'Zainab', job: ['Leads weddings', 'Mariages'], photo: {src: '1611432579402-7037e3e2c1e4', pos: '50% 28%'}, alt: ['Zainab in a yellow blazer, holding a tablet', 'Zainab en blazer jaune, une tablette à la main']},
  {name: 'Amaka', job: ['Leads birthdays', 'Anniversaires'], photo: {src: '1686628332798-757c624c4b08', pos: '50% 8%'}, alt: ['Amaka in a black suit and glasses', 'Amaka en tailleur noir et lunettes']},
  {name: 'Tolu', job: ['Leads work events', 'Entreprises'], photo: {src: '1682616443619-455923c3cae1', pos: '50% 62%'}, alt: ['Tolu in a wine blazer at her desk', 'Tolu en blazer bordeaux à son bureau']},
]
