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
  {id: 'curtain-bang-unit', name: 'Curtain bang body wave', category: 'Wigs', texture: 'Body wave', price: 210000, img: 'bang-bw', alt: 'Long body wave wig with curtain bangs on a mannequin', detail: '24 inch · glueless', tag: 'Bestseller',
    note: 'Soft curtain bangs over long, bouncy body wave. Glueless cap with an elastic band, ready to wear out of the box.', options: len(['20 inch', 195000], ['24 inch', 210000], ['28 inch', 240000]), optionLabel: 'Length'},
  {id: 'loose-deep-wave', name: 'Loose deep wave frontal', category: 'Wigs', texture: 'Deep wave', price: 255000, img: 'loose-deep', alt: 'Full loose deep wave wig on a mannequin', detail: '22 inch · 13x4 HD lace',
    note: 'Big, glossy loose deep waves with a pre-plucked hairline. Wet it and the pattern comes back.', options: len(['18 inch', 225000], ['22 inch', 255000], ['26 inch', 290000]), optionLabel: 'Length'},
  {id: 'honey-highlights', name: 'Honey highlight body wave', category: 'Wigs', texture: 'Body wave', price: 245000, img: 'highlight-bw', alt: 'Body wave wig with honey highlights held up on a wig cap', detail: '26 inch · 13x4 HD lace', tag: 'New',
    note: 'Dark roots with honey highlights through long body wave. Coloured by hand, every unit.', options: len(['22 inch', 225000], ['26 inch', 245000], ['30 inch', 285000]), optionLabel: 'Length'},
  {id: 'sleek-bob', name: 'Sleek bob, jet black', category: 'Wigs', texture: 'Straight', price: 120000, img: 'sleek-bob', alt: 'Jet black middle part bob wig on a mannequin', detail: '12 inch · 5x5 HD lace',
    note: 'Middle part, blunt ends, bone straight. The bob that goes with everything.', options: len(['10 inch', 110000], ['12 inch', 120000], ['14 inch', 135000]), optionLabel: 'Length'},
  {id: 'burgundy-bob', name: '99J burgundy layered bob', category: 'Wigs', texture: 'Straight', price: 145000, img: 'burgundy-bob', alt: 'Burgundy layered bob wig on a mannequin', detail: '14 inch · coloured to order',
    note: 'Deep 99J burgundy with soft face-framing layers. Coloured to order, ready in 5 working days.'},
  {id: 'pixie-curl', name: 'Pixie curl unit', category: 'Wigs', texture: 'Curly', price: 165000, img: 'pixie-curl', alt: 'Full curly wig with a side part on a mannequin', detail: '18 inch · 5x5 HD lace',
    note: 'Full, springy curls with a side part. Blends beautifully with 4A to 4C edges.', options: len(['16 inch', 150000], ['18 inch', 165000], ['22 inch', 190000]), optionLabel: 'Length'},
  {id: 'blonde-613', name: '613 blonde frontal', category: 'Wigs', texture: 'Straight', price: 280000, img: 'blonde-duo', alt: 'Two models wearing long 613 blonde wigs, one straight and one body wave', detail: '28 inch · 13x4 HD lace',
    note: 'Platinum 613 blonde in bone straight or body wave. Toned to order.', options: len(['Bone straight', 280000], ['Body wave', 290000]), optionLabel: 'Texture'},
  {id: 'hollywood-waves', name: 'Hollywood waves, platinum', category: 'Wigs', texture: 'Body wave', price: 320000, img: 'blonde-waves', alt: 'Model wearing a platinum wig styled in big Hollywood waves', detail: '20 inch · styled to order',
    note: 'Platinum blonde, styled in big vintage Hollywood waves. Comes styled and set, ready for the event.'},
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
