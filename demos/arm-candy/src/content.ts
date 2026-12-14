// arm candy demo store by Fera's Studio. Photos are for display only; products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Cat = 'Minis' | 'Jelly totes' | 'Shoulder' | 'Top handle' | 'Statement' | 'Soft bags'
export type Product = {
  id: string
  name: string
  category: Cat
  price: number
  was?: number
  img: string
  alt: string
  note: string
  tag?: string
  pos?: string
  options?: Option[]
  optionLabel?: string
  size: string
  sizeClass: SizeClass
  fits: [string, boolean][]
  stock?: number
}
export type SizeClass = 'Mini' | 'Everyday' | 'Fits laptop'

export const BRAND = {slug: 'arm-candy', name: 'arm candy', deliveryFee: 3000, freeDeliveryFrom: 60000}

export const PRODUCTS: Product[] = [
  {id: 'jelly-tote', name: 'Jelly tote', category: 'Jelly totes', price: 19500, img: 'jelly', alt: 'Jelly totes in pastel colours by a pool', tag: 'New',
    note: 'Soft, wipe-clean jelly tote with a padlock flap. Rain-proof, beach-proof, everything-proof. Pick your colour.',
    options: ['Baby blue', 'Pink', 'Yellow', 'Lilac', 'Peach', 'Lime', 'Orange', 'Mint'].map((label) => ({label, price: 19500})), optionLabel: 'Colour', size: '38 × 22 × 14 cm', sizeClass: 'Fits laptop', fits: [['13 to 14 inch laptop', true], ['Water bottle', true], ['Makeup bag and wallet', true], ['Gym shoes', false]]},
  {id: 'strawberry-moon', name: 'Strawberry moon bag', category: 'Shoulder', price: 28000, img: 'strawberry', alt: 'Glossy pink half-moon bag next to strawberry ice cream',
    note: 'Glossy pink half-moon bag with a clip handle. Sweet, small and loud in the best way.', size: '22 × 14 × 6 cm', sizeClass: 'Mini', fits: [['Big phone (Pro Max)', true], ['Lip gloss and powder', true], ['Keys and card holder', true], ['Big wallet', false]], stock: 3},
  {id: 'button-bag', name: 'The button bag', category: 'Statement', price: 32000, img: 'button-blue', alt: 'Model holding a round blue bag shaped like a button', tag: 'Statement', pos: 'top',
    note: 'A round bag shaped like a giant button, with a long loop handle. The bag people ask you about.',
    options: [{label: 'Blue', price: 32000}, {label: 'Red', price: 32000}, {label: 'Yellow', price: 32000}], optionLabel: 'Colour', size: '26 cm round × 7 cm', sizeClass: 'Everyday', fits: [['Big phone and power bank', true], ['Wallet and keys', true], ['Makeup bag', true], ['Laptop', false]], stock: 2},
  {id: 'cow-print', name: 'Cow print shoulder', category: 'Shoulder', price: 26500, img: 'cow-pink', alt: 'Hot pink and black cow print shoulder bag held up against the sky',
    note: 'Hot pink cow print in soft calf hair, with a gold clasp. Fits under the arm, goes with denim.', size: '28 × 16 × 7 cm', sizeClass: 'Everyday', fits: [['Big phone and power bank', true], ['Wallet and keys', true], ['Makeup bag', true], ['Laptop', false]], stock: 0},
  {id: 'braided-handle', name: 'Braided handle bag', category: 'Soft bags', price: 30000, img: 'braided-stack', alt: 'Stack of soft bags with braided handles in pink, brown, cream, orange and black',
    note: 'Soft gathered leather-look bag with a chunky braided handle.',
    options: ['Pink', 'Brown', 'Cream', 'Orange', 'Black'].map((label) => ({label, price: 30000})), optionLabel: 'Colour', size: '30 × 20 × 12 cm', sizeClass: 'Everyday', fits: [['Big phone and power bank', true], ['Wallet and keys', true], ['Makeup bag', true], ['Laptop', false]]},
  {id: 'classic-leather', name: 'Classic leather top handle', category: 'Top handle', price: 45000, img: 'leather', alt: 'Red, green and black leather top handle bags with brass rings',
    note: 'Structured leather top handle with brass rings and a push lock. The one that lasts.',
    options: [{label: 'Red', price: 45000}, {label: 'Green', price: 45000}, {label: 'Black', price: 45000}], optionLabel: 'Colour', size: '32 × 20 × 13 cm', sizeClass: 'Everyday', fits: [['Big phone and power bank', true], ['Wallet and keys', true], ['Makeup bag', true], ['Laptop', false]]},
  {id: 'snake-mini', name: 'Snake print mini tote', category: 'Top handle', price: 35000, img: 'snake', alt: 'Model with snake print mini totes in pink, brown and white floating around her',
    note: 'Boxy mini tote in snake print with gold feet.',
    options: [{label: 'Pink', price: 35000}, {label: 'Brown', price: 35000}, {label: 'White', price: 35000}], optionLabel: 'Colour', size: '20 × 18 × 9 cm', sizeClass: 'Mini', fits: [['Big phone (Pro Max)', true], ['Lip gloss and powder', true], ['Keys and card holder', true], ['Big wallet', false]], stock: 2},
  {id: 'croc-mini', name: 'Croc mini top handle', category: 'Minis', price: 18500, img: 'hero-minis', alt: 'Smiling model wearing a jacket covered in colourful croc mini bags', pos: 'center 30%', tag: 'Bestseller',
    note: 'Tiny croc-effect top handle, big enough for your phone and lip gloss. Wear one, wear five.',
    options: ['Hot pink', 'Orange', 'Blue', 'Green'].map((label) => ({label, price: 18500})), optionLabel: 'Colour', size: '18 × 13 × 7 cm', sizeClass: 'Mini', fits: [['Big phone (Pro Max)', true], ['Lip gloss and powder', true], ['Keys and card holder', true], ['Big wallet', false]]},
  {id: 'padlock-tote', name: 'Pastel padlock tote', category: 'Top handle', price: 38000, img: 'pastel-stack', alt: 'Model holding a stack of pastel padlock totes', pos: 'center 20%',
    note: 'Smooth pastel tote with a padlock. Fits a laptop, still looks cute.',
    options: ['Pink', 'Mint', 'Yellow', 'Lilac'].map((label) => ({label, price: 38000})), optionLabel: 'Colour', size: '36 × 26 × 15 cm', sizeClass: 'Fits laptop', fits: [['13 to 14 inch laptop', true], ['Water bottle', true], ['Makeup bag and wallet', true], ['Gym shoes', false]]},
  {id: 'sky-top-handle', name: 'Sky top handle', category: 'Top handle', price: 30000, img: 'blue-nails', alt: 'Hand with long blue nails holding a sky blue top handle bag',
    note: 'Sky blue top handle with a soft rounded body.', size: '27 × 18 × 10 cm', sizeClass: 'Everyday', fits: [['Big phone and power bank', true], ['Wallet and keys', true], ['Makeup bag', true], ['Laptop', false]], stock: 0},
]
export const CATS: {name: Cat; img: string}[] = [
  {name: 'Minis', img: 'hero-minis'}, {name: 'Jelly totes', img: 'jelly'}, {name: 'Shoulder', img: 'cow-pink'},
  {name: 'Top handle', img: 'leather'}, {name: 'Statement', img: 'button-pose'}, {name: 'Soft bags', img: 'braided-stack'},
]
export const SPOTLIGHT = ['jelly-tote', 'strawberry-moon', 'button-bag', 'cow-print', 'braided-handle']
export const SIZES: SizeClass[] = ['Mini', 'Everyday', 'Fits laptop']
export const BUDGETS = [
  {label: 'Under ₦20k', min: 0, max: 19999},
  {label: '₦20k to ₦35k', min: 20000, max: 35000},
  {label: '₦35k and up', min: 35001, max: Infinity},
] as const
export const GIFT_WRAP = 2000
