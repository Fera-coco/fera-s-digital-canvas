import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

/* Free Unsplash photos. */
export const photo = (id: string, w: number, h: number, crop = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}${crop}`

/* tint is the colour of the wall in each photo, so the page and the photo sit together. */
export const CUTS: {id: string; name: Two; what: Two; price: number; mins: number; tint: string; image: string}[] = [
  {id: 'waves', name: ['Waves and beard', 'Waves et barbe'], what: ['Low cut, brushed waves and a full beard shape up', 'Coupe basse, waves brossées et barbe dessinée'], price: 12000, mins: 50, tint: '#dcddda', image: '1612214070475-1e73f478188c'},
  {id: 'low', name: ['Low cut', 'Coupe basse'], what: ['Even all over, with a sharp hairline', 'Même longueur partout, contours nets'], price: 8000, mins: 30, tint: '#e9e6f2', image: '1674503516021-66a0e3d1a838'},
  {id: 'fade', name: ['Mid fade', 'Dégradé moyen'], what: ['Short on the sides, fuller on top', 'Court sur les côtés, plus long dessus'], price: 10000, mins: 45, tint: '#dcd8d6', image: '1625181796571-7f0d4571ab12'},
  {id: 'twists', name: ['Two strand twists', 'Vanilles'], what: ['Wash, part and twist on natural hair', 'Lavage, raies et vanilles sur cheveux naturels'], price: 28000, mins: 120, tint: '#d8d2ca', image: '1625536658395-2bd89a631e37'},
  {id: 'dye', name: ['Cut and white dye', 'Coupe et teinture blanche'], what: ['Bleach, tone and a low cut', 'Décoloration, teinte et coupe basse'], price: 25000, mins: 90, tint: '#dadbe0', image: '1612720779828-8ba209f069ff'},
  {id: 'rows', name: ['Cornrows', 'Tresses collées'], what: ['Six to eight rows, with a line up', 'Six à huit tresses, contours compris'], price: 15000, mins: 75, tint: '#e3d8c6', image: '1762108669600-d86eb3342c6d'},
  {id: 'locs', name: ['Locs retouch', 'Entretien des locks'], what: ['Wash, retwist and style', 'Lavage, reprise des racines et coiffage'], price: 35000, mins: 150, tint: '#dcd3cf', image: '1551493923-9a1b98921caa'},
  {id: 'kids', name: ['Kids cut', 'Coupe enfant'], what: ['For boys up to twelve', 'Pour les garçons jusqu’à douze ans'], price: 5000, mins: 25, tint: '#dbe4d3', image: '1647957902612-c42be97184d5'},
]
export const BARBERS: {id: string; name: string; what: Two; image: string; crop: string}[] = [
  {id: 'femi', name: 'Femi', what: ['Waves and beards', 'Waves et barbes'], image: '1653758265969-b048bb0b328a', crop: '&crop=top'},
  {id: 'sadiq', name: 'Sadiq', what: ['Fades and flat tops', 'Dégradés et flat tops'], image: '1686671805337-7d8aa64b965f', crop: ''},
  {id: 'emeka', name: 'Emeka', what: ['Twists, locs and dye', 'Vanilles, locks et teinture'], image: '1567894340315-735d7c361db0', crop: ''},
]
export const EXTRAS: {id: string; name: Two; price: number}[] = [
  {id: 'beard', name: ['Beard trim', 'Taille de barbe'], price: 4000},
  {id: 'wash', name: ['Wash and steam', 'Lavage et vapeur'], price: 5000},
  {id: 'black', name: ['Black dye', 'Teinture noire'], price: 6000},
]
export const SHELF: {id: string; name: Two; what: Two; price: number; image: string}[] = [
  {id: 'oil', name: ['Beard oil', 'Huile à barbe'], what: ['50ml, softens and shines', '50 ml, adoucit et fait briller'], price: 9500, image: '1673350963924-cb4267d9b6eb'},
  {id: 'balm', name: ['Captain Fawcett beard balm', 'Baume à barbe Captain Fawcett'], what: ['Holds the shape all day', 'Tient la forme toute la journée'], price: 11000, image: '1718801443210-dd310316cce6'},
  {id: 'brush', name: ['Wave brush', 'Brosse à waves'], what: ['Soft bristles, wooden handle', 'Poils doux, manche en bois'], price: 6000, image: '1693146187444-d3d993a74a53'},
  {id: 'shave', name: ['Shaving set', 'Kit de rasage'], what: ['Razor, brush and cup', 'Rasoir, blaireau et bol'], price: 18000, image: '1524230616393-d6229fcd2eff'},
]
export const HOME_FEE = 15000
export const SHOP = '1792735207211-a96ca7e6ea77'
export const TIMES = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30']
