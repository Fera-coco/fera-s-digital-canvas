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
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {slug: 'arm-candy', name: 'arm candy', deliveryFee: 3000, freeDeliveryFrom: 60000}

export const PRODUCTS: Product[] = [
  {id: 'buckle-flap', name: 'Buckle flap mini', category: 'Mini bags', price: 18500, img: 'lilac-flap', alt: 'Lilac flap mini bag with a buckle', tag: 'New',
    note: 'Small, structured and fits your phone, keys and lip gloss. Detachable strap for shoulder or crossbody.'},
  {id: 'heart-chain', name: 'Pink chain mini', category: 'Chain bags', price: 24000, img: 'heart', alt: 'Pink mini top handle bag with a chain strap',
    note: 'Mini top handle bag with a chain strap. The cutest thing at any birthday dinner.'},
  {id: 'block-satchel', name: 'Colour-block satchel', category: 'Top handle', price: 38250, was: 45000, img: 'orange-purple', alt: 'Orange and purple colour-block satchel', tag: '-15%',
    note: 'Bold orange and purple with a beaded top handle and a long strap.'},
  {id: 'twin-zip', name: 'Twin zip crossbody', category: 'Crossbody', price: 28500, img: 'yellow-green', alt: 'Yellow and green crossbody bags',
    note: 'Two zip pockets, adjustable strap, fits a big phone and a power bank.'},
  {id: 'dome', name: 'Dome top handle', category: 'Top handle', price: 32000, img: 'trio', alt: 'Pink, white and orange dome top handle bags', tag: 'New drop',
    note: 'Our new drop. A structured dome bag with a short handle and a long strap.'},
  {id: 'quilted-chain', name: 'Quilted chain bag', category: 'Chain bags', price: 26000, img: 'plinths', alt: 'Pastel quilted chain bags on white plinths',
    note: 'Soft quilted leather look with a gold chain. Mint, peach or baby pink.'},
  {id: 'dumpling', name: 'Soft dumpling bag', category: 'Top handle', price: 30000, img: 'stack', alt: 'Stack of soft dumpling top handle bags',
    note: 'Slouchy and soft with a knotted handle. Holds more than it looks.'},
  {id: 'cloud-pouch', name: 'Cloud pouch', category: 'Pouches', price: 12000, img: 'clothesline', alt: 'Ruched pouch bags hanging on a line',
    note: 'Ruched pouch with a short strap. Light and easy for owambe.'},
]
export const CATS = ['All', 'Mini bags', 'Chain bags', 'Crossbody', 'Top handle', 'Pouches'] as const
