import {useState} from 'react'
import {Icon} from './icons'
import {PRODUCTS, type Product} from './content'
import {Bag, ConceptBar, Footer, Header, IMG, Perks, ProductSheet, Shop, Toast, naira, useCart, useReveal, useToast} from './store'
import {Watermark} from './Watermark'

function Logo({light = false}: {light?: boolean}) {
  return (
    <span className={`block text-center leading-none ${light ? 'text-bg' : 'text-ink'}`}>
      <span className="block text-[0.5rem] font-medium uppercase tracking-[0.5em]">Maison</span>
      <span className="mt-0.5 block font-display text-[1.75rem] font-medium tracking-[0.28em]">AYỌ</span>
    </span>
  )
}

function Hero({onOpen}: {onOpen: (p: Product) => void}) {
  const star = PRODUCTS[0]
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-bg">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-14 pt-9 sm:px-8 lg:min-h-[calc(100svh-6.25rem)] lg:grid-cols-[1fr_minmax(0,30rem)_1fr] lg:gap-10 lg:py-16">
        <div className="lg:self-end lg:pb-10">
          <p className="rise text-[0.68rem] font-medium uppercase tracking-[0.4em] text-accent">Leather · Lagos · Est. 2026</p>
          <h1 className="rise mt-4 font-display text-[3.6rem] font-light leading-[0.9] [animation-delay:.08s] sm:text-7xl lg:text-[5.4rem]">
            Carry the <span className="italic text-accent">evening</span> with you.
          </h1>
        </div>

        <figure className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div className="arch relative aspect-[3/4] overflow-hidden rounded-t-[999px] border border-accent/40 p-2.5">
            <div className="relative h-full w-full overflow-hidden rounded-t-[999px]">
              <img src={IMG('hero')} alt="Ivory leather top-handle bag on a mirrored plinth in a dark boutique" className="zoom absolute inset-0 h-full w-full object-cover object-[50%_70%]" fetchPriority="high" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpen(star)}
            className="absolute -bottom-5 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 bg-bg px-5 py-3 text-left text-ink shadow-xl transition hover:bg-accent"
          >
            <span>
              <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-muted">Shown</span>
              <span className="block font-display text-lg leading-tight">{star.name}</span>
            </span>
            <span className="border-l border-line pl-3 font-semibold tabular-nums">{naira(star.price)}</span>
          </button>
        </figure>

        <div className="mt-6 lg:mt-0 lg:self-start lg:pt-10">
          <p className="rise max-w-sm text-[1.02rem] leading-relaxed text-bg/75 [animation-delay:.16s]">
            Structured leather bags, finished by hand in small batches. Each one numbered, boxed and made to outlive the trend.
          </p>
          <div className="rise mt-7 flex flex-wrap gap-3 [animation-delay:.24s]">
            <a href="#shop" className="inline-flex h-12 items-center gap-2 bg-accent px-6 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-accent-ink transition hover:bg-bg">
              Shop the bags <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href="#story" className="inline-flex h-12 items-center border border-bg/30 px-6 text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition hover:border-bg">
              The atelier
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section id="story" className="bg-ink text-bg">
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-2">
        <img src={IMG('editorial')} alt="Three leather bags arranged among tropical leaves and red ginger flowers" loading="lazy" className="aspect-square h-full w-full object-cover lg:aspect-auto" data-reveal />
        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-16" data-reveal>
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.4em] text-accent">The atelier</p>
          <h2 className="mt-3 font-display text-[2.6rem] font-light leading-[1] sm:text-6xl">
            Fifty bags a month. <span className="italic text-accent">Never more.</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-bg/75">
            We cut, stitch and edge-paint every bag at our Ikoyi studio, so each batch is small and each bag gets a number. When a colour sells out, it is gone until the next batch.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-bg/15 pt-8">
            {[
              ['Full-grain', 'calf leather'],
              ['Hand', 'painted edges'],
              ['Gold-tone', 'solid hardware'],
            ].map(([a, b]) => (
              <div key={a}>
                <dt className="font-display text-2xl italic text-accent sm:text-3xl">{a}</dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-bg/60">{b}</dd>
              </div>
            ))}
          </dl>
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
              The <span className="italic">collection</span>
            </>
          }
          intro="Eight shapes, each in a small batch. Every bag comes in a dust bag and a keepsake box."
        />
        <Story />
        <Perks />
      </main>
      <Footer logo={<Logo light />} />
      <ProductSheet p={sheet} onClose={() => setSheet(null)} cart={cart} onAdded={(n) => showToast(`${n} added to your bag`)} />
      <Bag open={bagOpen} onClose={() => setBagOpen(false)} cart={cart} />
      <Toast msg={toast} />
      <Watermark color="#111010" />
    </>
  )
}
