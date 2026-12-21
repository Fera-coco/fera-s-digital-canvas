import {useState} from 'react'
import {Icon} from '../icons'
import {PRODUCTS} from '../content'
import {IMG, Stepper, naira, priceOf} from '../store'
import {catName, optLabel, optValue, pDetail, pName, pNote, tr} from '../i18n'
import {useShared} from '../demoState'
import {Tile} from './Shop'
import type {StoreKit} from '../App'

const CAT_HREF: Record<string, string> = {Wigs: '#/shop/wigs', Extensions: '#/shop/extensions', Ponytails: '#/shop/ponytails'}

/* Full product page: big photo, options, quantity and add to bag, then similar products. */
export function ProductPage({id, kit}: {id: string; kit: StoreKit}) {
  const p = PRODUCTS.find((x) => x.id === id)
  const {soldOut} = useShared()
  const [option, setOption] = useState(p?.options?.[0]?.label)
  const [qty, setQty] = useState(1)

  if (!p)
    return (
      <section className="px-6 py-24 text-center">
        <h1 className="disp text-3xl">{tr('Product not found', 'Produit introuvable')}</h1>
        <a href="#/shop" className="btn-line mt-6">{tr('Back to the shop', 'Retour à la boutique')}</a>
      </section>
    )

  const out = soldOut.includes(p.id)
  const price = priceOf(p, option)
  const similar = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4)

  return (
    <>
      <nav aria-label={tr('Breadcrumb', "Fil d'Ariane")} className="mx-auto flex max-w-6xl items-center gap-2 px-4 pt-6 text-[0.75rem] text-muted sm:px-8">
        <a href="#/shop" className="hover:text-ink">{tr('Shop', 'Boutique')}</a>
        <Icon name="arrow" className="h-3 w-3" strokeWidth={1.5} />
        <a href={CAT_HREF[p.category]} className="hover:text-ink">{catName(p.category)}</a>
        <Icon name="arrow" className="h-3 w-3" strokeWidth={1.5} />
        <span className="truncate text-ink">{pName(p)}</span>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 pt-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="relative overflow-hidden bg-soft">
          <img src={IMG(p.img)} alt={p.alt} className={`aspect-[4/5] w-full ${p.contain ? 'bg-white object-contain p-4' : 'object-cover object-top'} ${out ? 'opacity-50 grayscale' : ''}`} />
          {(out || p.tag) && <span className={`caps absolute left-3 top-3 px-2.5 py-1.5 !text-[0.58rem] ${out ? 'bg-ink text-white' : 'bg-white'}`}>{out ? tr('Sold out', 'Épuisé') : tr(p.tag!, p.tag === 'New' ? 'Nouveau' : 'Meilleure vente')}</span>}
        </div>

        <div className="lg:sticky lg:top-24 lg:h-fit">
          <p className="caps text-pink">{catName(p.category)}</p>
          <h1 className="mt-2 font-display text-[2.1rem] leading-tight sm:text-5xl">{pName(p)}</h1>
          <p className="mt-1 text-sm text-muted">{pDetail(p)}</p>
          <p className="mt-4 font-display text-3xl tabular-nums">{naira(price)}</p>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">{pNote(p)}</p>

          {p.options && (
            <fieldset className="mt-7">
              <legend className="mb-3 text-sm font-semibold">{optLabel(p.optionLabel)}</legend>
              <div className="flex flex-wrap gap-2">
                {p.options.map((o) => (
                  <label key={o.label} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm transition ${option === o.label ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>
                    <input type="radio" name="option" value={o.label} checked={option === o.label} onChange={() => setOption(o.label)} className="sr-only" />
                    {optValue(o.label)}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {out ? (
            <p className="mt-8 border border-line p-4 text-sm text-muted">{tr('Sold out right now. Message us on WhatsApp and we will tell you when it is back.', 'Épuisé pour le moment. Écrivez-nous sur WhatsApp, nous vous prévenons dès son retour.')}</p>
          ) : (
            <div className="mt-8 flex items-center gap-3">
              <Stepper qty={qty} setQty={(q) => setQty(Math.max(1, q))} label={pName(p)} />
              <button type="button" onClick={() => kit.add(p, option, qty)} className="btn-primary flex-1">
                <Icon name="bag" className="h-5 w-5" />
                {tr('Add to bag', 'Ajouter au panier')} · {naira(price * qty)}
              </button>
            </div>
          )}

          <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
            {[
              ['truck', tr('Same-day delivery in Lagos if you order by 12pm. Nationwide in 2 to 4 days.', 'Livraison rapide si vous commandez avant 12 h. Partout en 2 à 4 jours.')],
              ['shield', tr('100% raw hair, single donor. Colour it, curl it, keep it for years.', '100 % cheveux bruts, donneuse unique. Colorez-la, bouclez-la, gardez-la des années.')],
              ['calendar', tr('Want it installed? Book an install after you order.', 'Envie d\'une pose ? Réservez après votre commande.')],
            ].map(([i, t]) => (
              <li key={i} className="flex gap-3"><Icon name={i} className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} /><span className="text-muted">{t}</span></li>
            ))}
          </ul>
          <a href="#/book" className="mt-4 inline-block text-sm underline underline-offset-4">{tr('Book an install', 'Réserver une pose')}</a>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="mx-auto max-w-6xl border-t border-line px-4 py-14 sm:px-8">
          <h2 className="disp text-center text-[1.6rem] sm:text-3xl">{tr('You may also like', 'Vous aimerez aussi')}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {similar.map((x) => <li key={x.id}><Tile p={x} onOpen={() => kit.open(x)} /></li>)}
          </ul>
        </section>
      )}
    </>
  )
}
