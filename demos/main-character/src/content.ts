// Main Character demo store by Fera's Studio. Products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Category = 'Dresses' | 'Tops' | 'Sets' | 'Adire edit'
export type Product = {
  id: string
  name: string
  category: Category
  price: number
  was?: number
  img: string
  alt: string
  note: string
  tag?: string
  stars?: number
  colours?: string[]
  inStock: string[]
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {slug: 'main-character', name: 'Main Character', deliveryFee: 3000, freeDeliveryFrom: 70000}

export const SIZES = ['6', '8', '10', '12', '14', '16', '18', '20']
const sizes = (price: number) => SIZES.map((s) => ({label: `UK ${s}`, price}))
const ALL = SIZES
const colours = (price: number, list: string[]) => list.map((c) => ({label: c, price}))

export const PRODUCTS: Product[] = [
  {id: 'red-corset-top', name: 'Red tweed corset top', category: 'Tops', price: 22000, img: 'red-corset', alt: 'Woman in a red strapless tweed corset top with gold buttons and wide leg jeans', tag: 'Bestseller', stars: 214, inStock: ['6', '8', '10', '12', '14'],
    note: 'Strapless tweed corset top with gold buttons and a curved hem. Wear it with jeans or a skirt.', options: sizes(22000), optionLabel: 'Size'},
  {id: 'wide-jeans', name: 'Washed wide leg jeans', category: 'Tops', price: 26000, img: 'red-corset', alt: 'Washed grey wide leg ripped jeans', stars: 98, inStock: ALL,
    note: 'Baggy wide leg jeans in washed grey with ripped knees. Sits on the hips.', options: sizes(26000), optionLabel: 'Size'},
  {id: 'satin-halter', name: 'Satin cowl halter', category: 'Tops', price: 18500, img: 'halters', alt: 'Three satin cowl neck halter tops in yellow, white and black', tag: 'New', stars: 129, colours: ['#f1e27a', '#f7f5ef', '#0b0b0b'], inStock: ['8', '10', '12', '14', '16'],
    note: 'Silky satin halter with a soft cowl neck and an open back. Comes in butter yellow, ivory and black.', options: colours(18500, ['Butter yellow', 'Ivory', 'Black']), optionLabel: 'Colour'},
  {id: 'plaid-top', name: 'Plaid ruffle top', category: 'Tops', price: 16000, img: 'plaid', alt: 'Black and grey plaid top with ruffle neckline and asymmetric hem', tag: 'New', stars: 92, inStock: ['6', '8', '10', '12'],
    note: 'Fitted plaid top with a ruffle neckline and a sheer asymmetric hem.', options: sizes(16000), optionLabel: 'Size'},
  {id: 'bubble-dress', name: 'Tie waist bubble dress', category: 'Dresses', price: 27500, img: 'brown-bow', alt: 'Brown strapless dress with a tie waist and tiered skirt', stars: 176, colours: ['#6b5638'], inStock: ['6', '8', '10', '12', '14', '16'],
    note: 'Strapless textured dress with a frilled neckline, a tie waist and a full two-tier skirt.', options: sizes(27500), optionLabel: 'Size'},
  {id: 'tweed-dress', name: 'Tweed collar dress', category: 'Dresses', price: 29000, img: 'tweed', alt: 'Red tweed pinafore dress with a white collared shirt underneath', stars: 143, colours: ['#9b1c22'], inStock: ['8', '10', '12', '14', '16', '18'],
    note: 'Red tweed pinafore with pearl buttons over a white collared shirt with puff sleeves. One piece.', options: sizes(29000), optionLabel: 'Size'},
  {id: 'starfish-dress', name: 'Starfish halter dress', category: 'Dresses', price: 24000, img: 'starfish', alt: 'White ribbed halter mini dress with a gold starfish brooch', tag: 'New', stars: 71, colours: ['#f7f5ef'], inStock: ['6', '8', '10', '12'],
    note: 'White ribbed halter mini with a gold starfish detail and a two-tier skirt.', options: sizes(24000), optionLabel: 'Size'},
  {id: 'corset-mini', name: 'Corset mini dress', category: 'Dresses', price: 34000, img: 'white-corset', alt: 'Woman in an ivory satin plunge corset mini dress', stars: 88, colours: ['#efe6d6'], inStock: ['8', '10', '12', '14'],
    note: 'Ivory satin mini with a deep V, a boned corset waist and a flippy hem. Dinner and birthday dress.', options: sizes(34000), optionLabel: 'Size'},
  {id: 'zigzag-mini', name: 'Zigzag lace-up mini', category: 'Dresses', price: 26000, img: 'zigzag', alt: 'Green and white zigzag stripe mini dress with lace-up sides', stars: 64, colours: ['#2f8a3e'], inStock: ['6', '8', '10', '12', '14', '16'],
    note: 'Green zigzag stripe mini with lace-up sides and a drop waist skirt.', options: sizes(26000), optionLabel: 'Size'},
  {id: 'pinstripe-suit', name: 'Pinstripe power suit', category: 'Sets', price: 68000, was: 85000, img: 'suit', alt: 'Ivory pinstripe blazer with gold buttons and flared trousers', tag: '-20%', stars: 57, colours: ['#efe6d6'], inStock: ['8', '10', '12', '14', '16', '18', '20'],
    note: 'Sharp-shouldered ivory pinstripe blazer with gold buttons and matching flared trousers. Sold as a set.', options: sizes(68000), optionLabel: 'Size'},
  {id: 'adire-kaftan', name: 'Adire hooded kaftan', category: 'Adire edit', price: 36000, was: 45000, img: 'adire', alt: 'Two women in green and blue adire hooded kaftans', tag: '-20%', stars: 81, colours: ['#1f8f7a', '#3a4fb0'], inStock: ALL,
    note: 'Hand-dyed adire cotton kaftan with a hood. Loose fit, so one size fits UK 6 to 20.', options: colours(36000, ['Teal', 'Indigo']), optionLabel: 'Colour'},
  {id: 'fringe-maxi', name: 'Fringe tier maxi', category: 'Adire edit', price: 41600, was: 52000, img: 'fringe', alt: 'Three women in fitted halter maxi dresses with layered fringe tiers', tag: '-20%', stars: 49, colours: ['#e0569a', '#8c8c8c', '#0b0b0b'], inStock: ['6', '8', '10', '12', '14'],
    note: 'Fitted halter maxi with three tiers of hand-tied fringe. Pink and green, grey, or all black.', options: colours(41600, ['Pink and green', 'Grey', 'Black']), optionLabel: 'Colour'},
  {id: 'patchwork-trousers', name: 'Patchwork fringe trousers', category: 'Adire edit', price: 30400, was: 38000, img: 'sofa', alt: 'Two women on a red sofa in patchwork fringe trousers and white tops', tag: '-20%', stars: 38, inStock: ['8', '10', '12', '14', '16'],
    note: 'Wide patchwork trousers in aso-oke and adire offcuts with fringe trims. Every pair is a little different.', options: sizes(30400), optionLabel: 'Size'},
  {id: 'stripe-set', name: 'Stripe fringe two-piece', category: 'Sets', price: 39000, img: 'trio', alt: 'Three women in striped woven skirts and tops with fringe trim', stars: 44, inStock: ['6', '8', '10', '12', '14'],
    note: 'Hand-woven stripe top and skirt with fringe edges. Owambe energy, everyday comfort.', options: sizes(39000), optionLabel: 'Size'},
]
export const CATS = ['All', 'Dresses', 'Tops', 'Sets', 'Adire edit'] as const
