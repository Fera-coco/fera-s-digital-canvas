// 99J demo store by Fera's Studio. Brand, products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Product = {
  id: string
  name: string
  category: 'Wigs' | 'Bundles' | 'Ponytails'
  texture: 'Straight' | 'Body wave' | 'Deep wave' | 'Curly'
  price: number
  img: string
  alt: string
  note: string
  detail: string
  tag?: string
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

const len = (...pairs: [string, number][]) => pairs.map(([label, price]) => ({label, price}))

export const PRODUCTS: Product[] = [
  {id: 'curtain-bang-unit', name: 'Curtain bang body wave', category: 'Wigs', texture: 'Body wave', price: 210000, img: 'bang', alt: 'Body wave wig with curtain bangs on a glossy mannequin', detail: '22 inch · ready to wear', tag: 'Bestseller',
    note: 'Soft curtain bangs over loose body wave. Glueless cap with an elastic band, so you can wear it straight out of the box.', options: len(['20 inch', 195000], ['22 inch', 210000], ['26 inch', 240000]), optionLabel: 'Length'},
  {id: '13x4-straight', name: '13x4 bone straight', category: 'Wigs', texture: 'Straight', price: 235000, img: 'lace-st', alt: 'Straight lace frontal wig on a wig stand', detail: '24 inch · 200% density',
    note: 'HD lace frontal, pre-plucked hairline and bleached knots. Bone straight from root to tip.', options: len(['20 inch', 205000], ['24 inch', 235000], ['28 inch', 275000]), optionLabel: 'Length'},
  {id: '13x6-straight-30', name: '13x6 straight, 30 inch', category: 'Wigs', texture: 'Straight', price: 330000, img: 'pinkroom', alt: 'Long straight wig on a mannequin in a pink room', detail: '30 inch · 250% density', tag: 'New',
    note: 'Our longest and fullest unit. Deep 13x6 parting space so you can part it anywhere.'},
  {id: 'body-wave-frontal', name: '13x4 body wave', category: 'Wigs', texture: 'Body wave', price: 245000, img: 'lace-bw', alt: 'Body wave lace frontal wig on a stand', detail: '24 inch · HD lace',
    note: 'Big, bouncy body wave that holds its pattern after washing. HD lace that melts on every skin tone.', options: len(['20 inch', 215000], ['24 inch', 245000], ['28 inch', 285000]), optionLabel: 'Length'},
  {id: 'deep-wave', name: 'Deep wave frontal', category: 'Wigs', texture: 'Deep wave', price: 255000, img: 'deep', alt: 'Deep wave lace wig on a mannequin', detail: '24 inch · 13x4 lace',
    note: 'Defined deep wave curls with a natural hairline. Wet it and the waves come back.', options: len(['20 inch', 225000], ['24 inch', 255000], ['28 inch', 295000]), optionLabel: 'Length'},
  {id: 'curtain-bob', name: 'Curtain bob', category: 'Wigs', texture: 'Straight', price: 120000, img: 'bob', alt: 'Short curtain bang bob wig on a mannequin', detail: '12 inch · glueless',
    note: 'A bob with soft curtain bangs and a bevelled end. Light, cool and easy for everyday.', options: len(['10 inch', 110000], ['12 inch', 120000], ['14 inch', 135000]), optionLabel: 'Length'},
  {id: 'honey-curl', name: 'Honey curl, custom colour', category: 'Wigs', texture: 'Curly', price: 230000, img: 'honey', alt: 'Honey blonde curly wig on a mannequin', detail: '14 inch · coloured to order',
    note: 'Coloured to order in honey, 99J, copper or ginger. Ready in 5 working days.', options: len(['Honey', 230000], ['99J burgundy', 230000], ['Copper', 230000]), optionLabel: 'Colour'},
  {id: 'raw-straight-bundle', name: 'Raw straight bundle', category: 'Bundles', texture: 'Straight', price: 65000, img: 'b-straight', alt: 'Straight hair bundle with a tag', detail: 'Single bundle',
    note: 'Single donor, cuticles aligned, no shedding. Three bundles make a full wig.', options: len(['16 inch', 52000], ['20 inch', 65000], ['24 inch', 82000]), optionLabel: 'Length'},
  {id: 'raw-bodywave-bundle', name: 'Raw body wave bundle', category: 'Bundles', texture: 'Body wave', price: 68000, img: 'b-bodywave', alt: 'Body wave hair bundle with a tag', detail: 'Single bundle',
    note: 'Loose, glossy body wave. Can be bleached and coloured.', options: len(['16 inch', 55000], ['20 inch', 68000], ['24 inch', 85000]), optionLabel: 'Length'},
  {id: 'raw-curly-bundle', name: 'Raw kinky curly bundle', category: 'Bundles', texture: 'Curly', price: 70000, img: 'b-curly', alt: 'Kinky curly hair bundle with a tag', detail: 'Single bundle',
    note: 'Tight curls that blend with natural 4A to 4C hair.', options: len(['16 inch', 58000], ['20 inch', 70000], ['24 inch', 88000]), optionLabel: 'Length'},
  {id: 'kinky-straight-ponytail', name: 'Kinky straight ponytail', category: 'Ponytails', texture: 'Straight', price: 42000, img: 'pt-straight', alt: 'Kinky straight drawstring ponytail', detail: '22 inch · drawstring', contain: true,
    note: 'Drawstring ponytail with combs. On in two minutes, blends with relaxed or silk-pressed hair.'},
  {id: 'kinky-curly-ponytail', name: 'Kinky curly ponytail', category: 'Ponytails', texture: 'Curly', price: 45000, img: 'pt-curly', alt: 'Kinky curly drawstring ponytail', detail: '22 inch · drawstring', contain: true,
    note: 'Full kinky curly ponytail with a drawstring and two combs.'},
]

export const TEXTURES = ['All', 'Straight', 'Body wave', 'Deep wave', 'Curly'] as const
