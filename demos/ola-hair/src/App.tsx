import {useState} from 'react'
import {Icon} from './icons'
import {type Product} from './content'
import {Bag, ConceptBar, Footer, Header, IMG, Perks, ProductSheet, Shop, Toast, useCart, useReveal, useToast} from './store'
import {Watermark} from './Watermark'

function Logo({light = false}: {light?: boolean}) {
  return (
    <span className={`block text-center leading-none ${light ? 'text-bg' : 'text-ink'}`}>
      <span className="block font-display text-[1.55rem] font-medium tracking-[0.02em]">
        Ọ<span className="italic">là</span>
      </span>
      <span className="mt-0.5 block text-[0.52rem] font-semibold uppercase tracking-[0.42em]">Hair Atelier</span>
    </span>
  )
}

const STRIP = ['Raw donor hair', 'HD lace', 'Glueless units', 'Same-day Lagos delivery', 'Made by hand in Lekki', 'Free fit consult']

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-bg">
      <div className="relative lg:grid lg:min-h-[calc(100svh-6.25rem)] lg:grid-cols-[1fr_1.05fr]">
        <div className="relative h-[58svh] overflow-hidden sm:h-[70svh] lg:order-2 lg:h-auto">
          <img src={IMG('hero')} alt="Model in a long, glossy black body-wave wig against an ember-orange wall" className="zoom absolute inset-0 h-full w-full object-cover object-[50%_22%]" fetchPriority="high" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent lg:inset-y-0 lg:left-0 lg:h-auto lg:w-40 lg:bg-gradient-to-r" />
        </div>
        <div className="relative z-10 -mt-10 flex flex-col justify-center px-5 pb-12 sm:px-10 lg:mt-0 lg:px-14 lg:pb-16 xl:px-20">
          <p className="rise text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">Luxury wigs · Lekki, Lagos</p>
          <h1 className="rise mt-4 font-display text-[3.1rem] font-medium leading-[0.95] tracking-[-0.01em] [animation-delay:.08s] sm:text-7xl xl:text-[6.4rem]">
            Hair that walks in <span className="italic text-accent">before</span> you.
          </h1>
          <p className="rise mt-5 max-w-md text-[1.02rem] leading-relaxed text-bg/80 [animation-delay:.16s]">
            Raw donor hair on HD lace, ventilated by hand and fitted to you. Order today, wear it to the party tonight.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:.24s]">
            <a href="#shop" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-ink transition hover:bg-bg">
              Shop the wigs <Icon name="arrow" className="h-5 w-5" />
            </a>
            <a href="#story" className="inline-flex h-12 items-center rounded-full border border-bg/40 px-6 font-semibold transition hover:border-bg">
              How we make them
            </a>
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-t border-bg/15 bg-accent py-3 text-accent-ink" aria-hidden="true">
        <div className="marquee flex w-max gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.16em]">
          {[...STRIP, ...STRIP].map((s, i) => (
            <span key={i} className="flex items-center gap-8">
              {s} <Icon name="sparkle" className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Story() {
  const steps = [
    {icon: 'leaf', title: 'Raw donor hair', text: 'Unprocessed cuticle-aligned hair, so it moves, shines and lasts like your own.'},
    {icon: 'scissors', title: 'Ventilated by hand', text: 'Each hairline is knotted strand by strand, then bleached and plucked to look natural.'},
    {icon: 'ruler', title: 'Fitted to you', text: 'Tell us your head size and we adjust the cap and straps before it leaves the studio.'},
  ]
  return (
    <section id="story" className="bg-soft">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="relative" data-reveal>
          <img src={IMG('knotless-braid')} alt="Back view of long hand-made knotless braids" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <p className="absolute -bottom-5 right-4 max-w-[13rem] bg-ink px-5 py-4 font-display text-lg italic leading-snug text-bg sm:right-8">
            Every unit takes two to four days to make.
          </p>
        </div>
        <div data-reveal>
          <p className="eyebrow">The atelier</p>
          <h2 className="mt-2 font-display text-[2.4rem] leading-[1.02] sm:text-6xl">
            Not off a rack. <span className="italic">Off our table.</span>
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Ola is a small wig studio in Lekki. We build every unit to order, so the hair you get is the hair you picked, made for the head you have.
          </p>
          <ul className="mt-8 space-y-6">
            {steps.map((s) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/20">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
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
        <Hero />
        <Shop
          cart={cart}
          onOpen={setSheet}
          title={
            <>
              Pick your <span className="italic">crown</span>
            </>
          }
          intro="Straight, curly, natural or braided. Every wig comes styled, with a satin bag and a care card."
        />
        <Story />
        <Perks />
      </main>
      <Footer logo={<Logo light />} />
      <ProductSheet p={sheet} onClose={() => setSheet(null)} cart={cart} onAdded={(n) => showToast(`${n} added to your bag`)} />
      <Bag open={bagOpen} onClose={() => setBagOpen(false)} cart={cart} />
      <Toast msg={toast} />
      <Watermark color="#1b120d" />
    </>
  )
}
