import type {Two} from './i18n'

/* CFA per naira, for the French prices. */
export const CFA_PER_NAIRA = 0.4

export type Option = {name: Two; image: string; price?: number}
export type Tag = 'lattafa' | 'armaf' | 'butterfly' | 'him' | 'wrap'
export type Piece = {id: string; name: Two; line: Two; price: number; tags: Tag[]; heavy?: boolean; options: Option[]}

/* Some perfumes come in the full bottle only, others in 10ml too. */
const full = (image: string): Option[] => [{name: ['', ''], image}]
const both = (image: string, small: number): Option[] => [{name: ['full bottle', 'grand flacon'], image}, {name: ['10ml', '10 ml'], image, price: small}]

export const WRAP = 'wrap'
/* Everything the bag can hold, in the order the shop shows it. */
export const PIECES: Piece[] = [
  {id: 'yara', name: ['Lattafa Yara', 'Lattafa Yara'], line: ['Orchid, tropical fruits and vanilla', 'Orchidée, fruits tropicaux et vanille'], price: 30000, tags: ['lattafa'], options: both('yara', 5500)},
  {id: 'fly', name: ['Pink Butterfly', 'Pink Butterfly'], line: ['Raspberry, rose and vanilla', 'Framboise, rose et vanille'], price: 85000, tags: ['butterfly'], options: full('fly')},
  {id: 'khamrah', name: ['Lattafa Khamrah', 'Lattafa Khamrah'], line: ['Cinnamon, dates and vanilla', 'Cannelle, dattes et vanille'], price: 45000, tags: ['lattafa', 'him'], options: both('khamrah', 6500)},
  {id: 'gold', name: ['Aristocrazy', 'Aristocrazy'], line: ['Pink pepper, rose and musk', 'Poivre rose, rose et musc'], price: 88000, tags: ['butterfly'], options: full('gold')},
  {id: 'asad', name: ['Lattafa Asad', 'Lattafa Asad'], line: ['Black pepper, tobacco and vanilla', 'Poivre noir, tabac et vanille'], price: 28000, tags: ['lattafa', 'him'], options: both('asad', 5000)},
  {id: 'heel', name: ['Free Flowing heel', 'Escarpin Free Flowing'], line: ['Jasmine, almond and coffee', 'Jasmin, amande et café'], price: 48000, tags: [], options: full('heel')},
  {id: 'glory', name: ['Oud for Glory', 'Oud for Glory'], line: ['Saffron, oud and patchouli', 'Safran, oud et patchouli'], price: 35000, tags: ['lattafa', 'him'], options: both('glory', 5500)},
  {id: 'lush', name: ['Luscious Pink', 'Luscious Pink'], line: ['Sea breeze, peony and vanilla', 'Brise marine, pivoine et vanille'], price: 65000, tags: ['butterfly'], options: full('lush')},
  {id: 'candy', name: ['Yara Candy', 'Yara Candy'], line: ['Strawberry, blackcurrant and gardenia', 'Fraise, cassis et gardénia'], price: 30000, tags: ['lattafa'], options: both('candy', 5500)},
  {id: 'cdn', name: ['Club de Nuit Intense Man', 'Club de Nuit Intense Man'], line: ['Lemon, pineapple and birch', 'Citron, ananas et bouleau'], price: 53500, tags: ['armaf', 'him'], options: both('cdn', 8000)},
  {id: 'arab', name: ['Arabian perfume oil', 'Huile de parfum arabe'], line: ['Rose, oud and musk', 'Rose, oud et musc'], price: 35000, tags: ['butterfly'], options: full('arab')},
  {id: 'fakhar', name: ['Lattafa Fakhar Gold', 'Lattafa Fakhar Gold'], line: ['Tuberose, amber and vanilla', 'Tubéreuse, ambre et vanille'], price: 38000, tags: ['lattafa'], options: both('fakhar', 6000)},
  {id: 'tous', name: ['Yara Tous', 'Yara Tous'], line: ['Mango, coconut and vanilla', 'Mangue, coco et vanille'], price: 28000, tags: ['lattafa'], options: both('tous', 5000)},
  {id: 'amethyst', name: ['Oud Amethyst', 'Oud Amethyst'], line: ['Rose, jasmine and oud', 'Rose, jasmin et oud'], price: 32000, tags: ['lattafa'], options: both('amethyst', 5500)},
  {id: 'dolly', name: ['Dolly, pink', 'Dolly, rose'], line: ['Peony, jasmine and vanilla', 'Pivoine, jasmin et vanille'], price: 78000, tags: ['butterfly'], options: full('dolly')},
  {id: 'untold', name: ['Club de Nuit Untold', 'Club de Nuit Untold'], line: ['Saffron, jasmine and amber', 'Safran, jasmin et ambre'], price: 68000, tags: ['armaf'], options: both('untold', 9500)},
  {id: 'asadb', name: ['Asad Bourbon', 'Asad Bourbon'], line: ['Lavender, plum and vanilla', 'Lavande, prune et vanille'], price: 35000, tags: ['lattafa', 'him'], options: both('asadb', 5500)},
  {id: 'green', name: ['Anna Sui Rose, green', 'Anna Sui Rose, vert'], line: ['Green pear, rose and musk', 'Poire verte, rose et musc'], price: 115000, tags: ['butterfly'], options: full('green')},
  {id: 'flower', name: ['Flower Knows', 'Flower Knows'], line: ['Peach, rose and white musk', 'Pêche, rose et musc blanc'], price: 56000, tags: ['butterfly'], options: full('flower')},
  {id: 'garden', name: ['Halloween Butterfly', 'Halloween Butterfly'], line: ['Violet, lily and fresh leaves', 'Violette, lys et feuilles fraîches'], price: 72000, tags: ['butterfly'], options: full('garden')},
  {id: WRAP, name: ['Gift wrap and card', 'Papier cadeau et carte'], line: ['', ''], price: 5000, tags: ['wrap'], options: [
    {name: ['white ribbon', 'ruban blanc'], image: 'gift'},
    {name: ['pink ribbon', 'ruban rose'], image: 'gift'},
    {name: ['black ribbon', 'ruban noir'], image: 'gift'},
    {name: ['gold ribbon', 'ruban doré'], image: 'gift'},
  ]},
]
export const RIBBONS = ['#ffffff', '#d81b60', '#1a0f1f', '#d9a441']
export const piece = (id: string) => PIECES.find((p) => p.id === id)!
export const PERFUMES = PIECES.filter((p) => p.id !== WRAP)
export const SMALL = PERFUMES.filter((p) => p.options.length > 1)
/* The perfumes offered in the "Try 10ml first" section. */
export const TRY = ['yara', 'khamrah', 'asad', 'glory', 'cdn']

/* Souvenirs: minis with names on the box. */
export const SOUVENIRS: [pieces: number, each: number][] = [[20, 2800], [50, 2500], [100, 2300], [200, 2100]]

export type AreaId = 'mainland' | 'island' | 'states' | 'cotonou' | 'pickup'
export const AREAS: {id: AreaId; name: Two; fee?: number; big?: number}[] = [
  {id: 'mainland', name: ['Lagos mainland', 'Lagos Mainland'], fee: 3000},
  {id: 'island', name: ['Lagos island', 'Lagos Island'], fee: 4500},
  {id: 'states', name: ['Other states', 'Autres États du Nigeria'], fee: 6000},
  {id: 'cotonou', name: ['Cotonou', 'Cotonou']},
  {id: 'pickup', name: ["I'll pick it up in Surulere", 'Je passe le prendre à Surulere'], fee: 0},
]
