import {useState} from 'react'
import {Icon} from './icons'
import {type Product} from './content'
import {Bag, ConceptBar, Footer, Header, IMG, Perks, ProductSheet, Shop, Toast, useCart, useReveal, useToast} from './store'
import {Watermark} from './Watermark'

function Logo({light = false}: {light?: boolean}) {
  return (
    <span className={`flex items-center gap-2 leading-none ${light ? 'text-bg' : 'text-ink'}`}>
      <Icon name="whisk" className="h-6 w-6 text-accent" strokeWidth={1.8} />
      <span className="font-display text-[1.45rem] font-semibold tracking-tight">
        Honey <span className="italic font-normal text-accent-deep">&amp;</span> Oven
      </span>
    </span>
  )
}

function Badge() {
  return (
    <svg viewBox="0 0 120 120" className="spin h-28 w-28 sm:h-32 sm:w-32" aria-hidden="true">
      <defs>
        <path id="circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#eaa53d" />
      <text fontFamily="DM Sans Variable, sans-serif" fontSize="11.5" fontWeight="700" letterSpacing="3.2" fill="#2a1712">
        <textPath href="#circle" textLength="272" lengthAdjust="spacing">BAKED TO ORDER · LEKKI, LAGOS ·</textPath>
      </text>
      <path d="M60 44l4 11.5L76 60l-12 4.5L60 76l-4-11.5L44 60l12-4.5z" fill="#2a1712" />
    </svg>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-bg">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-14 pt-6 sm:px-8 lg:min-h-[calc(100svh-6.25rem)] lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:py-16">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-bg/20 px-3.5 py-1.5 text-[0.78rem] font-medium text-bg/85">
            <Icon name="clock" className="h-4 w-4 text-accent" /> Cakes 48 hours ahead · pastries same day
          </p>
          <h1 className="rise mt-5 font-display text-[3.1rem] font-medium leading-[0.95] tracking-[-0.02em] [animation-delay:.08s] sm:text-7xl xl:text-[6rem]">
            Baked for the day they'll <span className="italic font-normal text-accent">talk about.</span>
          </h1>
          <p className="rise mt-5 max-w-md text-[1.05rem] leading-relaxed text-bg/75 [animation-delay:.16s]">
            Celebration cakes made to order and fresh pastries every morning, from our kitchen in Lekki to your table.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:.24s]">
            <a href="#shop" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-ink transition hover:bg-blush">
              Order a cake <Icon name="arrow" className="h-5 w-5" />
            </a>
            <a href="#story" className="inline-flex h-12 items-center rounded-full border border-bg/30 px-6 font-semibold transition hover:border-bg">
              How ordering works
            </a>
          </div>
        </div>
        <div className="relative order-first lg:order-none">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] sm:aspect-[5/6]">
            <img src={IMG('hero')} alt="Chocolate drip birthday cake topped with truffles and lit candles in a dark room" className="zoom absolute inset-0 h-full w-full object-cover object-[50%_62%]" fetchPriority="high" />
          </div>
          <div className="absolute -bottom-10 right-3 sm:-left-8 sm:right-auto">
            <Badge />
          </div>
        </div>
      </div>
    </section>
  )
}

function Story() {
  const steps = [
    {n: '01', title: 'Pick your cake', text: 'Choose a design and size, add a message to pipe on, and pick your delivery date.'},
    {n: '02', title: 'Pay to confirm', text: 'Your slot is held once payment lands. We send a confirmation with your date.'},
    {n: '03', title: 'We bake and deliver', text: 'Your cake is baked the day before and delivered chilled in a sturdy box.'},
  ]
  return (
    <section id="story" className="bg-blush/60">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <img src={IMG('celebration')} alt="White chocolate shard cake with sparklers and tangerines" loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover" data-reveal />
        <div data-reveal>
          <p className="eyebrow">How ordering works</p>
          <h2 className="mt-2 font-display text-[2.4rem] font-medium leading-[1.02] sm:text-6xl">
            Three steps to <span className="italic font-normal">cake o'clock.</span>
          </h2>
          <ol className="mt-9 space-y-4">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-5 rounded-2xl bg-bg p-5">
                <span className="font-display text-3xl italic text-accent-deep">{s.n}</span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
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
        <Hero />
        <Shop
          cart={cart}
          onOpen={setSheet}
          title={
            <>
              Today's <span className="italic font-normal">menu</span>
            </>
          }
          intro="Cakes are baked to order in three sizes. Pastries come out of the oven every morning."
        />
        <Story />
        <Perks />
      </main>
      <Footer logo={<Logo light />} />
      <ProductSheet p={sheet} onClose={() => setSheet(null)} cart={cart} onAdded={(n) => showToast(`${n} added to your bag`)} />
      <Bag open={bagOpen} onClose={() => setBagOpen(false)} cart={cart} />
      <Toast msg={toast} />
      <Watermark color="#2a1712" />
    </>
  )
}
