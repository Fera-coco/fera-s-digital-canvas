// 99J demo store by Fera's Studio. Brand, products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Category = 'Wigs' | 'Extensions' | 'Ponytails'
export type Texture = 'Straight' | 'Body wave' | 'Deep wave' | 'Curly'
export type Product = {
  id: string
  name: string
  nameFr: string
  category: Category
  texture: Texture
  price: number
  img: string
  alt: string
  note: string
  noteFr: string
  detail: string
  detailFr: string
  tag?: 'Bestseller' | 'New'
  options?: Option[]
  optionLabel?: string
  contain?: boolean
}

export const BRAND = {
  slug: '99j',
  name: '99J',
  deliveryFee: 4000,
  freeDeliveryFrom: 150000,
}

/* Naira to CFA for the French site: 400 CFA per ₦1,000. */
export const CFA_PER_NAIRA = 0.4

const len = (...pairs: [string, number][]) => pairs.map(([label, price]) => ({label, price}))

export const PRODUCTS: Product[] = [
  {id: 'curtain-bang-unit', name: 'Curtain bang body wave', nameFr: 'Body wave à frange', category: 'Wigs', texture: 'Body wave', price: 195000, img: 'bang-bw', alt: 'Long body wave wig with curtain bangs on a mannequin', detail: '24 inch · glueless', detailFr: '24 pouces · sans colle', tag: 'Bestseller',
    note: 'Soft curtain bangs over long, bouncy body wave. Glueless cap with an elastic band, ready to wear out of the box.', noteFr: 'Une frange douce sur un long body wave plein de volume. Bonnet sans colle avec bande élastique, prête à porter.', options: len(['20 inch', 195000], ['24 inch', 210000], ['28 inch', 240000]), optionLabel: 'Length'},
  {id: 'ruby-body-wave', name: 'Ruby red body wave', nameFr: 'Body wave rouge rubis', category: 'Wigs', texture: 'Body wave', price: 240000, img: 'ruby-bw', alt: 'Model wearing a ruby red body wave wig with a side part', detail: '24 inch · 13x4 HD lace', detailFr: '24 pouces · lace HD 13x4', tag: 'New',
    note: 'Deep ruby red, coloured by hand, with a side part and soft body wave. Ready in 5 working days.', noteFr: 'Rouge rubis profond, coloré à la main, raie de côté et body wave souple. Prête en 5 jours ouvrés.', options: len(['22 inch', 240000], ['26 inch', 270000]), optionLabel: 'Length'},
  {id: 'deep-wave-bundle', name: 'Raw deep wave bundle', nameFr: 'Mèche brute deep wave', category: 'Extensions', texture: 'Deep wave', price: 58000, img: 'deep-wave-bundle', alt: 'Two deep wave hair bundles with pink tags', detail: 'Single donor · from 12 inch', detailFr: 'Donneuse unique · dès 12 pouces',
    note: 'Tight, glossy deep waves that hold their pattern wash after wash. Three bundles make a full install.', noteFr: 'Des vagues serrées et brillantes qui gardent leur forme lavage après lavage. Trois mèches pour une pose complète.', options: len(['12 inch', 58000], ['18 inch', 72000], ['24 inch', 90000]), optionLabel: 'Length'},
  {id: 'chocolate-body-wave', name: 'Chocolate brown body wave', nameFr: 'Body wave chocolat', category: 'Wigs', texture: 'Body wave', price: 255000, img: 'choc-bw', alt: 'Model wearing a long chocolate brown body wave wig', detail: '26 inch · 13x6 HD lace', detailFr: '26 pouces · lace HD 13x6', tag: 'Bestseller',
    note: 'Rich chocolate brown with big, glossy waves and a deep side part. Melts on every skin tone.', noteFr: 'Un brun chocolat riche, de grandes vagues brillantes et une raie de côté marquée. Se fond sur toutes les carnations.', options: len(['22 inch', 255000], ['26 inch', 285000], ['30 inch', 320000]), optionLabel: 'Length'},
  {id: 'chocolate-clip-in', name: 'Chocolate honey clip-in', nameFr: 'Clip-in chocolat miel', category: 'Extensions', texture: 'Body wave', price: 55000, img: 'choc-clipin', alt: 'Wavy chocolate brown clip-in extension with honey highlights', detail: '22 inch · one piece', detailFr: '22 pouces · une pièce', tag: 'New',
    note: 'One wide clip-in piece for instant length and volume. Clip it in, no glue, no thread.', noteFr: 'Une seule pièce à clips pour plus de longueur et de volume. Se clippe sans colle ni fil.'},
  {id: 'curly-fringe-unit', name: 'Curly fringe unit', nameFr: 'Perruque bouclée à frange', category: 'Wigs', texture: 'Curly', price: 185000, img: 'curly-fringe', alt: 'Model wearing a full curly wig with a fringe', detail: '18 inch · glueless', detailFr: '18 pouces · sans colle',
    note: 'Full, bouncy curls with a soft fringe. Glueless, so it goes on in minutes.', noteFr: 'Des boucles pleines et rebondies avec une frange douce. Sans colle, elle se pose en quelques minutes.', options: len(['16 inch', 185000], ['20 inch', 210000]), optionLabel: 'Length'},
  {id: 'honey-curly-bundle', name: 'Honey highlight curly bundle', nameFr: 'Mèche bouclée méchée miel', category: 'Extensions', texture: 'Curly', price: 62000, img: 'honey-curly-bundle', alt: 'Three curly hair bundles with honey highlights', detail: 'Single donor · from 14 inch', detailFr: 'Donneuse unique · dès 14 pouces',
    note: 'Springy curls with honey highlights all through. Blends with 4A to 4C hair.', noteFr: 'Des boucles souples méchées miel. Se marie avec les cheveux 4A à 4C.', options: len(['14 inch', 62000], ['20 inch', 78000]), optionLabel: 'Length'},
  {id: 'wrap-ponytail', name: 'Wrap-around ponytail, jet black', nameFr: 'Queue de cheval enroulée, noir de jais', category: 'Ponytails', texture: 'Straight', price: 65000, img: 'pt-wrap', alt: 'Long jet black straight wrap-around ponytail', detail: '24 inch · human hair · clip-in', detailFr: '24 pouces · cheveux naturels · à clips', tag: 'Bestseller', contain: true,
    note: 'Sleek straight ponytail that wraps around your own and clips in place. On in two minutes.', noteFr: 'Une queue de cheval lisse qui s\'enroule autour de la vôtre et se fixe avec des clips. Posée en deux minutes.'},
  {id: 'ginger-body-wave', name: 'Ginger body wave frontal', nameFr: 'Frontal body wave cuivré', category: 'Wigs', texture: 'Body wave', price: 235000, img: 'ginger-bw', alt: 'Model wearing a ginger copper body wave wig', detail: '24 inch · coloured to order', detailFr: '24 pouces · coloré sur commande', tag: 'New',
    note: 'Warm ginger copper with soft body wave. Coloured to order, ready in 5 working days.', noteFr: 'Un cuivre chaud avec un body wave souple. Coloré sur commande, prête en 5 jours ouvrés.', options: len(['22 inch', 235000], ['26 inch', 265000]), optionLabel: 'Length'},
  {id: 'loose-deep-wave', name: 'Loose deep wave frontal', nameFr: 'Frontal loose deep wave', category: 'Wigs', texture: 'Deep wave', price: 225000, img: 'loose-deep', alt: 'Full loose deep wave wig on a mannequin', detail: '22 inch · 13x4 HD lace', detailFr: '22 pouces · lace HD 13x4',
    note: 'Big, glossy loose deep waves with a pre-plucked hairline. Wet it and the pattern comes back.', noteFr: 'De grandes vagues brillantes et une ligne de cheveux pré-épilée. Mouillez-la, la forme revient.', options: len(['18 inch', 225000], ['22 inch', 255000], ['26 inch', 290000]), optionLabel: 'Length'},
  {id: 'keratin-tips', name: 'Keratin tip extensions, 8 shades', nameFr: 'Extensions à kératine, 8 teintes', category: 'Extensions', texture: 'Straight', price: 85000, img: 'keratin-tips', alt: 'Keratin tip hair extensions in eight shades from black to blonde', detail: '20 inch · 100 strands', detailFr: '20 pouces · 100 mèches',
    note: 'Strand by strand extensions for a natural look. Pick your shade and we match it.', noteFr: 'Des extensions mèche par mèche pour un rendu naturel. Choisissez votre teinte, nous l\'assortissons.'},
  {id: 'blonde-bob', name: 'Platinum blonde bob', nameFr: 'Carré blond platine', category: 'Wigs', texture: 'Straight', price: 150000, img: 'blonde-bob', alt: 'Model wearing a platinum blonde bob wig with soft curls', detail: '12 inch · 5x5 HD lace', detailFr: '12 pouces · lace HD 5x5',
    note: 'Soft platinum bob with curled ends. Toned to order.', noteFr: 'Un carré platine doux aux pointes bouclées. Teinté sur commande.'},
  {id: 'honey-highlights', name: 'Honey highlight body wave', nameFr: 'Body wave méchée miel', category: 'Wigs', texture: 'Body wave', price: 225000, img: 'highlight-bw', alt: 'Body wave wig with honey highlights held up on a wig cap', detail: '26 inch · 13x4 HD lace', detailFr: '26 pouces · lace HD 13x4',
    note: 'Dark roots with honey highlights through long body wave. Coloured by hand, every unit.', noteFr: 'Racines foncées et mèches miel sur un long body wave. Colorée à la main, chaque perruque.', options: len(['22 inch', 225000], ['26 inch', 245000], ['30 inch', 280000]), optionLabel: 'Length'},
  {id: 'micro-ring', name: 'Micro-ring body wave extensions', nameFr: 'Extensions micro-anneaux body wave', category: 'Extensions', texture: 'Body wave', price: 75000, img: 'micro-ring', alt: 'Hand holding black body wave micro-ring hair extensions', detail: '22 inch · 100 strands', detailFr: '22 pouces · 100 mèches',
    note: 'Tiny rings, no glue, no heat. Lasts up to three months with a monthly move-up.', noteFr: 'De petits anneaux, sans colle ni chaleur. Tient jusqu\'à trois mois avec un réajustement mensuel.'},
  {id: 'side-part-body-wave', name: 'Side-part body wave frontal', nameFr: 'Frontal body wave raie de côté', category: 'Wigs', texture: 'Body wave', price: 265000, img: 'sidepart-bw', alt: 'Model wearing a long black side-part body wave wig', detail: '30 inch · 13x4 HD lace', detailFr: '30 pouces · lace HD 13x4',
    note: 'Long, glossy body wave with a deep side part and laid edges.', noteFr: 'Un long body wave brillant, raie de côté marquée et contours lissés.', options: len(['26 inch', 265000], ['30 inch', 300000]), optionLabel: 'Length'},
  {id: 'sleek-bob', name: 'Sleek bob, jet black', nameFr: 'Carré lisse, noir de jais', category: 'Wigs', texture: 'Straight', price: 110000, img: 'sleek-bob', alt: 'Jet black middle part bob wig on a mannequin', detail: '12 inch · 5x5 HD lace', detailFr: '12 pouces · lace HD 5x5', tag: 'Bestseller',
    note: 'Middle part, blunt ends, bone straight. The bob that goes with everything.', noteFr: 'Raie au milieu, pointes nettes, lisse comme un os. Le carré qui va avec tout.', options: len(['10 inch', 110000], ['12 inch', 120000], ['14 inch', 135000]), optionLabel: 'Length'},
  {id: 'clip-ins', name: 'Clip-ins, 4 textures', nameFr: 'Clip-in, 4 textures', category: 'Extensions', texture: 'Straight', price: 48000, img: 'clip-ins', alt: 'Four clip-in hair extension sets in curly, kinky straight, body wave and straight', detail: '20 inch · 7 pieces', detailFr: '20 pouces · 7 pièces',
    note: 'Seven clip-in pieces in curly, kinky straight, body wave or straight. Pick the one that matches your hair.', noteFr: 'Sept pièces à clips en bouclé, kinky straight, body wave ou lisse. Choisissez celle qui va avec vos cheveux.', options: len(['Curly', 48000], ['Kinky straight', 48000], ['Body wave', 48000], ['Straight', 48000]), optionLabel: 'Texture'},
  {id: 'burgundy-bob', name: '99J burgundy layered bob', nameFr: 'Carré dégradé bordeaux 99J', category: 'Wigs', texture: 'Straight', price: 140000, img: 'burgundy-bob', alt: 'Burgundy layered bob wig on a mannequin', detail: '14 inch · coloured to order', detailFr: '14 pouces · coloré sur commande',
    note: 'Deep 99J burgundy with soft face-framing layers. Coloured to order, ready in 5 working days.', noteFr: 'Un bordeaux 99J profond avec des dégradés qui encadrent le visage. Prête en 5 jours ouvrés.'},
  {id: 'loose-wave-brown', name: 'Loose wave bundle, dark brown', nameFr: 'Mèche loose wave, brun foncé', category: 'Extensions', texture: 'Body wave', price: 58000, img: 'loose-wave-brown', alt: 'Hand holding a dark brown loose wave hair bundle', detail: 'Single donor · from 14 inch', detailFr: 'Donneuse unique · dès 14 pouces',
    note: 'Soft loose waves in a natural dark brown. Can be bleached and coloured.', noteFr: 'Des vagues souples dans un brun foncé naturel. Peut être décolorée et colorée.', options: len(['14 inch', 58000], ['20 inch', 74000]), optionLabel: 'Length'},
  {id: 'claw-ponytail-brown', name: 'Claw clip wavy ponytail, dark brown', nameFr: 'Queue de cheval à pince, brun foncé', category: 'Ponytails', texture: 'Body wave', price: 45000, img: 'pt-claw-brown', alt: 'Dark brown wavy claw clip ponytail shown from the front and back', detail: '24 inch · claw clip', detailFr: '24 pouces · pince',
    note: 'Big, bouncy waves on a claw clip. Snap it on over a bun.', noteFr: 'De grandes vagues sur une pince. Se clippe sur un chignon.'},
  {id: 'pixie-curl', name: 'Pixie curl unit', nameFr: 'Perruque pixie bouclée', category: 'Wigs', texture: 'Curly', price: 165000, img: 'pixie-curl', alt: 'Full curly wig with a side part on a mannequin', detail: '18 inch · 5x5 HD lace', detailFr: '18 pouces · lace HD 5x5',
    note: 'Full, springy curls with a side part. Blends beautifully with 4A to 4C edges.', noteFr: 'Des boucles pleines avec une raie de côté. Se fond avec les contours 4A à 4C.'},
  {id: 'claw-ponytail-colours', name: 'Claw clip ponytail, 8 colours', nameFr: 'Queue de cheval à pince, 8 couleurs', category: 'Ponytails', texture: 'Body wave', price: 40000, img: 'pt-claw-colours', alt: 'Black wavy claw clip ponytail with eight colour options', detail: '18 inch · claw clip', detailFr: '18 pouces · pince', tag: 'New', contain: true,
    note: 'Wavy claw clip ponytail in eight colours, from jet black to platinum.', noteFr: 'Queue de cheval ondulée à pince, en huit couleurs, du noir de jais au platine.', options: len(['Jet black', 40000], ['Dark brown', 40000], ['Burgundy', 40000], ['Honey', 40000], ['Platinum', 40000]), optionLabel: 'Colour'},
  {id: 'blonde-613', name: '613 blonde frontal', nameFr: 'Frontal blond 613', category: 'Wigs', texture: 'Straight', price: 280000, img: 'blonde-duo', alt: 'Two models wearing long 613 blonde wigs, one straight and one body wave', detail: '28 inch · 13x4 HD lace', detailFr: '28 pouces · lace HD 13x4',
    note: 'Platinum 613 blonde in bone straight or body wave. Toned to order.', noteFr: 'Blond platine 613, lisse ou body wave. Teinté sur commande.'},
  {id: 'spiral-ponytail', name: 'Spiral curl drawstring ponytail', nameFr: 'Queue de cheval spirale à cordon', category: 'Ponytails', texture: 'Curly', price: 48000, img: 'pt-spiral', alt: 'Dark brown spiral curl drawstring ponytail, front and back', detail: '16 inch · drawstring', detailFr: '16 pouces · cordon', contain: true,
    note: 'Full spiral curls with a drawstring and combs. Blends with natural or stretched hair.', noteFr: 'Des boucles en spirale avec cordon et peignes. Se marie avec les cheveux naturels ou étirés.'},
  {id: 'hollywood-waves', name: 'Hollywood waves, platinum', nameFr: 'Ondulations Hollywood, platine', category: 'Wigs', texture: 'Body wave', price: 320000, img: 'blonde-waves', alt: 'Model wearing a platinum wig styled in big Hollywood waves', detail: '20 inch · styled to order', detailFr: '20 pouces · coiffée sur commande',
    note: 'Platinum blonde, styled in big vintage Hollywood waves. Comes styled and set, ready for the event.', noteFr: 'Blond platine, coiffée en grandes ondulations Hollywood. Livrée coiffée, prête pour l\'événement.'},
  {id: 'raw-straight-bundle', name: 'Raw straight bundle', nameFr: 'Mèche brute lisse', category: 'Extensions', texture: 'Straight', price: 52000, img: 'b-straight', alt: 'Straight hair bundle with a tag', detail: 'Single donor · from 12 inch', detailFr: 'Donneuse unique · dès 12 pouces', contain: true,
    note: 'Single donor, cuticles aligned, no shedding. Three bundles make a full wig.', noteFr: 'Donneuse unique, cuticules alignées, sans perte. Trois mèches font une perruque complète.', options: len(['12 inch', 52000], ['18 inch', 65000], ['24 inch', 82000]), optionLabel: 'Length'},
  {id: 'raw-bodywave-bundle', name: 'Raw body wave bundle', nameFr: 'Mèche brute body wave', category: 'Extensions', texture: 'Body wave', price: 55000, img: 'b-bodywave', alt: 'Body wave hair bundle with a tag', detail: 'Single donor · from 12 inch', detailFr: 'Donneuse unique · dès 12 pouces', contain: true,
    note: 'Loose, glossy body wave. Can be bleached and coloured.', noteFr: 'Un body wave souple et brillant. Peut être décolorée et colorée.', options: len(['12 inch', 55000], ['18 inch', 68000], ['24 inch', 86000]), optionLabel: 'Length'},
  {id: 'raw-curly-bundle', name: 'Raw kinky curly bundle', nameFr: 'Mèche brute kinky curly', category: 'Extensions', texture: 'Curly', price: 58000, img: 'b-curly', alt: 'Kinky curly hair bundle with a tag', detail: 'Single donor · from 12 inch', detailFr: 'Donneuse unique · dès 12 pouces', contain: true,
    note: 'Tight curls that blend with natural 4A to 4C hair.', noteFr: 'Des boucles serrées qui se fondent avec les cheveux 4A à 4C.', options: len(['12 inch', 58000], ['18 inch', 70000], ['24 inch', 88000]), optionLabel: 'Length'},
]

export const TEXTURES = ['All', 'Straight', 'Body wave', 'Deep wave', 'Curly'] as const

/* Salon services for the booking page.
   visit: the client comes to the salon (or the stylist goes to her, where home service makes sense) at a set time.
   dropoff: the wig is dropped at the salon (or sent with a dispatch rider) and collected when it's ready.
   colour: on a wig (drop-off) or on natural hair (salon visit), any colour. */
export const DEPOSIT = 10000
export const HOME_SERVICE_FEE = 10000
export type ServiceMode = 'visit' | 'dropoff' | 'colour'
export type Service = {
  id: string
  name: string
  nameFr: string
  price: number
  img: string
  mode: ServiceMode
  home?: boolean
  time: string
  timeFr: string
  readyDays?: number
  about: string
  aboutFr: string
}
export const SERVICES: Service[] = [
  {id: 'frontal', name: 'Frontal install', nameFr: 'Pose de frontal', price: 25000, img: 'lace-cut', mode: 'visit', home: true, time: '2 hrs', timeFr: '2 h',
    about: 'We cut the lace, lay the hairline and style your frontal unit.', aboutFr: 'Nous coupons la lace, posons la ligne de cheveux et coiffons votre frontal.'},
  {id: 'closure', name: 'Closure install', nameFr: 'Pose de closure', price: 18000, img: 'curling', mode: 'visit', home: true, time: '1.5 hrs', timeFr: '1 h 30',
    about: 'Closure unit installed, blended and styled the way you want it.', aboutFr: 'Closure posée, fondue et coiffée comme vous le souhaitez.'},
  {id: 'braids', name: 'Knotless braids', nameFr: 'Tresses sans nœuds', price: 28000, img: 'braids', mode: 'visit', home: true, time: '5 hrs', timeFr: '5 h',
    about: 'Medium knotless braids. Braiding hair not included.', aboutFr: 'Tresses moyennes sans nœuds. Mèches à tresser non incluses.'},
  {id: 'colour', name: 'Colouring, any colour', nameFr: 'Coloration, toutes couleurs', price: 30000, img: 'ginger-bw', mode: 'colour', time: '3 hrs', timeFr: '3 h', readyDays: 3,
    about: 'Any colour you want, on a wig or on your natural hair.', aboutFr: 'La couleur de votre choix, sur une perruque ou sur vos cheveux naturels.'},
  {id: 'revamp', name: 'Wig revamp', nameFr: 'Remise à neuf de perruque', price: 15000, img: 'wig-wash', mode: 'dropoff', time: 'Ready in 2 days', timeFr: 'Prête en 2 jours', readyDays: 2,
    about: 'Wash, deep condition, re-curl or straighten, and restyle. Drop the wig off, collect it fresh.', aboutFr: 'Lavage, soin, bouclage ou lissage, et coiffage. Déposez la perruque, récupérez-la comme neuve.'},
  {id: 'making', name: 'Wig making from your bundles', nameFr: 'Confection avec vos mèches', price: 30000, img: 'bundle-rack', mode: 'dropoff', time: 'Ready in 3 days', timeFr: 'Prête en 3 jours', readyDays: 3,
    about: 'Drop off your bundles and closure or frontal. We make the unit to your head size.', aboutFr: 'Déposez vos mèches et votre closure ou frontal. Nous faisons la perruque à votre tour de tête.'},
]
/* Colour on a wig costs a little more than on natural hair. */
export const WIG_COLOUR_PRICE = 35000
export const COLOURS: [string, string][] = [
  ['99J burgundy', 'Bordeaux 99J'], ['Honey blonde', 'Blond miel'], ['Ginger', 'Cuivré'], ['613 blonde', 'Blond 613'],
  ['Ruby red', 'Rouge rubis'], ['Chocolate brown', 'Brun chocolat'], ['Jet black', 'Noir de jais'], ['Something else', 'Autre couleur'],
]
