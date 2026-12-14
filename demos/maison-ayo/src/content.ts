// Maison Ayo, a Fera's Studio concept store. Brand, products and prices are invented for the demo.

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
  slug: 'maison-ayo',
  name: 'Maison Ayo',
  footer: 'Structured leather handbags, finished by hand in Lagos in small batches. Made to be carried for years, then handed down.',
  deliveryFee: 4000,
  freeDeliveryFrom: 300000,
}

export const CATEGORIES = ['All', 'Top handle', 'Shoulder', 'Crossbody', 'Clutch']

export const PRODUCTS: Product[] = [
  {
    id: 'ivory-top-handle',
    name: 'The Ivory Top Handle',
    category: 'Top handle',
    price: 385000,
    img: 'ivory-top-handle',
    alt: 'Ivory grained leather top-handle bag with gold hardware',
    note: 'Our signature shape in ivory grained calf leather, with gold-tone hardware, a detachable strap and a suede-lined interior.',
    tag: 'Signature',
  },
  {
    id: 'lagoon-top-handle',
    name: 'Lagoon Top Handle',
    category: 'Top handle',
    price: 320000,
    img: 'lagoon-top-handle',
    alt: 'Teal structured top-handle bag with a turn-lock',
    note: 'A clean, architectural top handle in lagoon teal, with a turn-lock closure that clicks shut.',
    tag: 'New',
  },
  {
    id: 'rose-quilted',
    name: 'Rosé Quilted Mini',
    category: 'Top handle',
    price: 185000,
    img: 'rose-quilted',
    alt: 'Dusty pink quilted mini bag with gold teardrop clasp',
    note: 'Diamond-quilted mini with a teardrop clasp. Fits your phone, lip gloss and keys, nothing more.',
    optionLabel: 'Colour',
    options: [
      {label: 'Rosé', price: 185000},
      {label: 'Noir', price: 185000},
    ],
  },
  {
    id: 'sunday-croc',
    name: 'Sunday Croc Flap',
    category: 'Shoulder',
    price: 245000,
    img: 'sunday-croc',
    alt: 'Yellow croc-embossed flap bag with a top handle',
    note: 'Croc-embossed leather in marigold, two compartments and a long strap for church, brunch or the office.',
  },
  {
    id: 'dove-studded',
    name: 'Dove Studded Flap',
    category: 'Shoulder',
    price: 290000,
    img: 'dove-studded',
    alt: 'Grey leather flap bag with pyramid studs and a chain strap',
    note: 'Soft dove grey with a strip of pyramid studs and a chain strap that sits on the shoulder or doubles up.',
  },
  {
    id: 'noir-doctor',
    name: 'Noir Doctor Bag',
    category: 'Top handle',
    price: 265000,
    img: 'noir-barrel',
    alt: 'Black pebbled leather doctor bag with buckled straps',
    note: 'Pebbled black leather with buckled handles. Roomy enough for a laptop sleeve and a spare pair of shoes.',
    tag: 'Bestseller',
  },
  {
    id: 'noir-cloud-pouch',
    name: 'Noir Cloud Pouch',
    category: 'Clutch',
    price: 210000,
    img: 'noir-pouch',
    alt: 'Soft black gathered leather pouch bag',
    note: 'Butter-soft gathered leather that holds its puff. Carry it as a clutch or clip on the strap.',
  },
  {
    id: 'cognac-tube',
    name: 'Cognac Tube Crossbody',
    category: 'Crossbody',
    price: 155000,
    img: 'cognac-tube',
    alt: 'Cognac leather barrel crossbody bag with a long strap',
    note: 'A small barrel bag in cognac leather with contrast stitching and an adjustable strap. Hands free all day.',
  },
]

export const PERKS = [
  {icon: 'truck', title: 'Next-day in Lagos', text: 'Delivered in 24 hours across Lagos, two to four days anywhere else in Nigeria.'},
  {icon: 'gift', title: 'Arrives gift-ready', text: 'Every bag ships in a dust bag and keepsake box. Add a handwritten note at checkout.'},
  {icon: 'card', title: 'Pay your way', text: 'Card, bank transfer or USSD. Spread it over two payments on bags above ₦250,000.'},
  {icon: 'shield', title: 'One year of care', text: 'Free stitching and hardware repairs for a year. Just bring it back.'},
]
