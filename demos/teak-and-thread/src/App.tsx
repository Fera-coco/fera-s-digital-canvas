import {useEffect, useRef, useState, type CSSProperties} from 'react'
import {AREAS, DEPOSIT, FABRICS, FAMILY, PIECES, SET_FULL, SET_PRICE, piece, type AreaId, type Kind, type Option} from './content'
import {getLang, money, otherMoney, setLang, t2, tr, useLang} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {calm, useActive, useKeys, useOpenAtTop, useReveal} from './motion'
import {SPOTS} from './spots'
import {askSize, setCode, show, studioLink, useBag, type Bag} from './store'

const BASE = import.meta.env.BASE_URL
const pic = (name: string) => `${BASE}img/${name}.webp`
const pct = (n: number) => `${(n * 100).toFixed(3)}%`
const swatch = (s: string): CSSProperties => (s.startsWith('#') ? {background: s} : {backgroundImage: `url(${pic(s)})`})

function Swatches({options, value, onPick, big}: {options: Option[]; value: number; onPick: (n: number) => void; big?: boolean}) {
  return (
    <div className="swatches" data-big={big || undefined} role="group" aria-label={tr('Fabric or colour', 'Tissu ou couleur')}>
      {options.map((o, n) => (
        <button key={o.image} type="button" aria-pressed={n === value} aria-label={t2(o.name)} title={t2(o.name)} onClick={() => onPick(n)}>
          <i style={swatch(o.swatch)} />{big && <span>{t2(o.name)}</span>}
        </button>
      ))}
    </div>
  )
}

/* ---------- nav ---------- */

const LINKS = () => [
  ['home', tr('Home', 'Accueil')],
  ['fabrics', tr('Fabrics', 'Tissus')],
  ['set', tr('Full set', 'Salon complet')],
  ['shop', tr('Shop', 'Boutique')],
  ['delivery', tr('Delivery', 'Livraison')],
] as const

function Nav({count, onBag}: {count: number; onBag: () => void}) {
  const [open, setOpen] = useState(false)
  const links = LINKS()
  const [top, setTop] = useState(true)
  useEffect(() => { const on = () => setTop(window.scrollY < 40); on(); window.addEventListener('scroll', on, {passive: true}); return () => window.removeEventListener('scroll', on) }, [])
  const active = useActive(links.map((l) => l[0]))
  return (
    <header className="nav" data-open={open || undefined} data-top={(top && !open) || undefined}>
      <a className="brand" href="#home">Teak &amp; Thread</a>
      <nav aria-label={tr('Main menu', 'Menu principal')}>
        {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button type="button" className="lang" onClick={() => setLang(getLang() === 'en' ? 'fr' : 'en')} aria-label={tr('Passer en français', 'Switch to English')}>{tr('FR', 'EN')}</button>
      <button type="button" className="iconbtn" onClick={onBag} aria-label={tr(`Bag, ${count} pieces`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <b>{count}</b>}</button>
      <button type="button" className="iconbtn burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={tr('Menu', 'Menu')}><Icon name={open ? 'close' : 'menu'} /></button>
    </header>
  )
}

/* ---------- the parlour: both chairs change fabric every few seconds ---------- */

function Hero() {
  const [n, set] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let on = true
    const all = FABRICS.flatMap((f) => ['L', 'R'].map((s) => { const i = new Image(); i.src = pic(`${s}-${f.id}`); return i.decode().catch(() => undefined) }))
    void Promise.all(all).then(() => on && setReady(true))
    return () => { on = false }
  }, [])
  useEffect(() => {
    if (!ready || calm()) return
    const t = setInterval(() => { if (!document.hidden) set((x) => (x + 1) % FABRICS.length) }, 3200)
    return () => clearInterval(t)
  }, [ready])
  return (
    <section className="hero" id="home">
      <div className="scene" aria-hidden="true">
        {(['L', 'R'] as const).map((s) => (
          <div key={s} className={`seat seat-${s}`} style={{left: pct(SPOTS[s][0]), top: pct(SPOTS[s][1]), width: pct(SPOTS[s][2]), height: pct(SPOTS[s][3])}}>
            {FABRICS.map((f, k) => (k === 0 || ready) && <img key={f.id} src={pic(`${s}-${f.id}`)} alt="" data-on={k === n || undefined} />)}
          </div>
        ))}
      </div>
      <div className="intro">
        <h1>{tr('Furniture made in Lagos for your parlour', 'Des meubles faits à Lagos pour votre salon')}</h1>
        <p>{tr('Sofas and teak chairs in aso oke, adire, ankara and velvet.', 'Canapés et fauteuils en teck, en aso oke, adire, wax et velours.')}</p>
        <a className="btn gold" href="#fabrics">{tr('Choose your fabric', 'Choisir votre tissu')}<Icon name="arrow" /></a>
      </div>
    </section>
  )
}

/* ---------- pick a fabric, the chair changes ---------- */

function Fabrics({value, onPick, onAdd}: {value: number; onPick: (n: number) => void; onAdd: (id: string, n: number) => void}) {
  const chair = piece('chair')
  const [done, flash] = useFlash()
  return (
    <section className="fabrics" id="fabrics">
      <div className="bigchair">{chair.options.map((o, n) => <img key={o.image} src={pic(o.image)} alt={n === value ? `${t2(chair.name)}, ${t2(o.name)}` : ''} data-on={n === value || undefined} width={700} height={700} />)}</div>
      <div>
        <h2>{tr('Pick the fabric you want on your chair', 'Choisissez le tissu de votre fauteuil')}</h2>
        <p className="lead">{tr('The frame is teak. Choose a fabric and we make it for you in 3 weeks.', 'La structure est en teck. Choisissez un tissu et nous le fabriquons en 3 semaines.')}</p>
        <Swatches big options={chair.options} value={value} onPick={onPick} />
        <p className="about" aria-live="polite">{t2(FABRICS[value].about!)}</p>
        <div className="buy"><strong>{money(chair.price)} <span>{otherMoney(chair.price)}</span></strong><button type="button" className="btn" onClick={() => { onAdd('chair', value); flash() }}>{done ? <><Icon name="check" />{tr('Added', 'Ajouté')}</> : tr('Add to bag', 'Ajouter au panier')}</button></div>
      </div>
    </section>
  )
}

function useFlash(): [boolean, () => void] {
  const [on, set] = useState(false)
  useEffect(() => { if (!on) return; const t = setTimeout(() => set(false), 1600); return () => clearTimeout(t) }, [on])
  return [on, () => set(true)]
}

/* ---------- the full set ---------- */

function FullSet({chair, setChair, onOrder}: {chair: number; setChair: (n: number) => void; onOrder: (sofa: number, chair: number) => void}) {
  const [sofa, setSofa] = useState(0)
  const p = {sofa: piece('sofa'), chair: piece('chair'), console: piece('console'), table: piece('table')}
  return (
    <section className="set" id="set">
      <h2 data-reveal>{tr(`Buy the full parlour set and save ${money(SET_FULL - SET_PRICE)}`, `Achetez le salon complet et économisez ${money(SET_FULL - SET_PRICE)}`)}</h2>
      <div className="tiles">
        <div className="tile sofa"><img key={sofa} src={pic(p.sofa.options[sofa].image)} alt={t2(p.sofa.options[sofa].name)} loading="lazy" /><div><h3>{t2(p.sofa.name)}</h3><Swatches options={p.sofa.options} value={sofa} onPick={setSofa} /></div></div>
        <div className="tile"><img key={chair} src={pic(p.chair.options[chair].image)} alt={t2(p.chair.options[chair].name)} loading="lazy" /><div><h3>{tr('Two teak armchairs', 'Deux fauteuils en teck')}</h3><Swatches options={p.chair.options} value={chair} onPick={setChair} /></div></div>
        <div className="tile low"><img src={pic('console')} alt="" loading="lazy" /><div><h3>{t2(p.console.name)}</h3></div></div>
        <div className="tile low"><img src={pic('table')} alt="" loading="lazy" /><div><h3>{t2(p.table.name)}</h3></div></div>
      </div>
      <div className="setbuy">
        <p><strong>{money(SET_PRICE)}</strong> <s>{money(SET_FULL)}</s></p>
        <button type="button" className="btn gold" onClick={() => onOrder(sofa, chair)}>{tr('Order this set', 'Commander ce salon')}</button>
      </div>
    </section>
  )
}

/* ---------- shop ---------- */

function Product({id, onAdd}: {id: string; onAdd: (id: string, n: number) => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [done, flash] = useFlash()
  return (
    <li>
      <div className="pic"><img key={n} src={pic(p.options[n].image)} alt={`${t2(p.name)}, ${t2(p.options[n].name)}`} loading="lazy" width={700} height={700} /></div>
      <h3>{t2(p.name)}</h3>
      <p className="price">{money(p.price)} <span>{p.size}</span></p>
      <div className="row">
        {p.options.length > 1 ? <Swatches options={p.options} value={n} onPick={setN} /> : <span className="only">{t2(p.options[0].name)}</span>}
        <button type="button" className="add" data-done={done || undefined} aria-label={tr(`Add ${p.name[0]} to bag`, `Ajouter au panier : ${p.name[1]}`)} onClick={() => { onAdd(id, n); flash() }}><Icon name={done ? 'check' : 'plus'} /></button>
      </div>
    </li>
  )
}

function Shop({onAdd}: {onAdd: (id: string, n: number) => void}) {
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const kinds: [Kind | 'all', string][] = [['all', tr('Everything', 'Tout')], ['seats', tr('Seats', 'Assises')], ['tables', tr('Tables', 'Tables')], ['soft', tr('Cushions and rugs', 'Coussins et tapis')]]
  return (
    <section className="shop" id="shop">
      <div className="shophead" data-reveal>
        <h2>{tr('Everything for the parlour', 'Tout pour le salon')}</h2>
        <div className="kinds">{kinds.map(([k, name]) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{name}</button>)}</div>
      </div>
      <ul className="grid">{PIECES.filter((p) => kind === 'all' || p.kind === kind).map((p) => <Product key={p.id} id={p.id} onAdd={onAdd} />)}</ul>
    </section>
  )
}

/* ---------- delivery ---------- */

function Delivery() {
  const part = Math.round(DEPOSIT * 100)
  return (
    <section className="delivery" id="delivery">
      <div className="photo"><img src={`${FAMILY}1200`} srcSet={`${FAMILY}700 700w, ${FAMILY}1200 1200w, ${FAMILY}1800 1800w`} sizes="(max-width:760px) 100vw, 50vw" alt={tr('A family playing together in their parlour', 'Une famille joue ensemble dans son salon')} loading="lazy" /></div>
      <div className="info">
        <h2>{tr('Delivery and payment', 'Livraison et paiement')}</h2>
        <dl>
          <div><dt>{tr('Sofas, chairs and TV consoles', 'Canapés, fauteuils et meubles TV')}</dt><dd>{tr(`Made for you in 3 weeks. Pay ${part}% to start and ${100 - part}% before delivery.`, `Fabriqués pour vous en 3 semaines. Payez ${part} % au départ et ${100 - part} % avant la livraison.`)}</dd></div>
          <div><dt>{tr('Tables, cushions and rugs', 'Tables, coussins et tapis')}</dt><dd>{tr('Ready now. We send them in 1 to 3 days.', 'Disponibles. Nous les envoyons en 1 à 3 jours.')}</dd></div>
          <div><dt>Lagos</dt><dd>{tr(`From ${money(6000)}. We carry it in and set it up for you.`, `À partir de ${money(6000)}. Nous livrons et installons chez vous.`)}</dd></div>
          <div><dt>{tr('Other states and Cotonou', 'Autres États et Cotonou')}</dt><dd>{tr('We confirm the delivery fee on WhatsApp.', 'Nous confirmons le prix de la livraison sur WhatsApp.')}</dd></div>
        </dl>
        <h3>{tr('Not sure which sofa will fit?', 'Vous ne savez pas quel canapé choisir ?')}</h3>
        <a className="btn white" href={askSize()} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Send us your parlour size', 'Envoyez la taille de votre salon')}</a>
      </div>
    </section>
  )
}

/* ---------- bag ---------- */

function BagPanel({bag, open, onClose}: {bag: Bag; open: boolean; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])
  return (
    <dialog ref={ref} className="bag" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} aria-label={tr('Your bag', 'Votre panier')}>
      <div className="bagin">
        <div className="baghead"><h2>{tr('Your bag', 'Votre panier')}</h2><button type="button" className="iconbtn" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
        {!bag.lines.length ? <p className="none">{tr('Your bag is empty. Add a piece from the shop or order the full set.', 'Votre panier est vide. Ajoutez une pièce de la boutique ou commandez le salon complet.')}</p> : (
          <>
            <ul className="lines">
              {bag.lines.map((l) => {
                const p = show(l)
                return (
                  <li key={`${l.id}-${l.colour}`}>
                    <img src={pic(p.image)} alt="" />
                    <div><b>{p.name}</b><span>{p.detail}</span><span>{money(p.price * l.qty)}</span></div>
                    <div className="qty">
                      <button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => bag.change(l.id, l.colour, -1)}><Icon name="minus" /></button>
                      <span>{l.qty}</span>
                      <button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => bag.change(l.id, l.colour, 1)}><Icon name="plus" /></button>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="form">
              <label>{tr('Deliver to', 'Livrer à')}
                <select value={bag.area} onChange={(e) => bag.setArea(e.target.value as AreaId)}>{AREAS.map((a) => <option key={a.id} value={a.id}>{t2(a.name)}</option>)}</select>
              </label>
              <label>{tr('Your name', 'Votre nom')}<input value={bag.name} onChange={(e) => bag.setName(e.target.value)} autoComplete="name" /></label>
              <label>{tr('Address', 'Adresse')}<input value={bag.address} onChange={(e) => bag.setAddress(e.target.value)} autoComplete="street-address" /></label>
            </div>
            <dl className="sums">
              <div><dt>{tr('Pieces', 'Articles')}</dt><dd>{money(bag.goods)}</dd></div>
              <div><dt>{tr('Delivery', 'Livraison')}</dt><dd>{bag.delivery === null ? tr('We confirm on WhatsApp', 'Confirmé sur WhatsApp') : money(bag.delivery)}</dd></div>
              <div className="big"><dt>Total</dt><dd>{money(bag.total)}</dd></div>
              {bag.later > 0 && <div><dt>{tr('Pay now', 'À payer maintenant')}</dt><dd>{money(bag.now)}</dd></div>}
              {bag.later > 0 && <div><dt>{tr('Pay before delivery', 'À payer avant la livraison')}</dt><dd>{money(bag.later)}</dd></div>}
            </dl>
            <a className="btn full" href={bag.link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a>
            <p className="small">{tr('You pay by bank transfer after we confirm your order.', 'Vous payez par virement ou Mobile Money après confirmation de la commande.')}</p>
          </>
        )}
      </div>
    </dialog>
  )
}

export default function App() {
  useLang()
  useReveal()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [open, setOpen] = useState(false)
  const [chair, setChair] = useState(2)
  return (
    <>
      <Nav count={bag.count} onBag={() => setOpen(true)} />
      <main>
        <Hero />
        <Fabrics value={chair} onPick={setChair} onAdd={bag.add} />
        <FullSet chair={chair} setChair={setChair} onOrder={(s, c) => { bag.add('set', setCode(s, c)); setOpen(true) }} />
        <Shop onAdd={bag.add} />
        <Delivery />
      </main>
      <footer>
        <a className="brand" href="#home">Teak &amp; Thread</a>
        <span>{tr('Showroom in Ikeja, Lagos', 'Showroom à Ikeja, Lagos')}</span>
        <a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a>
        <a className="credit" href="https://ferasstudio.vercel.app/websites">Website by Fera's Studio</a>
      </footer>
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
