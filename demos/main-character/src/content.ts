// Main Character demo store by Fera's Studio. Products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Product = {
  id: string
  name: string
  category: 'Sets' | 'Dresses' | 'Black dress edit'
  price: number
  was?: number
  img: string
  alt: string
  note: string
  tag?: string
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {slug: 'main-character', name: 'Main Character', deliveryFee: 3000, freeDeliveryFrom: 70000}

const sizes = (price: number) => ['6', '8', '10', '12', '14', '16', '18', '20'].map((s) => ({label: `UK ${s}`, price}))

export const PRODUCTS: Product[] = [
  {id: 'sunset-satin', name: 'Sunset satin set', category: 'Sets', price: 48000, img: 'ombre', alt: 'Model in an orange to purple ombre satin top and flared trousers', tag: 'New',
    note: 'Draped satin top and flared trousers in an orange to purple fade. Statement on its own.', options: sizes(48000), optionLabel: 'Size'},
  {id: 'print-set', name: 'Abstract print set', category: 'Sets', price: 38000, img: 'print', alt: 'Model in a colourful printed shirt and shorts set',
    note: 'Bold print shirt and matching shorts. Brunch, beach, birthday trip.', options: sizes(38000), optionLabel: 'Size'},
  {id: 'halter-maxi', name: 'Halter and maxi set', category: 'Sets', price: 35500, img: 'green', alt: 'Model in a green halter top and maxi skirt',
    note: 'Ribbed halter top with sleeves and a fitted maxi skirt. Soft stretch.', options: sizes(35500), optionLabel: 'Size'},
  {id: 'tie-neck-look', name: 'Tie neck blouse and trousers', category: 'Sets', price: 54500, img: 'purple', alt: 'Model in a purple tie neck blouse and teal wide trousers', tag: 'The look',
    note: 'Purple tie neck blouse with teal piped wide-leg trousers. Sold together.', options: sizes(54500), optionLabel: 'Size'},
  {id: 'bell-maxi', name: 'Bell sleeve maxi', category: 'Dresses', price: 45000, img: 'bell', alt: 'Model in a black bell sleeve maxi dress',
    note: 'Fitted mock-neck maxi with dramatic bell cuffs. Owambe-ready.', options: sizes(45000), optionLabel: 'Size'},
  {id: 'ruffle-mini', name: 'Ruffle mini dress', category: 'Dresses', price: 32000, img: 'ruffle-mini', alt: 'Model in a black long sleeve ruffle mini dress',
    note: 'Long sleeves, ruched waist and a tiered ruffle skirt. Birthday dinner dress.', options: sizes(32000), optionLabel: 'Size'},
  {id: 'bow-mermaid', name: 'Bow neck mermaid', category: 'Black dress edit', price: 42000, img: 'bow', alt: 'Black mermaid dress with a white bow at the neck',
    note: 'Bodycon mermaid dress with white piping and a bow. Wedding guest favourite.', options: sizes(42000), optionLabel: 'Size'},
  {id: 'one-shoulder', name: 'One shoulder ruffle', category: 'Black dress edit', price: 36500, img: 'oneshoulder', alt: 'Black one shoulder dress with ruffles',
    note: 'One shoulder with a cascading ruffle and a flared hem.', options: sizes(36500), optionLabel: 'Size'},
  {id: 'offshoulder-midi', name: 'Off shoulder midi', category: 'Black dress edit', price: 34000, img: 'offshoulder', alt: 'Black off shoulder ruched midi dress',
    note: 'Ruched midi with a structured off-shoulder neckline and a rosette.', options: sizes(34000), optionLabel: 'Size'},
  {id: 'ruffle-slip', name: 'Ruffle slip dress', category: 'Black dress edit', price: 24000, was: 30000, img: 'slip', alt: 'Black slip dress with diagonal ruffles', tag: '-20%',
    note: 'Thin straps and diagonal ruffles. Easy, cute, on sale.', options: sizes(24000), optionLabel: 'Size'},
]
export const CATS = ['All', 'Sets', 'Dresses', 'Black dress edit'] as const
