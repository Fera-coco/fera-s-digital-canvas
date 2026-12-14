// Ola Hair Atelier, a Fera's Studio concept store. Brand, products and prices are invented for the demo.

export type Option = {label: string; price: number}
export type Product = {
  id: string
  name: string
  category: string
  price: number
  img: string
  alt: string
  note: string
  tag?: string
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {
  slug: 'ola-hair',
  name: 'Ola Hair Atelier',
  footer: 'Luxury wigs made by hand in Lekki, Lagos. Raw donor hair, HD lace, and a hairline that looks like it grew there.',
  deliveryFee: 3500,
  freeDeliveryFrom: 250000,
}

export const CATEGORIES = ['All', 'Straight', 'Curly', 'Natural', 'Braids']

export const PRODUCTS: Product[] = [
  {
    id: 'midnight-raw-straight',
    name: 'Midnight Raw Straight',
    category: 'Straight',
    price: 285000,
    img: 'raw-straight',
    alt: 'Model wearing a long jet-black straight wig',
    note: 'Single-donor raw hair on a 13x4 HD lace frontal, pre-plucked with baby hairs. Holds a curl, takes colour, and lasts for years with care.',
    tag: 'Bestseller',
    optionLabel: 'Length',
    options: [
      {label: '20 inches', price: 285000},
      {label: '24 inches', price: 345000},
      {label: '28 inches', price: 420000},
    ],
  },
  {
    id: 'burgundy-water-curl',
    name: 'Burgundy Water Curl 99J',
    category: 'Curly',
    price: 265000,
    img: 'wine-body-wave',
    alt: 'Model wearing a long burgundy curly wig',
    note: 'Wine-red 99J colour on defined water curls. 5x5 glueless closure, so you can wear it straight out of the box.',
    tag: 'New',
    optionLabel: 'Length',
    options: [
      {label: '22 inches', price: 265000},
      {label: '26 inches', price: 310000},
    ],
  },
  {
    id: 'honey-spring-curl',
    name: 'Honey Spring Curl Bob',
    category: 'Curly',
    price: 175000,
    img: 'honey-kinky-curly',
    alt: 'Model wearing a honey blonde curly bob wig',
    note: 'Bouncy honey-blonde spring curls cut into a full bob. Light enough for Lagos heat, full enough for every photo.',
    optionLabel: 'Length',
    options: [
      {label: '12 inches', price: 175000},
      {label: '14 inches', price: 195000},
    ],
  },
  {
    id: 'cloud-afro',
    name: 'Cloud Afro Unit',
    category: 'Natural',
    price: 145000,
    img: 'afro-curl',
    alt: 'Model wearing a soft natural afro wig',
    note: 'A kinky afro that matches 4B and 4C texture. Glueless, with adjustable straps and combs.',
    tag: 'Glueless',
  },
  {
    id: 'knotless-braid-wig',
    name: 'Knotless Braid Wig, 30 inches',
    category: 'Braids',
    price: 160000,
    img: 'knotless-braid',
    alt: 'Back view of long knotless braids',
    note: 'Hand-braided knotless braids on a full lace cap. No tension, no 8-hour salon chair, ready to wear.',
    optionLabel: 'Colour',
    options: [
      {label: 'Natural black', price: 160000},
      {label: 'Brown 30', price: 168000},
    ],
  },
  {
    id: 'marley-twist-wig',
    name: 'Marley Twist Wig',
    category: 'Braids',
    price: 135000,
    img: 'passion-twist',
    alt: 'Model wearing long marley twists',
    note: 'Long, soft marley twists on a breathable cap. Weighs less than you think.',
  },
  {
    id: 'silky-fringe',
    name: 'Silky Fringe Straight',
    category: 'Straight',
    price: 225000,
    img: 'silky-fringe',
    alt: 'Straight wig with a full fringe on a mannequin head',
    note: 'Sleek straight hair with a full blunt fringe. No lace to melt, no glue, on and done in two minutes.',
    optionLabel: 'Length',
    options: [
      {label: '16 inches', price: 225000},
      {label: '20 inches', price: 265000},
    ],
  },
  {
    id: 'signature-body-wave',
    name: 'Signature Body Wave, 30 inches',
    category: 'Curly',
    price: 395000,
    img: 'body-wave',
    alt: 'Model in a long black body-wave wig with a soft fringe',
    note: 'Our signature: glossy body waves with a soft fringe, on raw donor hair and HD lace. The one in the photo above.',
    tag: 'Signature',
  },
]

export const PERKS = [
  {icon: 'truck', title: 'Same day in Lagos', text: 'Order before 12pm for delivery today in Lagos. Two to four days anywhere else in Nigeria.'},
  {icon: 'scissors', title: 'Free fit consult', text: 'Send a photo of your hairline and we help you pick the right lace and length.'},
  {icon: 'card', title: 'Pay your way', text: 'Card, bank transfer or USSD at checkout. Every payment is confirmed before dispatch.'},
  {icon: 'return', title: '7-day exchange', text: 'Unworn, lace uncut, tags on. Swap for another length or texture.'},
]
