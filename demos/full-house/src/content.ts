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
  {id: 'wedding', name: ['Wedding', 'Mariage'], we: ['A wedding', 'Mariage'], hero: {src: '1784202388318-a2caaeffe4b7', pos: '50% 60%', phonePos: '49% 50%'}},
  {id: 'birthday', name: ['Birthday', 'Anniversaire'], we: ['A birthday', 'Anniversaire'], hero: {src: '1773040835778-53b8ed84f0cb', pos: '50% 12%', phonePos: '51% 50%'}},
  {id: 'corporate', name: ['Work event', 'Entreprise'], we: ['A work event', 'Soirée pro'], hero: {src: '1739298061709-cfc57e6b620e', pos: '60% 10%', phonePos: '51% 50%', dim: 0.7}},
  {id: 'other', name: ['Party', 'Fête'], we: ['A party', 'Fête'], hero: {src: '1551381891-678fe677d619', pos: '50% 16%', phonePos: '47% 50%'}},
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
/* These show the work itself: the halls, tables and stages, with the odd photo of people enjoying them. */
export const GALLERY: Slim[] = [
  {
    name: ['Traditional', 'Dots et traditions'], note: ['Introductions and engagements', 'Présentations et fiançailles'], event: 'wedding',
    photo: {src: '1616431629879-af0e95bf9f88', pos: '40% 50%'},
    samples: [{src: '1616431629879-af0e95bf9f88'}, {src: '1718915878766-54fbc2a6ca16'}, {src: '1617813437449-c4f8f233dcd6'}, {src: '1753966597985-369b3c63babf'}, {src: '1689699790217-158e44c7ceec'}, {src: '1624361830379-2947c5c0f411'}],
  },
  {
    name: ['Decor', 'Décoration'], note: ['Flowers, lights and mirror balls', 'Fleurs, lumières et boules à facettes'], event: 'other', wide: true,
    photo: {src: '1708601421010-2f082baf3327'},
    samples: [{src: '1755704282977-340323fa52df', tall: true}, {src: '1595436805731-10652dcd9de8'}, {src: '1755493872657-258e83e22279', tall: true}, {src: '1653821355736-0c2598d0a63e'}, {src: '1708601421010-2f082baf3327', tall: true}, {src: '1636089650514-b56753b6709e'}],
  },
  {
    name: ['Weddings', 'Mariages'], note: ['46 weddings this year', '46 mariages cette année'], event: 'wedding',
    photo: {src: '1745573673043-43a4f3b91466', pos: '50% 50%'},
    samples: [{src: '1745573673043-43a4f3b91466'}, {src: '1605553426886-c0a99033fda0'}, {src: '1770140304066-6db58fe18543'}, {src: '1591203281954-23fa2ff8ef18'}, {src: '1768508947591-b650dacc70a4'}, {src: '1689152496387-7c91e1ad129e'}],
  },
  {
    name: ['Work events', "Soirées d'entreprise"], note: ['Launches, talks and dinners', 'Lancements, conférences et dîners'], event: 'corporate', wide: true,
    photo: {src: '1754373695753-1069438691f8', pos: '62% 50%'},
    samples: [{src: '1754373695753-1069438691f8'}, {src: '1731476027156-bc1f19652412'}, {src: '1773828755374-0ee802d9f44b'}, {src: '1644174547761-de211415598e'}, {src: '1756136837212-0defbbffb0dd'}, {src: '1778876088510-84d7d8defaaa'}],
  },
  {
    name: ['Birthdays', 'Anniversaires'], note: ['30, 50 or 70, we show up', '30, 50 ou 70 ans, on est là'], event: 'birthday',
    photo: {src: '1741969494307-55394e3e4071', pos: '48% 50%'},
    samples: [{src: '1741969494307-55394e3e4071'}, {src: '1774290687117-eb1769c33df3', tall: true}, {src: '1758870041148-31d28fdf34d9'}, {src: '1777332546888-8d188d8cd21d', tall: true}, {src: '1754539461230-23f1739a1c82'}, {src: '1660528682209-cf7d403c2613'}],
  },
]

export type Service = {name: Two; text: Two; photo: Photo; event: EventId}
export const SERVICES: Service[] = [
  {name: ['The whole wedding', 'Tout le mariage'], text: ['Every vendor, from the first call to the last guest.', 'Tous les prestataires, du premier appel au dernier invité.'], photo: {src: '1763553113332-800519753e40', pos: '68% 50%'}, event: 'wedding'},
  {name: ['Birthdays and parties', 'Anniversaires et fêtes'], text: ['Big birthdays, proposals, bridal showers and dinners at home.', 'Grands âges, demandes en mariage et dîners à la maison.'], photo: {src: '1777332546888-8d188d8cd21d'}, event: 'birthday'},
  {name: ['Work events', "Soirées d'entreprise"], text: ['Launches, award dinners and end of year parties that start on time.', "Des lancements et des dîners qui commencent à l'heure."], photo: {src: '1739300293390-da9b6b474ed9', pos: '66% 50%'}, event: 'corporate'},
]

/* The whole crew first, then people at work. */
export const CREW: Photo = {src: '1755705152670-0cfe7829fd0e', pos: '50% 56%', phonePos: '50% 40%'}
export const TEAM: {name: Two; photo: Photo; alt: Two}[] = [
  {name: ['Planning', 'Planning'], photo: {src: '1739298061740-5ed03045b280', pos: '50% 50%'}, alt: ['The planners in a meeting around a long table', "Les organisateurs en réunion autour d'une grande table"]},
  {name: ['Flowers', 'Fleurs'], photo: {src: '1792724648580-4f6958e5ec33', pos: '50% 22%'}, alt: ['A team member with a big basket of bright flowers', "Une membre de l'équipe avec une grande corbeille de fleurs"]},
  {name: ['Food', 'Repas'], photo: {src: '1674762734613-071186dae644', pos: '46% 50%'}, alt: ['A team member setting out plates of food', "Une membre de l'équipe qui dresse les plats"]},
  {name: ['Drinks', 'Boissons'], photo: {src: '1681412327205-af22c0849ee5', pos: '52% 50%'}, alt: ['The bartender shaking a cocktail', 'La barmaid qui prépare un cocktail']},
  {name: ['Music', 'Musique'], photo: {src: '1496337589254-7e19d01cec44', pos: '46% 50%'}, alt: ['The DJ playing to a full dance floor', 'Le DJ devant une piste de danse pleine']},
  {name: ['Service', 'Service'], photo: {src: '1716187677911-298b8e551456', pos: '68% 50%'}, alt: ['The service team getting the hall ready', "L'équipe de service qui prépare la salle"]},
]
