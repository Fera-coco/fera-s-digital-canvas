import {useCallback, useEffect, useRef, useState} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {BRAND, PRODUCTS, type Product} from './content'
import {catName, getLang, money, optLabel, optValue, pName, pNote, tr} from './i18n'

/* Shared storefront parts: cart, product sheet, bag, demo checkout and toast.
   Each store's own layout lives in App.tsx; products and prices in content.ts. */

export const IMG = (n: string) => (n.startsWith('data:') ? n : `${import.meta.env.BASE_URL}img/${n}.webp`)
export const naira = money

const STUDIO_WA = '2348100350910'
export const studioLink = () =>
  `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(
    `Hi Fera, I saw the ${BRAND.name} store you built. I'd like an online store like this for my business.`,
  )}`

/* ---------- cart ---------- */

export type Line = {key: string; id: string; option?: string; qty: number}

export const priceOf = (p: Product, option?: string) => p.options?.find((o) => o.label === option)?.price ?? p.price

export function useCart() {
  const storeKey = `demo-cart-${BRAND.slug}`
  const [lines, setLines] = useState<Line[]>(() => {
    try {
      const raw = localStorage.getItem(storeKey)
      return raw ? (JSON.parse(raw) as Line[]).filter((l) => PRODUCTS.some((p) => p.id === l.id)) : []
    } catch {
      return []
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(storeKey, JSON.stringify(lines))
    } catch {
      /* storage unavailable */
    }
  }, [lines, storeKey])

  const add = useCallback((id: string, option: string | undefined, qty = 1) => {
    const key = option ? `${id}::${option}` : id
    setLines((ls) => {
      const hit = ls.find((l) => l.key === key)
      return hit ? ls.map((l) => (l.key === key ? {...l, qty: l.qty + qty} : l)) : [...ls, {key, id, option, qty}]
    })
  }, [])
  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? {...l, qty} : l))))
  }, [])
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const total = lines.reduce((s, l) => {
    const p = PRODUCTS.find((x) => x.id === l.id)
    return p ? s + priceOf(p, l.option) * l.qty : s
  }, 0)
  return {lines, add, setQty, count, total, clear: () => setLines([])}
}
export type Cart = ReturnType<typeof useCart>

/* ---------- small hooks ---------- */

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      {rootMargin: '0px 0px -6% 0px'},
    )
    const scan = () => document.querySelectorAll('[data-reveal]:not(.in):not([data-seen])').forEach((el) => { el.setAttribute('data-seen', ''); io.observe(el) })
    scan()
    /* Pages and filtered grids add new tiles later, so keep watching. */
    const mo = new MutationObserver(scan)
    mo.observe(document.body, {childList: true, subtree: true})
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const last = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      last?.focus?.()
    }
  }, [open, onClose])
  return ref
}

/* ---------- product sheet ---------- */

export function ProductSheet({p, onClose, cart, onAdded}: {p: Product | null; onClose: () => void; cart: Cart; onAdded: (name: string) => void}) {
  const open = !!p
  const ref = useDialog(open, onClose)
  const [option, setOption] = useState<string | undefined>()
  const [qty, setQty] = useState(1)
  useEffect(() => {
    setOption(p?.options?.[0]?.label)
    setQty(1)
  }, [p])
  if (!p) return null
  const price = priceOf(p, option)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
      <button type="button" className="fade-in absolute inset-0 bg-black/50" aria-label={tr('Close', 'Fermer')} tabIndex={-1} onClick={onClose} />
      <div ref={ref} className="sheet-in relative max-h-[92svh] w-full overflow-y-auto rounded-t-[1.6rem] bg-bg sm:grid sm:max-w-4xl sm:grid-cols-2 sm:rounded-[1.2rem]">
        <img src={IMG(p.img)} alt={p.alt} className="h-[38svh] w-full bg-soft object-contain sm:h-full" />
        <div className="flex flex-col p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">{catName(p.category)}</p>
              <h3 id="sheet-title" className="mt-1 font-display text-3xl leading-tight">{pName(p)}</h3>
            </div>
            <button type="button" data-autofocus onClick={onClose} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-soft" aria-label={tr('Close', 'Fermer')}>
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{naira(price)}</p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{pNote(p)}</p>
          {p.options && (
            <fieldset className="mt-6">
              <legend className="mb-2.5 text-sm font-semibold">{optLabel(p.optionLabel)}</legend>
              <div className="flex flex-wrap gap-2">
                {p.options.map((o) => (
                  <label key={o.label} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${option === o.label ? 'border-ink bg-ink text-bg' : 'border-line hover:border-ink'}`}>
                    <input type="radio" name="option" value={o.label} checked={option === o.label} onChange={() => setOption(o.label)} className="sr-only" />
                    {optValue(o.label)}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <div className="mt-auto flex items-center gap-3 pt-7">
            <Stepper qty={qty} setQty={(q) => setQty(Math.max(1, q))} label={pName(p)} />
            <button
              type="button"
              onClick={() => {
                cart.add(p.id, option, qty)
                onAdded(pName(p))
                onClose()
              }}
              className="btn-primary flex-1"
            >
              <Icon name="bag" className="h-5 w-5" />
              {tr('Add to bag', 'Ajouter au panier')} · {naira(price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Stepper({qty, setQty, label}: {qty: number; setQty: (n: number) => void; label: string}) {
  return (
    <div className="flex h-12 items-center rounded-full border border-line">
      <button type="button" onClick={() => setQty(qty - 1)} className="grid h-12 w-11 place-items-center" aria-label={`${tr('One less', 'Un de moins')} ${label}`}>
        <Icon name="minus" className="h-4 w-4" />
      </button>
      <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => setQty(qty + 1)} className="grid h-12 w-11 place-items-center" aria-label={`${tr('One more', 'Un de plus')} ${label}`}>
        <Icon name="plus" className="h-4 w-4" />
      </button>
    </div>
  )
}

/* ---------- bag ---------- */

export function Bag({open, onClose, cart}: {open: boolean; onClose: () => void; cart: Cart}) {
  const ref = useDialog(open, onClose)
  const [checkout, setCheckout] = useState(false)
  useEffect(() => {
    if (!open) setCheckout(false)
  }, [open])
  /* The customer picks where it's going. Only Lagos gets free delivery over the threshold. */
  const ZONES = [
    {id: 'lagos', label: tr('Lagos · same day', 'Lagos · le jour même'), fee: BRAND.deliveryFee, free: true},
    {id: 'nigeria', label: tr('Rest of Nigeria · 2 to 4 days', 'Reste du Nigeria · 2 à 4 jours'), fee: 7000, free: false},
    {id: 'benin', label: tr('Cotonou and Benin · 3 to 5 days', 'Cotonou et Bénin · 3 à 5 jours'), fee: 12000, free: false},
    {id: 'pickup', label: tr('Pick up in Lekki · free', 'Retrait à Lekki · gratuit'), fee: 0, free: false},
  ]
  const [zone, setZone] = useState(() => (getLang() === 'fr' ? 'benin' : 'lagos'))
  const z = ZONES.find((x) => x.id === zone) ?? ZONES[0]
  const delivery = cart.total === 0 || (z.free && cart.total >= BRAND.freeDeliveryFrom) ? 0 : z.fee
  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <button type="button" tabIndex={-1} aria-label={tr('Close bag', 'Fermer le panier')} onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={tr('Your bag', 'Votre panier')}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-bg shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">{tr('Your bag', 'Votre panier')} {cart.count > 0 && <span className="text-muted">({cart.count})</span>}</h2>
          <button type="button" data-autofocus onClick={onClose} className="-mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-soft" aria-label={tr('Close bag', 'Fermer le panier')} tabIndex={open ? 0 : -1}>
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        {checkout ? (
          <ConceptCheckout total={cart.total + delivery} onBack={() => setCheckout(false)} />
        ) : cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-soft">
              <Icon name="bag" className="h-7 w-7" />
            </span>
            <p className="font-display text-2xl">{tr('Your bag is empty', 'Votre panier est vide')}</p>
            <p className="text-sm text-muted">{tr('Add something you love and it will wait for you here.', 'Ajoutez ce que vous aimez, il vous attendra ici.')}</p>
            <a href="#/shop" onClick={onClose} className="btn-primary mt-2" tabIndex={open ? 0 : -1}>
              {tr('Start shopping', 'Voir la boutique')}
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {cart.lines.map((l) => {
                const p = PRODUCTS.find((x) => x.id === l.id)!
                const price = priceOf(p, l.option)
                return (
                  <li key={l.key} className="flex gap-4 py-4">
                    <img src={IMG(p.img)} alt="" className="h-28 w-[5.6rem] shrink-0 object-cover" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="font-medium leading-snug">{pName(p)}</p>
                      {l.option && <p className="text-sm text-muted">{optValue(l.option)}</p>}
                      <p className="mt-1 font-semibold tabular-nums">{naira(price * l.qty)}</p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex h-10 items-center rounded-full border border-line">
                          <button type="button" tabIndex={open ? 0 : -1} onClick={() => cart.setQty(l.key, l.qty - 1)} className="grid h-10 w-10 place-items-center" aria-label={`${tr('One less', 'Un de moins')} ${pName(p)}`}>
                            <Icon name="minus" className="h-4 w-4" />
                          </button>
                          <span className="w-5 text-center text-sm font-semibold tabular-nums">{l.qty}</span>
                          <button type="button" tabIndex={open ? 0 : -1} onClick={() => cart.setQty(l.key, l.qty + 1)} className="grid h-10 w-10 place-items-center" aria-label={`${tr('One more', 'Un de plus')} ${pName(p)}`}>
                            <Icon name="plus" className="h-4 w-4" />
                          </button>
                        </div>
                        <button type="button" tabIndex={open ? 0 : -1} onClick={() => cart.setQty(l.key, 0)} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-soft hover:text-ink" aria-label={`${tr('Remove', 'Retirer')} ${pName(p)}`}>
                          <Icon name="trash" className="h-[1.1rem] w-[1.1rem]" />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="border-t border-line px-5 pb-6 pt-4">
              <label className="mb-3 block text-[0.8rem] font-semibold" htmlFor="zone">{tr('Deliver to', 'Livrer à')}</label>
              <select id="zone" value={zone} onChange={(e) => setZone(e.target.value)} className="mb-3 h-11 w-full rounded-lg border border-line bg-white px-3 text-sm">
                {ZONES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
              {z.free && (
                <p className="mb-3 rounded-lg bg-soft px-3 py-2 text-[0.82rem]">
                  {delivery === 0
                    ? tr('You get free delivery in Lagos.', 'La livraison à Lagos est offerte.')
                    : tr(`Add ${naira(BRAND.freeDeliveryFrom - cart.total)} more for free delivery in Lagos.`, `Encore ${naira(BRAND.freeDeliveryFrom - cart.total)} pour la livraison offerte à Lagos.`)}
                </p>
              )}
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between"><dt className="text-muted">{tr('Subtotal', 'Sous-total')}</dt><dd className="tabular-nums">{naira(cart.total)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">{zone === 'pickup' ? tr('Pick up', 'Retrait') : tr('Delivery', 'Livraison')}</dt><dd className="tabular-nums">{delivery === 0 ? tr('Free', 'Offert') : naira(delivery)}</dd></div>
                <div className="flex justify-between pt-2 text-base font-semibold"><dt>{tr('Total', 'Total')}</dt><dd className="tabular-nums">{naira(cart.total + delivery)}</dd></div>
              </dl>
              <button type="button" tabIndex={open ? 0 : -1} onClick={() => setCheckout(true)} className="btn-primary mt-4 w-full">
                {tr('Checkout', 'Commander')}
                <Icon name="arrow" className="h-5 w-5" />
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                <Icon name="shield" className="h-4 w-4" /> {tr('Card, bank transfer or USSD at checkout', 'Carte, virement ou Mobile Money au paiement')}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function ConceptCheckout({total, onBack}: {total: number; onBack: () => void}) {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-6 py-8">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-ink">
        <Icon name="sparkle" className="h-6 w-6" />
      </span>
      <h3 className="mt-5 font-display text-3xl leading-tight">{tr('This is where your customer pays.', 'Ici, votre cliente paie.')}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
        {tr("This is a demo store built by Fera's Studio, so nothing is charged here. On a real store, this order of ", "Ceci est une boutique de démonstration de Fera's Studio, rien n'est débité. Sur une vraie boutique, cette commande de ")}
        <strong className="text-ink tabular-nums">{naira(total)}</strong>
        {tr(" would go to secure checkout with card, bank transfer or USSD, and the owner would get the order with the customer's address and phone number.", " passerait par un paiement sécurisé par carte, virement ou Mobile Money, et la gérante recevrait la commande avec l'adresse et le numéro de la cliente.")}
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {[tr('Pay online, or send the order straight to WhatsApp', 'Payer en ligne, ou envoyer la commande sur WhatsApp'), tr('Delivery fee worked out from the area', 'Frais de livraison calculés selon le quartier'), tr('An order email for you, a receipt for your customer', 'Un e-mail de commande pour vous, un reçu pour la cliente')].map((t) => (
          <li key={t} className="flex gap-3">
            <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2.2} />
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-3 pt-8">
        <a href={studioLink()} target="_blank" rel="noopener" className="btn-primary w-full">
          <WhatsAppIcon className="h-5 w-5" />
          {tr('Get a store like this', 'Avoir une boutique comme celle-ci')}
        </a>
        <button type="button" onClick={onBack} className="w-full py-3 text-sm font-medium underline underline-offset-4">
          {tr('Back to my bag', 'Retour au panier')}
        </button>
      </div>
    </div>
  )
}

/* ---------- toast, perks, footer ---------- */

export function Toast({msg}: {msg: string | null}) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      {msg && (
        <p className="toast-in flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg shadow-xl">
          <Icon name="check" className="h-4 w-4 text-accent" strokeWidth={2.4} />
          {msg}
        </p>
      )}
    </div>
  )
}

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  const show = useCallback((m: string) => {
    setMsg(m)
    clearTimeout(t.current)
    t.current = setTimeout(() => setMsg(null), 2200)
  }, [])
  return [msg, show] as const
}
