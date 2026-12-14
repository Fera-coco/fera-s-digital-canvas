// Sugarcoat demo store by Fera's Studio. Products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Product = {
  id: string
  name: string
  category: 'Cakes' | 'Boxes' | 'Small chops'
  price: number
  img: string
  alt: string
  note: string
  detail: string
  tag?: string
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {slug: 'sugarcoat', name: 'Sugarcoat', deliveryFee: 3500, freeDeliveryFrom: 100000}

const size = (a: number, b: number, c: number) => [
  {label: '6 inch, serves 10', price: a},
  {label: '8 inch, serves 20', price: b},
  {label: '10 inch, serves 35', price: c},
]

export const PRODUCTS: Product[] = [
  {id: 'raspberry-vanilla', name: 'Raspberry vanilla', category: 'Cakes', price: 52600, img: 'raspberry', alt: 'Vanilla bean sponge with fresh raspberries', detail: '3 layers · vanilla bean', tag: 'Bestseller',
    note: 'Vanilla bean sponge, raspberry jam and whipped vanilla cream. Light and not too sweet. Baked to order, 48 hours notice.', options: size(52600, 78800, 120000), optionLabel: 'Size'},
  {id: 'molten-cocoa', name: 'Molten cocoa', category: 'Cakes', price: 55000, img: 'drip', alt: 'Chocolate cake with a chocolate drip', detail: '3 layers · dark chocolate',
    note: 'Dark chocolate sponge, fudge filling and a glossy ganache drip. For people who need chocolate.', options: size(55000, 85000, 125000), optionLabel: 'Size'},
  {id: 'strawberry-mousse', name: 'Strawberry mousse', category: 'Cakes', price: 58000, img: 'mousse', alt: 'Strawberry mousse cake layers', detail: '4 layers · fresh strawberry',
    note: 'Pink sponge, strawberry mousse and cream, finished with a strawberry glaze.', options: size(58000, 82000, 128000), optionLabel: 'Size'},
  {id: 'berry-cheesecake', name: 'Berry cheesecake', category: 'Cakes', price: 48000, img: 'cheesecake', alt: 'Baked cheesecake topped with berries', detail: 'Baked · biscuit base',
    note: 'Creamy baked cheesecake on a buttery biscuit base, topped with raspberries and blueberries.', options: [{label: '6 inch', price: 48000}, {label: '8 inch', price: 78800}], optionLabel: 'Size'},
  {id: 'pink-velvet', name: 'Pink velvet pearl', category: 'Cakes', price: 52000, img: 'pearls', alt: 'Pink velvet slice with pink pearls', detail: '3 layers · cream cheese',
    note: 'Pink velvet sponge with cream cheese frosting and sugar pearls. A birthday favourite.', options: size(52000, 80000, 122000), optionLabel: 'Size'},
  {id: 'choc-on-choc', name: 'Choc on choc', category: 'Cakes', price: 50000, img: 'choc-red', alt: 'Chocolate cake with pink frosting', detail: '2 layers · strawberry frosting',
    note: 'Chocolate sponge with strawberry buttercream. A little retro, very good.', options: size(50000, 76000, 118000), optionLabel: 'Size'},
  {id: 'pastry-box', name: 'The pastry box', category: 'Boxes', price: 28000, img: 'cupcake', alt: 'Strawberry cupcake', detail: '12 pieces · same day', tag: 'Same day',
    note: 'Four cupcakes, four meat pies and four sausage rolls in one pretty box. Order by 12pm for delivery today.'},
  {id: 'cupcakes', name: 'Strawberry cupcakes', category: 'Boxes', price: 16000, img: 'cupcake', alt: 'Strawberry cupcake with pink swirl', detail: 'Box of 6',
    note: 'Vanilla cupcakes with strawberry swirl and a fresh berry on top.', options: [{label: 'Box of 6', price: 16000}, {label: 'Box of 12', price: 30000}], optionLabel: 'Box'},
  {id: 'bento', name: 'Bento cake', category: 'Boxes', price: 20000, img: 'bento', alt: 'Small bento cake with writing on top', detail: 'Serves 2 · your words on top',
    note: 'A small cake in a box with your words on top. Ready in 24 hours.'},
  {id: 'puff-puff', name: 'Puff-puff tray', category: 'Small chops', price: 10000, img: 'puff', alt: 'Tray of golden puff-puff', detail: '50 pieces',
    note: 'Soft, golden and still warm when it gets to you.', options: [{label: '50 pieces', price: 10000}, {label: '100 pieces', price: 18000}], optionLabel: 'Tray'},
  {id: 'meat-pies', name: 'Meat pies', category: 'Small chops', price: 13500, img: 'pies', alt: 'Golden meat pies', detail: 'Box of 6',
    note: 'Flaky pastry with minced beef, potato and carrot.', options: [{label: 'Box of 6', price: 13500}, {label: 'Box of 12', price: 25000}], optionLabel: 'Box'},
]
