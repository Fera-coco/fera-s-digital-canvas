import {useEffect, useState} from 'react'
import {IMG, naira} from '../store'
import {PRODUCTS} from '../content'
import {pName, tr} from '../i18n'

/* Live view (demo): visitors on the store right now, today's sales, where people are and what they're doing.
   On a real store these numbers come from the site's analytics. Here they move a little every few seconds. */
const LOCATIONS: [string, number][] = [['Lagos', 24], ['Abuja', 8], ['Port Harcourt', 5], ['Cotonou', 4], ['Ibadan', 3], ['Accra', 2]]
const FEED: [string, string, string][] = [
  ['ruby-body-wave', 'Someone in Lekki added {p} to their bag', "Une cliente à Lekki a ajouté {p} au panier"],
  ['wrap-ponytail', 'Someone in Abuja is looking at {p}', 'Une cliente à Abuja regarde {p}'],
  ['chocolate-body-wave', 'New order from Ikeja: {p}', 'Nouvelle commande à Ikeja : {p}'],
  ['deep-wave-bundle', 'Someone in Cotonou is checking out with {p}', 'Une cliente à Cotonou paie {p}'],
  ['blonde-bob', 'Someone in Port Harcourt added {p} to their bag', 'Une cliente à Port Harcourt a ajouté {p} au panier'],
  ['curtain-bang-unit', 'Someone in Yaba is looking at {p}', 'Une cliente à Yaba regarde {p}'],
]

const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function LiveView() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (still()) return
    const id = setInterval(() => setTick((t) => t + 1), 3500)
    return () => clearInterval(id)
  }, [])
  const wobble = (base: number, spread: number, seed: number) => base + Math.round(Math.sin(tick * 1.7 + seed) * spread)
  const visitors = wobble(46, 6, 1)
  const carts = wobble(6, 2, 2)
  const checking = Math.max(1, wobble(2, 1, 3))
  const orders = 4 + Math.floor(tick / 6)
  const sales = 690000 + Math.floor(tick / 6) * 110000
  const sessions = 412 + tick * 3
  const maxLoc = Math.max(...LOCATIONS.map((l) => l[1]))
  const feed = Array.from({length: 4}, (_, i) => FEED[(tick + i) % FEED.length])
  const top = ['ruby-body-wave', 'chocolate-body-wave', 'wrap-ponytail', 'deep-wave-bundle'].map((id) => PRODUCTS.find((p) => p.id === id)!)

  const card = 'border border-line p-4 sm:p-5'
  const label = 'text-[0.66rem] uppercase tracking-[0.14em] text-muted'
  const big = 'mt-2 font-display text-[1.9rem] tabular-nums sm:text-[2.3rem]'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-pink">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink opacity-60 motion-reduce:hidden" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink" /></span>
            {tr('Live · just now', 'En direct · à l\'instant')}
          </p>
          <h1 className="disp mt-1.5 text-[1.9rem] sm:text-[2.6rem]">{tr('Live view', 'En direct')}</h1>
        </div>
        <p className="text-xs text-muted">{tr('Demo numbers. On your store they come from real visits.', 'Chiffres de démonstration. Sur votre boutique, ce sont les vraies visites.')}</p>
      </div>

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <li className={`${card} border-[#f0c4d8] bg-blush`}><p className={label}>{tr('Visitors right now', 'Visiteurs en ce moment')}</p><p className={big} aria-live="polite">{visitors}</p></li>
        <li className={card}><p className={label}>{tr('Sales today', "Ventes aujourd'hui")}</p><p className={big}>{naira(sales)}</p></li>
        <li className={card}><p className={label}>{tr('Orders today', "Commandes aujourd'hui")}</p><p className={big}>{orders}</p></li>
        <li className={card}><p className={label}>{tr('Visits today', "Visites aujourd'hui")}</p><p className={big}>{sessions}</p></li>
      </ul>

      <div className={card}>
        <p className={label}>{tr('What shoppers are doing', 'Ce que font les clientes')}</p>
        <div className="mt-3 grid grid-cols-3 divide-x divide-line">
          {[
            [tr('In their bag', 'Dans le panier'), carts],
            [tr('Checking out', 'En paiement'), checking],
            [tr('Bought today', "Achats aujourd'hui"), orders],
          ].map(([l, v]) => (
            <div key={l as string} className="px-3 first:pl-0"><p className="text-sm text-muted">{l}</p><p className="mt-1 font-display text-3xl tabular-nums">{v}</p></div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={card}>
          <p className={label}>{tr('Visitors by location', 'Visiteurs par ville')}</p>
          <ul className="mt-4 space-y-3">
            {LOCATIONS.map(([city, n], i) => {
              const v = Math.max(1, n + Math.round(Math.sin(tick + i) * (n > 6 ? 2 : 1)))
              return (
                <li key={city}>
                  <div className="flex justify-between text-sm"><span>{city}</span><span className="tabular-nums text-muted">{v}</span></div>
                  <div className="mt-1.5 h-2 rounded-full bg-soft"><div className="h-2 rounded-full bg-ink transition-[width] duration-700" style={{width: `${(v / (maxLoc + 2)) * 100}%`}} /></div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className={card}>
          <p className={label}>{tr('Happening now', 'En ce moment')}</p>
          <ul className="mt-3 divide-y divide-line">
            {feed.map(([id, en, fr], i) => {
              const p = PRODUCTS.find((x) => x.id === id)!
              return (
                <li key={`${tick}-${i}`} className="flex items-center gap-3 py-3">
                  <img src={IMG(p.img)} alt="" className="h-12 w-10 shrink-0 object-cover" />
                  <p className="flex-1 text-sm leading-snug">{tr(en, fr).replace('{p}', pName(p))}</p>
                  <span className="shrink-0 text-xs text-muted">{i === 0 ? tr('now', 'maintenant') : `${i * 2} min`}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={card}>
          <p className={label}>{tr('Most viewed today', 'Les plus vus aujourd\'hui')}</p>
          <ol className="mt-3 space-y-3">
            {top.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3">
                <span className="w-4 text-sm text-muted">{i + 1}</span>
                <img src={IMG(p.img)} alt="" className="h-12 w-10 shrink-0 object-cover" />
                <span className="flex-1 text-sm">{pName(p)}</span>
                <span className="text-sm tabular-nums text-muted">{[86, 64, 51, 38][i] + (tick % 5)} {tr('views', 'vues')}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className={card}>
          <p className={label}>{tr('New vs returning customers', 'Nouvelles et fidèles clientes')}</p>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full"><div className="bg-pink" style={{width: '68%'}} /><div className="flex-1 bg-ink" /></div>
          <div className="mt-3 flex justify-between text-sm"><span><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-pink" />{tr('New', 'Nouvelles')} · 68%</span><span><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-ink" />{tr('Returning', 'Fidèles')} · 32%</span></div>
          <p className="mt-4 text-xs leading-relaxed text-muted">{tr('Returning customers buy more often. A WhatsApp follow-up after each order helps bring them back.', 'Les clientes fidèles achètent plus souvent. Un message WhatsApp après chaque commande aide à les faire revenir.')}</p>
        </div>
      </div>
    </div>
  )
}
