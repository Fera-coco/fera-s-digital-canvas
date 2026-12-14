import {useState} from 'react'
import {Icon} from './icons'
import {PRODUCTS, type Product} from './content'
import {Bag, ConceptBar, Footer, Header, IMG, Perks, ProductSheet, Shop, Toast, naira, useCart, useReveal, useToast} from './store'
import {Watermark} from './Watermark'

function Logo({light = false}: {light?: boolean}) {
  return (
    <span className={`flex items-baseline gap-1.5 leading-none ${light ? 'text-bg' : 'text-ink'}`}>
      <span className="font-display text-[1.7rem]">ÀṢÀ</span>
      <span className="whisper text-[1.15rem]">woman</span>
    </span>
  )
}

function Hero({onOpen}: {onOpen: (p: Product) => void}) {
  const star = PRODUCTS[0]
  return (
    <section id="home" className="relative overflow-hidden bg-bg">
      <div className="mx-auto grid max-w-7xl px-4 pb-14 pt-6 sm:px-8 lg:min-h-[calc(100svh-6.25rem)] lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-12 lg:pb-16">
        <div className="lg:pb-6">
          <p className="rise flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-accent-deep">
            <span className="h-2 w-2 rounded-full bg-cobalt" /> The Lagos edit · December
          </p>
          <h1 className="rise mt-3 font-display text-[4.6rem] leading-[0.84] [animation-delay:.06s] sm:text-[7.5rem] lg:text-[9.5rem]">
            Dress like you <span className="whisper text-[0.82em] text-cobalt">own</span> the room.
          </h1>
        </div>

        <figure className="relative mt-7 lg:row-span-2 lg:mt-0 lg:self-stretch">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] lg:aspect-auto lg:h-full">
            <img src={IMG('hero')} alt="Model in a black and gold baroque print shirt and denim skirt, one foot on a wooden stool, Lagos rooftops behind her" className="zoom absolute inset-0 h-full w-full object-cover object-[50%_30%]" fetchPriority="high" />
          </div>
          <button
            type="button"
            onClick={() => onOpen(star)}
            className="absolute -right-1 bottom-6 flex rotate-[-4deg] items-center gap-3 rounded-full bg-accent py-2 pl-5 pr-2 text-left shadow-lg transition hover:rotate-0 sm:right-6"
          >
            <span className="leading-tight">
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em]">Wearing</span>
              <span className="block text-sm font-semibold">{star.name} · {naira(star.price)}</span>
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bg">
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </button>
        </figure>

        <div className="mt-8 lg:mt-0">
          <p className="rise max-w-md text-[1.05rem] leading-relaxed text-muted [animation-delay:.14s]">
            Bold prints, sharp tailoring and occasion pieces for women who run things. Designed in Yaba, sewn in Lagos, sizes UK 8 to 20.
          </p>
          <div className="rise mt-7 flex flex-wrap gap-3 [animation-delay:.22s]">
            <a href="#shop" className="btn-primary">
              Shop new in <Icon name="arrow" className="h-5 w-5" />
            </a>
            <a href="#story" className="btn-ghost hover:bg-ink hover:text-bg">
              Made to measure
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section id="story" className="bg-cobalt text-bg">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="grid grid-cols-2 gap-3" data-reveal>
          <img src={IMG('adire-flutter-dress')} alt="Back view of a woman in a blue adire dress by the lagoon" loading="lazy" className="aspect-[4/5] w-full rounded-[1rem] object-cover" />
          <img src={IMG('owambe-lace')} alt="Woman in a magenta lace set with a gold gele" loading="lazy" className="mt-10 aspect-[4/5] w-full rounded-[1rem] object-cover" />
        </div>
        <div data-reveal>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-accent">Made to measure</p>
          <h2 className="mt-3 font-display text-[3rem] leading-[0.92] sm:text-7xl">
            Your owambe, <span className="whisper text-accent">your</span> measurements.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-bg/80">
            Every occasion piece can be sewn to your body. Send your measurements at checkout, or book a fitting at the Yaba studio, and we deliver in two weeks.
          </p>
          <ul className="mt-8 space-y-3">
            {['Bust, waist, hip and length, that is all we need', 'One free alteration after delivery', 'Aso-ebi orders for the whole family'].map((t) => (
              <li key={t} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2.2} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  const cart = useCart()
  const [bagOpen, setBagOpen] = useState(false)
  const [sheet, setSheet] = useState<Product | null>(null)
  const [toast, showToast] = useToast()
  return (
    <>
      <ConceptBar />
      <Header logo={<Logo />} cart={cart} onCart={() => setBagOpen(true)} />
      <main>
        <Hero onOpen={setSheet} />
        <Shop
          cart={cart}
          onOpen={setSheet}
          title={
            <>
              New in, <span className="whisper">this week</span>
            </>
          }
          intro="Dresses, sets and occasion pieces in UK 8 to 20. Pick your size on each piece."
        />
        <Story />
        <Perks />
      </main>
      <Footer logo={<Logo light />} />
      <ProductSheet p={sheet} onClose={() => setSheet(null)} cart={cart} onAdded={(n) => showToast(`${n} added to your bag`)} />
      <Bag open={bagOpen} onClose={() => setBagOpen(false)} cart={cart} />
      <Toast msg={toast} />
      <Watermark color="#141312" />
    </>
  )
}
