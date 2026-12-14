// Sugarcoat demo store by Fera's Studio. Products and prices are set up for the demo.

export type Option = {label: string; price: number}
export type Category = 'Cakes' | 'Bento' | 'Cupcakes' | 'Boxes' | 'Small chops'
export type Product = {
  id: string
  name: string
  category: Category
  price: number
  img: string
  alt: string
  note: string
  detail: string
  tag?: string
  options?: Option[]
  optionLabel?: string
}

export const BRAND = {slug: 'sugarcoat', name: 'Sugarcoat', deliveryFee: 3500, freeDeliveryFrom: 150000}

const size = (a: number, b: number, c: number) => [
  {label: '6 inch, serves 10', price: a},
  {label: '8 inch, serves 20', price: b},
  {label: '10 inch, serves 35', price: c},
]

export const PRODUCTS: Product[] = [
  {id: 'strawberry-choc', name: 'Strawberry chocolate', category: 'Cakes', price: 55000, img: 'strawchoc', alt: 'Chocolate layer cake with strawberry filling, pink strawberry frosting and fresh strawberries', detail: '4 layers · fresh strawberries', tag: 'Bestseller',
    note: 'Four layers of moist chocolate sponge with fresh strawberry filling, covered in pink strawberry buttercream and whole strawberries.', options: size(55000, 84000, 122000), optionLabel: 'Size'},
  {id: 'pearl-birthday', name: 'Pearl birthday', category: 'Cakes', price: 65000, img: 'pearls', alt: 'Tall pink birthday cake covered in pearls with rose gold wavy candles', detail: 'Pink velvet · pearls and candles',
    note: 'Tall pink velvet cake covered in white and rose gold pearls, with "Happy Birthday" on the front and wavy candles on top. Baked to order, 48 hours notice.', options: size(65000, 98000, 140000), optionLabel: 'Size'},
  {id: 'birthday-princess', name: 'Birthday princess', category: 'Cakes', price: 85000, img: 'ruffle', alt: 'Pink wafer paper ruffle cake with a jewelled crown on top', detail: 'Wafer ruffles · crown topper',
    note: 'Soft pink wafer paper ruffles all the way round, a jewelled crown on top and "Birthday Princess" in gold. Strawberry or vanilla inside.', options: size(85000, 125000, 175000), optionLabel: 'Size'},
  {id: 'red-ruffle-rose', name: 'Red ruffle rose', category: 'Cakes', price: 95000, img: 'redruffle', alt: 'Red cake with red sugar roses and ruffles and a gold name on the front', detail: 'Sugar roses · gold name', tag: 'New',
    note: 'Deep red cake with sugar roses and sheer red ruffles, finished with a gold name on the front. Red velvet inside.', options: size(95000, 140000, 190000), optionLabel: 'Size'},
  {id: 'vintage-raspberry', name: 'Vintage raspberry', category: 'Cakes', price: 45000, img: 'vintage', alt: 'White vintage piped cake topped with fresh raspberries and gold candles', detail: 'Vintage piping · fresh berries',
    note: 'Vanilla sponge with raspberry jam, white vintage piping and fresh raspberries on top. Light and not too sweet.', options: size(45000, 68000, 98000), optionLabel: 'Size'},
  {id: 'petal-cake', name: 'Vanilla cloud petals', category: 'Cakes', price: 78000, img: 'petals', alt: 'White cake covered in sugar petals with lit candles', detail: 'Sugar petals · vanilla',
    note: 'A white cake covered in hand-shaped sugar petals. Vanilla sponge and whipped vanilla cream inside. Looks lovely with candles lit.', options: size(78000, 115000, 160000), optionLabel: 'Size'},
  {id: 'heart-mousse', name: 'Strawberry heart mousse', category: 'Cakes', price: 42000, img: 'mousse25', alt: 'Pink velvet-finish heart mousse cake with a number 25 and small hearts', detail: 'Mousse · 3 mini hearts',
    note: 'Strawberry mousse cake with a velvet finish, your number on top and three mini heart mousses on the side.', options: [{label: 'Serves 8', price: 42000}, {label: 'Serves 14', price: 64000}], optionLabel: 'Size'},
  {id: 'ombre-tiers', name: 'Ombre rose tiers', category: 'Cakes', price: 450000, img: 'tiered', alt: 'Seven tier wedding cake going from white to deep burgundy with sugar roses', detail: 'Weddings · 7 tiers',
    note: 'Seven tiers from white to deep wine, covered in sugar roses with your initials in the middle. For weddings and big days. Book at least 3 weeks ahead.', options: [{label: '5 tiers, serves 150', price: 450000}, {label: '7 tiers, serves 250', price: 650000}], optionLabel: 'Size'},
  {id: 'bento', name: 'Bento cake', category: 'Bento', price: 20000, img: 'bento', alt: 'Small bento cake with writing on top', detail: 'Serves 2 · your words on top',
    note: 'A small cake in a box with your words on top. Ready in 24 hours.'},
  {id: 'cupcakes', name: 'Strawberry cupcakes', category: 'Cupcakes', price: 16000, img: 'cupcake', alt: 'Strawberry cupcake with pink swirl', detail: 'Box of 6',
    note: 'Vanilla cupcakes with a strawberry swirl and a fresh berry on top.', options: [{label: 'Box of 6', price: 16000}, {label: 'Box of 12', price: 30000}], optionLabel: 'Box'},
  {id: 'slice-box', name: 'The slice box', category: 'Boxes', price: 18000, img: 'velvet', alt: 'Slice of red velvet cake with cream cheese frosting and strawberries', detail: '4 slices · same day', tag: 'Same day',
    note: 'Two red velvet and two vanilla cherry slices in one pretty box. Order by 12pm for delivery today.'},
  {id: 'pastry-box', name: 'The pastry box', category: 'Boxes', price: 28000, img: 'cupcake', alt: 'Strawberry cupcake', detail: '12 pieces · same day',
    note: 'Four cupcakes, four meat pies and four sausage rolls in one box. Order by 12pm for delivery today.'},
  {id: 'puff-puff', name: 'Puff-puff tray', category: 'Small chops', price: 10000, img: 'puff', alt: 'Tray of golden puff-puff', detail: '50 pieces',
    note: 'Soft, golden and still warm when it gets to you.', options: [{label: '50 pieces', price: 10000}, {label: '100 pieces', price: 18000}], optionLabel: 'Tray'},
  {id: 'meat-pies', name: 'Meat pies', category: 'Small chops', price: 13500, img: 'pies', alt: 'Golden meat pies', detail: 'Box of 6',
    note: 'Flaky pastry with minced beef, potato and carrot.', options: [{label: 'Box of 6', price: 13500}, {label: 'Box of 12', price: 25000}], optionLabel: 'Box'},
]

export const SIZES = [
  {label: '6 inch, serves 10', price: 45000},
  {label: '8 inch, serves 20', price: 70000},
  {label: '10 inch, serves 35', price: 110000},
  {label: '2 tiers, serves 60', price: 180000},
]

export const FLAVOURS = [
  {name: 'Red velvet', img: 'velvet', extra: 5000, top: true},
  {name: 'Vanilla cherry', img: 'cherryslice', extra: 0, top: false},
  {name: 'Raspberry', img: 'vintage', extra: 3000, top: true},
  {name: 'Strawberry mousse', img: 'mousse25', extra: 8000, top: false},
  {name: 'Vanilla cloud', img: 'petals', extra: 0, top: false},
  {name: 'Pink velvet', img: 'pearls', extra: 7000, top: false},
]

export const INSTA = ['tiered', 'petals', 'velvet', 'mousse25', 'redruffle', 'ruffle']
