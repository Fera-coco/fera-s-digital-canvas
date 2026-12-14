import {useCallback, useEffect, useMemo, useRef, useState, type ReactNode} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {BRAND, CATEGORIES, PERKS, PRODUCTS, type Product} from './content'

/* Shared storefront parts: concept bar, header, product grid, product sheet, bag and footer.
   Everything brand-specific (copy, products, prices, colours, fonts) lives in content.ts and styles.css. */

export const IMG = (n: string) => `${import.meta.env.BASE_URL}img/${n}.webp`
export const naira = (n: number) => '₦' + n.toLocaleString('en-NG')

const STUDIO_WA = '2348100350910'
export const studioLink = () =>
  `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(
    `Hi Fera, I saw your ${BRAND.name} concept store. I'd like an online store like this for my business.`,
  )}`
export const STUDIO_SITE = 'https://ferasstudio.vercel.app/storefronts'

/* ---------- cart ---------- */

export type Line = {key: string; id: string; option?: string; qty: number}

const priceOf = (p: Product, option?: string) => p.options?.find((o) => o.label === option)?.price ?? p.price

export function useCart() {
  const storeKey = `concept-cart-${BRAND.slug}`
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
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      {rootMargin: '0px 0px -6% 0px'},
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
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

/* ---------- concept bar + header ---------- */

export function ConceptBar() {
  return (
    <div className="bg-ink text-bg">
      <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-[0.72rem] font-medium tracking-wide sm:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="sparkle" className="h-3.5 w-3.5 text-accent" />
          <span className="sm:hidden">Fera's Studio concept store, not a real shop.</span>
          <span className="hidden sm:inline">A Fera's Studio concept store. Not a real shop, nothing is sold here.</span>
        </span>
        <a href={studioLink()} target="_blank" rel="noopener" className="underline decoration-accent underline-offset-2 hover:text-accent">
          Get one like this
        </a>
      </p>
    </div>
  )
}

const NAV = [
  ['Home', '#home'],
  ['Shop', '#shop'],
  ['Our story', '#story'],
  ['Delivery', '#delivery'],
] as const

export function Header({logo, cart, onCart, tone = 'solid'}: {logo: ReactNode; cart: Cart; onCart: () => void; tone?: 'solid' | 'glass'}) {
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    setBump(true)
    const t = setTimeout(() => setBump(false), 450)
    return () => clearTimeout(t)
  }, [cart.count])
  return (
    <header className={`sticky top-0 z-40 border-b border-line ${tone === 'glass' ? 'bg-bg/85 backdrop-blur-md' : 'bg-bg'}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <button
          type="button"
          className="-ml-2 grid h-11 w-11 place-items-center rounded-full lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
        <nav className="hidden flex-1 items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="nav-link text-sm font-medium">
              {label}
            </a>
          ))}
        </nav>
        <a href="#home" className="absolute left-1/2 -translate-x-1/2" aria-label={`${BRAND.name}, home`}>
          {logo}
        </a>
        <div className="flex flex-1 justify-end">
          <button
            type="button"
            onClick={onCart}
            className={`relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-soft ${bump ? 'bump' : ''}`}
            aria-label={`Open bag, ${cart.count} item${cart.count === 1 ? '' : 's'}`}
          >
            <Icon name="bag" className="h-6 w-6" />
            {cart.count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.68rem] font-bold text-accent-ink tabular-nums">
                {cart.count}
              </span>
            )}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`overflow-hidden border-line bg-bg transition-[max-height] duration-500 lg:hidden ${open ? 'max-h-80 border-t' : 'max-h-0'}`}
      >
        <ul className="px-4 py-3">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-3.5 font-display text-2xl last:border-0">
                {label}
                <Icon name="arrow" className="h-5 w-5 opacity-50" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

/* ---------- shop ---------- */

export function Shop({cart, onOpen, title, intro}: {cart: Cart; onOpen: (p: Product) => void; title: ReactNode; intro: string}) {
  const [cat, setCat] = useState<string>(CATEGORIES[0])
  const list = useMemo(() => (cat === CATEGORIES[0] ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)), [cat])
  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div data-reveal>
          <p className="eyebrow">The collection</p>
          <h2 className="mt-2 font-display text-[2.4rem] leading-[1.02] sm:text-6xl">{title}</h2>
          <p className="mt-3 max-w-md text-muted">{intro}</p>
        </div>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                cat === c ? 'border-ink bg-ink text-bg' : 'border-line hover:border-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {list.map((p, i) => (
          <li key={p.id} data-reveal style={{transitionDelay: `${(i % 4) * 70}ms`}}>
            <ProductCard p={p} onOpen={() => onOpen(p)} onAdd={() => (p.options ? onOpen(p) : cart.add(p.id, undefined))} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function ProductCard({p, onOpen, onAdd}: {p: Product; onOpen: () => void; onAdd: () => void}) {
  return (
    <article className="group">
      <div className="card-img relative overflow-hidden bg-soft">
        <button type="button" onClick={onOpen} className="block w-full" aria-label={`View ${p.name}`}>
          <img
            src={IMG(p.img)}
            alt={p.alt}
            loading="lazy"
            width={507}
            height={634}
            className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </button>
        {p.tag && <span className="tag absolute left-2.5 top-2.5">{p.tag}</span>}
        <button
          type="button"
          onClick={onAdd}
          className="absolute bottom-2.5 right-2.5 grid h-11 w-11 place-items-center rounded-full bg-bg text-ink shadow-md transition hover:bg-accent hover:text-accent-ink"
          aria-label={p.options ? `Choose options for ${p.name}` : `Add ${p.name} to bag`}
        >
          <Icon name="plus" className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>
      <button type="button" onClick={onOpen} className="mt-3 block w-full text-left">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">{p.category}</p>
        <h3 className="mt-1 text-[0.98rem] font-medium leading-snug sm:text-base">{p.name}</h3>
        <p className="mt-1 font-semibold tabular-nums">
          {p.options && new Set(p.options.map((o) => o.price)).size > 1 ? <span className="font-normal text-muted">from </span> : null}
          {naira(p.price)}
        </p>
      </button>
    </article>
  )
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
      <button type="button" className="fade-in absolute inset-0 bg-black/50" aria-label="Close" tabIndex={-1} onClick={onClose} />
      <div ref={ref} className="sheet-in relative max-h-[92svh] w-full overflow-y-auto rounded-t-[1.6rem] bg-bg sm:grid sm:max-w-4xl sm:grid-cols-2 sm:rounded-[1.2rem]">
        <img src={IMG(p.img)} alt={p.alt} className="aspect-[4/5] max-h-[36svh] w-full object-cover sm:max-h-none sm:h-full" />
        <div className="flex flex-col p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">{p.category}</p>
              <h3 id="sheet-title" className="mt-1 font-display text-3xl leading-tight">{p.name}</h3>
            </div>
            <button type="button" data-autofocus onClick={onClose} className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-soft" aria-label="Close">
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{naira(price)}</p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{p.note}</p>
          {p.options && (
            <fieldset className="mt-6">
              <legend className="mb-2.5 text-sm font-semibold">{p.optionLabel ?? 'Choose'}</legend>
              <div className="flex flex-wrap gap-2">
                {p.options.map((o) => (
                  <label key={o.label} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${option === o.label ? 'border-ink bg-ink text-bg' : 'border-line hover:border-ink'}`}>
                    <input type="radio" name="option" value={o.label} checked={option === o.label} onChange={() => setOption(o.label)} className="sr-only" />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <div className="mt-auto flex items-center gap-3 pt-7">
            <Stepper qty={qty} setQty={(q) => setQty(Math.max(1, q))} label={p.name} />
            <button
              type="button"
              onClick={() => {
                cart.add(p.id, option, qty)
                onAdded(p.name)
                onClose()
              }}
              className="btn-primary flex-1"
            >
              <Icon name="bag" className="h-5 w-5" />
              Add to bag · {naira(price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stepper({qty, setQty, label}: {qty: number; setQty: (n: number) => void; label: string}) {
  return (
    <div className="flex h-12 items-center rounded-full border border-line">
      <button type="button" onClick={() => setQty(qty - 1)} className="grid h-12 w-11 place-items-center" aria-label={`One less ${label}`}>
        <Icon name="minus" className="h-4 w-4" />
      </button>
      <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => setQty(qty + 1)} className="grid h-12 w-11 place-items-center" aria-label={`One more ${label}`}>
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
  const delivery = cart.total >= BRAND.freeDeliveryFrom || cart.total === 0 ? 0 : BRAND.deliveryFee
  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <button type="button" tabIndex={-1} aria-label="Close bag" onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-bg shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">Your bag {cart.count > 0 && <span className="text-muted">({cart.count})</span>}</h2>
          <button type="button" data-autofocus onClick={onClose} className="-mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-soft" aria-label="Close bag" tabIndex={open ? 0 : -1}>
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
            <p className="font-display text-2xl">Your bag is empty</p>
            <p className="text-sm text-muted">Add something you love and it will wait for you here.</p>
            <a href="#shop" onClick={onClose} className="btn-primary mt-2" tabIndex={open ? 0 : -1}>
              Start shopping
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
                      <p className="font-medium leading-snug">{p.name}</p>
                      {l.option && <p className="text-sm text-muted">{l.option}</p>}
                      <p className="mt-1 font-semibold tabular-nums">{naira(price * l.qty)}</p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex h-10 items-center rounded-full border border-line">
                          <button type="button" tabIndex={open ? 0 : -1} onClick={() => cart.setQty(l.key, l.qty - 1)} className="grid h-10 w-10 place-items-center" aria-label={`One less ${p.name}`}>
                            <Icon name="minus" className="h-4 w-4" />
                          </button>
                          <span className="w-5 text-center text-sm font-semibold tabular-nums">{l.qty}</span>
                          <button type="button" tabIndex={open ? 0 : -1} onClick={() => cart.setQty(l.key, l.qty + 1)} className="grid h-10 w-10 place-items-center" aria-label={`One more ${p.name}`}>
                            <Icon name="plus" className="h-4 w-4" />
                          </button>
                        </div>
                        <button type="button" tabIndex={open ? 0 : -1} onClick={() => cart.setQty(l.key, 0)} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-soft hover:text-ink" aria-label={`Remove ${p.name}`}>
                          <Icon name="trash" className="h-[1.1rem] w-[1.1rem]" />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="border-t border-line px-5 pb-6 pt-4">
              {BRAND.freeDeliveryFrom > 0 && (
                <p className="mb-3 rounded-lg bg-soft px-3 py-2 text-[0.82rem]">
                  {delivery === 0
                    ? 'You get free delivery in Lagos.'
                    : `Add ${naira(BRAND.freeDeliveryFrom - cart.total)} more for free delivery in Lagos.`}
                </p>
              )}
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{naira(cart.total)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Delivery in Lagos</dt><dd className="tabular-nums">{delivery === 0 ? 'Free' : naira(delivery)}</dd></div>
                <div className="flex justify-between pt-2 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{naira(cart.total + delivery)}</dd></div>
              </dl>
              <button type="button" tabIndex={open ? 0 : -1} onClick={() => setCheckout(true)} className="btn-primary mt-4 w-full">
                Checkout
                <Icon name="arrow" className="h-5 w-5" />
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                <Icon name="shield" className="h-4 w-4" /> Card, bank transfer or USSD at checkout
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
      <h3 className="mt-5 font-display text-3xl leading-tight">This is where your customer pays.</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
        {BRAND.name} is a concept store designed by Fera's Studio, so nothing is charged here. On a real store, this order of{' '}
        <strong className="text-ink tabular-nums">{naira(total)}</strong> would go to secure checkout with card, bank transfer or USSD, and the owner
        would get the order with the customer's address and phone number.
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {['Pay online, or send the order straight to WhatsApp', 'Delivery fee worked out from the area', 'An order email for you, a receipt for your customer'].map((t) => (
          <li key={t} className="flex gap-3">
            <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2.2} />
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-3 pt-8">
        <a href={studioLink()} target="_blank" rel="noopener" className="btn-primary w-full">
          <WhatsAppIcon className="h-5 w-5" />
          Get a store like this
        </a>
        <button type="button" onClick={onBack} className="w-full py-3 text-sm font-medium underline underline-offset-4">
          Back to my bag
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

export function Perks() {
  return (
    <section id="delivery" className="border-y border-line">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4">
        {PERKS.map((p) => (
          <li key={p.title} className="flex gap-4 py-6 sm:py-9 sm:pr-6" data-reveal>
            <Icon name={p.icon} className="h-7 w-7 shrink-0 text-accent-deep" />
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Footer({logo}: {logo: ReactNode}) {
  return (
    <footer className="bg-ink text-bg">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          {logo}
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-bg/70">{BRAND.footer}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bg/50">Shop</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[['Home', '#home'], ['Shop all', '#shop'], ['Our story', '#story'], ['Delivery', '#delivery']].map(([l, h]) => (
              <li key={h}><a href={h} className="text-bg/85 hover:text-accent">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bg/50">About this site</p>
          <p className="mt-3 text-sm leading-relaxed text-bg/80">
            {BRAND.name} is a concept store by Fera's Studio. The brand, products and prices are made up to show what your online store could look like.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={studioLink()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink">
              <WhatsAppIcon className="h-4 w-4" /> Get a store like this
            </a>
            <a href={STUDIO_SITE} className="inline-flex items-center gap-2 rounded-full border border-bg/30 px-4 py-2.5 text-sm font-medium hover:border-bg">
              More concepts
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-bg/15 px-4 py-5 text-center text-xs text-bg/55">
        Concept by <a href="https://ferasstudio.vercel.app" className="underline underline-offset-2 hover:text-accent">Fera's Studio</a> · Photos from Unsplash and Pexels
      </p>
    </footer>
  )
}
