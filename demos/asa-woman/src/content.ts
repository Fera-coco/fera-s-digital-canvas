// Àṣà Woman, a Fera's Studio concept store. Brand, products and prices are invented for the demo.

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
  slug: 'asa-woman',
  name: 'Àṣà Woman',
  footer: 'Clothes for women who run things. Designed in Yaba, sewn in Lagos, in sizes UK 8 to 20.',
  deliveryFee: 3500,
  freeDeliveryFrom: 150000,
}

export const CATEGORIES = ['All', 'Dresses', 'Tops', 'Sets', 'Occasion']

const sizes = (price: number) => ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18', 'UK 20'].map((label) => ({label, price}))

export const PRODUCTS: Product[] = [
  {
    id: 'baroque-wrap-shirt',
    name: 'Baroque Wrap Shirt',
    category: 'Tops',
    price: 48500,
    img: 'baroque-shirt',
    alt: 'Model in a black and gold baroque print shirt tied at the waist, with a denim skirt',
    note: 'Black satin with a gold baroque print, wide cuffs and a tie front. Wear it open over a slip or knotted with denim.',
    tag: 'New in',
    optionLabel: 'UK size',
    options: sizes(48500),
  },
  {
    id: 'adire-flutter-dress',
    name: 'Adire Flutter Dress',
    category: 'Dresses',
    price: 62000,
    img: 'adire-flutter-dress',
    alt: 'Back view of a woman walking in a blue adire print dress with flutter sleeves',
    note: 'Hand-dyed cotton adire from Abeokuta, cut into a knee-length dress with flutter sleeves and a ruffled hem.',
    optionLabel: 'UK size',
    options: sizes(62000),
  },
  {
    id: 'ember-stripe-maxi',
    name: 'Ember Stripe Pleated Maxi',
    category: 'Dresses',
    price: 78000,
    img: 'ember-stripe-maxi',
    alt: 'Model in an orange and brown striped top with a pleated orange maxi skirt',
    note: 'Bold ember stripes on top, knife pleats below. Light, swishy and made for long Lagos days.',
    optionLabel: 'UK size',
    options: sizes(78000),
  },
  {
    id: 'midnight-satin-slip',
    name: 'Midnight Satin Slip',
    category: 'Dresses',
    price: 45000,
    img: 'midnight-slip',
    alt: 'Model in a black satin midi slip dress standing in front of a car',
    note: 'Bias-cut satin with thin straps and a midi hem. Dinner, date or dancing, then again next week.',
    tag: 'Bestseller',
    optionLabel: 'UK size',
    options: sizes(45000),
  },
  {
    id: 'boardroom-set',
    name: 'Boardroom Shirt & Trouser Set',
    category: 'Sets',
    price: 85000,
    img: 'boardroom-set',
    alt: 'Model in a crisp white shirt, tie and black wide-leg trousers',
    note: 'An oversized poplin shirt with high-waisted wide-leg trousers. Sold as a set, styled with or without the tie.',
    optionLabel: 'UK size',
    options: sizes(85000),
  },
  {
    id: 'off-shoulder-gown',
    name: 'Off-Shoulder Slit Gown',
    category: 'Occasion',
    price: 95000,
    img: 'off-shoulder-gown',
    alt: 'Model in a black off-shoulder gown with a high leg slit, seated outdoors at night',
    note: 'Stretch crepe with a structured off-shoulder neckline and a high slit. Floor length on most heights.',
    optionLabel: 'UK size',
    options: sizes(95000),
  },
  {
    id: 'ribbed-knit-midi',
    name: 'Ribbed Knit Midi',
    category: 'Dresses',
    price: 39500,
    img: 'knit-bodycon',
    alt: 'Model in a fitted black ribbed knit midi dress',
    note: 'A fitted ribbed knit with short sleeves and a scoop neck. Holds you in without squeezing.',
    optionLabel: 'UK size',
    options: sizes(39500),
  },
  {
    id: 'owambe-lace-set',
    name: 'Owambe Lace Set with Gele',
    category: 'Occasion',
    price: 135000,
    img: 'owambe-lace',
    alt: 'Woman in a magenta lace blouse and wrapper with a gold gele',
    note: 'Beaded lace blouse and wrapper with a matching gele, sewn to your measurements in two weeks.',
    tag: 'Made to measure',
    optionLabel: 'Fit',
    options: [
      {label: 'Standard size', price: 135000},
      {label: 'Made to my measurements', price: 155000},
    ],
  },
]

export const PERKS = [
  {icon: 'truck', title: 'Same day in Lagos', text: 'Order before 12pm for delivery today in Lagos. Two to four days anywhere else in Nigeria.'},
  {icon: 'ruler', title: 'Made to measure', text: 'Occasion pieces can be sewn to your measurements. Send them at checkout.'},
  {icon: 'return', title: 'Easy exchanges', text: 'Wrong size? Swap it within 7 days, unworn with tags on.'},
  {icon: 'card', title: 'Pay your way', text: 'Card, bank transfer or USSD. Every payment is confirmed before dispatch.'},
]
