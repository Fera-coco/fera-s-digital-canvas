// Honey & Oven, a Fera's Studio concept store. Brand, products and prices are invented for the demo.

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
  slug: 'honey-oven',
  name: 'Honey & Oven',
  footer: 'Celebration cakes and fresh pastries from our kitchen in Lekki. Cakes baked to order, pastries out of the oven every morning.',
  deliveryFee: 3000,
  freeDeliveryFrom: 80000,
}

export const CATEGORIES = ['All', 'Cakes', 'Cupcakes', 'Pastries']

const cake = (a: number, b: number, c?: number) => [
  {label: '6 inch, serves 10', price: a},
  {label: '8 inch, serves 20', price: b},
  ...(c ? [{label: '10 inch, serves 35', price: c}] : []),
]

export const PRODUCTS: Product[] = [
  {
    id: 'strawberry-funfetti-drip',
    name: 'Strawberry Funfetti Drip',
    category: 'Cakes',
    price: 38000,
    img: 'pink-drip',
    alt: 'Tall vanilla cake with pink drip, sprinkles and cherries on a pink stand',
    note: 'Vanilla funfetti sponge, strawberry buttercream and a pink drip, finished with cherries. Baked to order, so give us 48 hours.',
    tag: 'Pre-order',
    optionLabel: 'Size',
    options: cake(38000, 55000, 78000),
  },
  {
    id: 'vanilla-ganache',
    name: 'Vanilla Bean & Ganache',
    category: 'Cakes',
    price: 42000,
    img: 'chocolate-drip',
    alt: 'White frosted cake with a thick dark chocolate drip and shavings',
    note: 'Madagascar vanilla sponge with Swiss meringue buttercream and a dark chocolate ganache drip. Our most-ordered birthday cake.',
    tag: 'Bestseller',
    optionLabel: 'Size',
    options: cake(42000, 60000, 85000),
  },
  {
    id: 'macaron-crown',
    name: 'Macaron Crown Cake',
    category: 'Cakes',
    price: 55000,
    img: 'macaron-tower',
    alt: 'Pink striped cake with white drip crowned with macarons',
    note: 'Striped pink buttercream, a white chocolate drip and a crown of hand-made macarons. Made for the photo.',
    optionLabel: 'Size',
    options: cake(55000, 75000),
  },
  {
    id: 'black-forest',
    name: 'Black Forest Naked Cake',
    category: 'Cakes',
    price: 65000,
    img: 'black-forest',
    alt: 'Three-layer chocolate naked cake with cream and cherries',
    note: 'Three layers of chocolate sponge, whipped cream and cherry compote, with ganache poured over the top.',
    optionLabel: 'Size',
    options: [
      {label: '8 inch, serves 20', price: 65000},
      {label: '10 inch, serves 35', price: 90000},
    ],
  },
  {
    id: 'sprinkle-cupcakes',
    name: 'Sprinkle Cupcakes',
    category: 'Cupcakes',
    price: 12000,
    img: 'cupcakes',
    alt: 'Cupcakes with mint frosting rolled in rainbow sprinkles',
    note: 'Vanilla cupcakes with mint buttercream rolled in rainbow sprinkles. Ask for your party colours.',
    optionLabel: 'Box',
    options: [
      {label: 'Box of 6', price: 12000},
      {label: 'Box of 12', price: 22000},
    ],
  },
  {
    id: 'beef-meat-pies',
    name: 'Beef Meat Pies',
    category: 'Pastries',
    price: 9000,
    img: 'meat-pies',
    alt: 'Golden meat pies on a wooden board, one cut open',
    note: 'Buttery shortcrust filled with minced beef, potato and carrot. Baked every morning.',
    tag: 'Baked daily',
    optionLabel: 'Box',
    options: [
      {label: 'Box of 6', price: 9000},
      {label: 'Box of 12', price: 17000},
    ],
  },
  {
    id: 'cinnamon-swirls',
    name: 'Cinnamon Sugar Swirls',
    category: 'Pastries',
    price: 9500,
    img: 'cinnamon-swirls',
    alt: 'Cinnamon sugar pastry swirls in paper cases',
    note: 'Soft, buttery swirls rolled in cinnamon sugar. Box of 6, best warm.',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'Pastries',
    price: 10000,
    img: 'pain-au-chocolat',
    alt: 'Tray of golden pain au chocolat',
    note: 'Laminated by hand over two days, with two bars of dark chocolate in each. Box of 4.',
  },
]

export const PERKS = [
  {icon: 'clock', title: 'Cakes need 48 hours', text: 'Every cake is baked to order. Order two days ahead, or message us about rush slots.'},
  {icon: 'truck', title: 'Same-day pastries', text: 'Order pastries before 12pm for dispatch the same day anywhere in Lagos.'},
  {icon: 'gift', title: 'Free cake message', text: 'Add a name or message at checkout, piped on for free.'},
  {icon: 'card', title: 'Pay your way', text: 'Card, bank transfer or USSD. Your order is confirmed the moment payment lands.'},
]
