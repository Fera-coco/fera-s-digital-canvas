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
}

export const BRAND = {slug: 'arm-candy', name: 'arm candy', deliveryFee: 3000, freeDeliveryFrom: 60000}

export const PRODUCTS: Product[] = [
  {id: 'jelly-tote', name: 'Jelly tote', category: 'Jelly totes', price: 22000, img: 'jelly', alt: 'Jelly totes in pastel colours by a pool', tag: 'New',
    note: 'Soft, wipe-clean jelly tote with a padlock flap. Rain-proof, beach-proof, everything-proof. Pick your colour.',
    options: ['Baby blue', 'Pink', 'Yellow', 'Lilac', 'Peach', 'Lime', 'Orange', 'Mint'].map((label) => ({label, price: 22000})), optionLabel: 'Colour'},
  {id: 'strawberry-moon', name: 'Strawberry moon bag', category: 'Shoulder', price: 28000, img: 'strawberry', alt: 'Glossy pink half-moon bag next to strawberry ice cream',
    note: 'Glossy pink half-moon bag with a clip handle. Sweet, small and loud in the best way.'},
  {id: 'button-bag', name: 'The button bag', category: 'Statement', price: 32000, img: 'button-blue', alt: 'Model holding a round blue bag shaped like a button', tag: 'Statement', pos: 'top',
    note: 'A round bag shaped like a giant button, with a long loop handle. The bag people ask you about.',
    options: [{label: 'Blue', price: 32000}, {label: 'Red', price: 32000}, {label: 'Yellow', price: 32000}], optionLabel: 'Colour'},
  {id: 'cow-print', name: 'Cow print shoulder', category: 'Shoulder', price: 26500, img: 'cow-pink', alt: 'Hot pink and black cow print shoulder bag held up against the sky',
    note: 'Hot pink cow print in soft calf hair, with a gold clasp. Fits under the arm, goes with denim.'},
  {id: 'braided-handle', name: 'Braided handle bag', category: 'Soft bags', price: 30000, img: 'braided-stack', alt: 'Stack of soft bags with braided handles in pink, brown, cream, orange and black',
    note: 'Soft gathered leather-look bag with a chunky braided handle.',
    options: ['Pink', 'Brown', 'Cream', 'Orange', 'Black'].map((label) => ({label, price: 30000})), optionLabel: 'Colour'},
  {id: 'classic-leather', name: 'Classic leather top handle', category: 'Top handle', price: 45000, img: 'leather', alt: 'Red, green and black leather top handle bags with brass rings',
    note: 'Structured leather top handle with brass rings and a push lock. The one that lasts.',
    options: [{label: 'Red', price: 45000}, {label: 'Green', price: 45000}, {label: 'Black', price: 45000}], optionLabel: 'Colour'},
  {id: 'snake-mini', name: 'Snake print mini tote', category: 'Top handle', price: 35000, img: 'snake', alt: 'Model with snake print mini totes in pink, brown and white floating around her',
    note: 'Boxy mini tote in snake print with gold feet.',
    options: [{label: 'Pink', price: 35000}, {label: 'Brown', price: 35000}, {label: 'White', price: 35000}], optionLabel: 'Colour'},
  {id: 'croc-mini', name: 'Croc mini top handle', category: 'Minis', price: 18500, img: 'hero-minis', alt: 'Smiling model wearing a jacket covered in colourful croc mini bags', pos: 'center 30%', tag: 'Bestseller',
    note: 'Tiny croc-effect top handle, big enough for your phone and lip gloss. Wear one, wear five.',
    options: ['Hot pink', 'Orange', 'Blue', 'Green'].map((label) => ({label, price: 18500})), optionLabel: 'Colour'},
  {id: 'padlock-tote', name: 'Pastel padlock tote', category: 'Top handle', price: 38000, img: 'pastel-stack', alt: 'Model holding a stack of pastel padlock totes', pos: 'center 20%',
    note: 'Smooth pastel tote with a padlock. Fits a laptop, still looks cute.',
    options: ['Pink', 'Mint', 'Yellow', 'Lilac'].map((label) => ({label, price: 38000})), optionLabel: 'Colour'},
  {id: 'sky-top-handle', name: 'Sky top handle', category: 'Top handle', price: 30000, img: 'blue-nails', alt: 'Hand with long blue nails holding a sky blue top handle bag',
    note: 'Sky blue top handle with a soft rounded body.'},
]
export const CATS: {name: Cat; img: string}[] = [
  {name: 'Minis', img: 'hero-minis'}, {name: 'Jelly totes', img: 'jelly'}, {name: 'Shoulder', img: 'cow-pink'},
  {name: 'Top handle', img: 'leather'}, {name: 'Statement', img: 'button-pose'}, {name: 'Soft bags', img: 'braided-stack'},
]
export const SPOTLIGHT = ['jelly-tote', 'strawberry-moon', 'button-bag', 'cow-print', 'braided-handle']
