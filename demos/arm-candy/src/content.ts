// arm candy demo store by Fera's Studio. Products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Product = {
  id: string
  name: string
  category: 'Mini bags' | 'Chain bags' | 'Crossbody' | 'Top handle' | 'Pouches'
  price: number
  was?: number
  img: string
  alt: string
  note: string
  tag?: string
  colours: string[]
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {slug: 'arm-candy', name: 'arm candy', deliveryFee: 3000, freeDeliveryFrom: 60000}

const col = (price: number, ...names: string[]) => names.map((label) => ({label, price}))

export const PRODUCTS: Product[] = [
  {id: 'buckle-flap', name: 'Buckle flap mini', category: 'Mini bags', price: 18500, img: 'lilac-flap', alt: 'Lilac flap mini bag with a buckle', tag: 'New', colours: ['#C8A6E8', '#FF8FB8', '#0B0B0B', '#FFFFFF'],
    note: 'Small, structured and fits your phone, keys and lip gloss. Detachable strap for shoulder or crossbody.', options: col(18500, 'Lilac', 'Baby pink', 'Black', 'White'), optionLabel: 'Colour'},
  {id: 'heart-chain', name: 'Heart chain bag', category: 'Chain bags', price: 24000, img: 'heart', alt: 'Pink heart shaped chain bag', colours: ['#FF8FB8', '#E8002D', '#F2E6D8'],
    note: 'Heart-shaped with a gold chain strap. The cutest thing at any birthday dinner.', options: col(24000, 'Pink', 'Red', 'Cream'), optionLabel: 'Colour'},
  {id: 'block-satchel', name: 'Colour-block satchel', category: 'Top handle', price: 38250, was: 45000, img: 'orange-purple', alt: 'Orange and purple colour-block satchel', tag: '-15%', colours: ['#FF7A1A', '#7B4CC2'],
    note: 'Bold orange and purple with a beaded top handle and a long strap.', options: col(38250, 'Orange and purple', 'Purple and orange'), optionLabel: 'Colour'},
  {id: 'twin-zip', name: 'Twin zip crossbody', category: 'Crossbody', price: 28500, img: 'yellow-green', alt: 'Yellow and green crossbody bags', colours: ['#F7D33B', '#1E9A4B', '#F2E6D8', '#0B0B0B'],
    note: 'Two zip pockets, adjustable strap, fits a big phone and a power bank.', options: col(28500, 'Yellow', 'Green', 'Cream', 'Black'), optionLabel: 'Colour'},
  {id: 'dome', name: 'Dome top handle', category: 'Top handle', price: 32000, img: 'trio', alt: 'Pink, white and orange dome top handle bags', tag: 'New drop', colours: ['#FF3E9A', '#FFFFFF', '#FF7A1A', '#C8A6E8', '#0B0B0B', '#F7D33B'],
    note: 'Our new drop. One shape in six colours, with a short handle and a long strap.', options: col(32000, 'Hot pink', 'White', 'Orange', 'Lilac', 'Black', 'Yellow'), optionLabel: 'Colour'},
  {id: 'quilted-chain', name: 'Quilted chain bag', category: 'Chain bags', price: 26000, img: 'plinths', alt: 'Pastel quilted chain bags on white plinths', colours: ['#BFE3CF', '#F6C9B5', '#FFC4DF'],
    note: 'Soft quilted leather look with a gold chain. Mint, peach or baby pink.', options: col(26000, 'Mint', 'Peach', 'Baby pink'), optionLabel: 'Colour'},
  {id: 'dumpling', name: 'Soft dumpling bag', category: 'Top handle', price: 30000, img: 'stack', alt: 'Stack of soft dumpling top handle bags', colours: ['#B8834F', '#F2E6D8', '#FFC4DF'],
    note: 'Slouchy and soft with a knotted handle. Holds more than it looks.', options: col(30000, 'Tan', 'Cream', 'Pink'), optionLabel: 'Colour'},
  {id: 'cloud-pouch', name: 'Cloud pouch', category: 'Pouches', price: 12000, img: 'clothesline', alt: 'Ruched pouch bags hanging on a line', colours: ['#F7D33B', '#FFC4DF', '#D8C3A5'],
    note: 'Ruched pouch with a short strap. Light and easy for owambe.', options: col(12000, 'Yellow', 'Pink', 'Check'), optionLabel: 'Colour'},
]
export const CATS = ['All', 'Mini bags', 'Chain bags', 'Crossbody', 'Top handle', 'Pouches'] as const
