import {useMemo, useState, type CSSProperties} from 'react'
import {AREAS, BATTERIES, DEVICES, HERO, HOME, PIECES, charges, photo, pick, piece, smallSet, type DeviceId, type Kind} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useCount, useKeys, useOpenAtTop} from './motion'
import {Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {askLink, keyOf, show, studioLink, useBag, type Bag, type NewLine} from './store'

type Add = (l: NewLine, n?: number) => void
const KINDS: [Kind, Two][] = [['power', ['Batteries', 'Batteries']], ['air', ['Fans and lights', 'Ventilos et lampes']], ['sound', ['Sound and watches', 'Son et montres']], ['small', ['Chargers', 'Chargeurs']]]
const go = (id: string) => document.getElementById(id)?.scrollIntoView()
const img = (id: string, w: number, h: number) => { const p = piece(id); return photo(p.options[0].image, w, `&h=${h}${p.crop ?? ''}`) }

/* ---------- store bar: search, departments, cart ---------- */

function Bar({q, setQ, kind, setKind, bag, onCart}: {q: string; setQ: (s: string) => void; kind: Kind | 'all'; setKind: (k: Kind | 'all') => void; bag: Bag; onCart: () => void}) {
  return (
    <header className="bar">
      <div className="one">
        <a className="logo" href="#home">Volt</a>
        <form role="search" onSubmit={(e) => { e.preventDefault(); go('shop') }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500 21 21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          <input type="search" value={q} placeholder={tr('Search power banks, fans, headphones', 'Chercher batteries, ventilos, casques')} aria-label={tr('Search the shop', 'Chercher dans la boutique')} onChange={(e) => { setQ(e.target.value); setKind('all') }} />
          <button type="submit">{tr('Search', 'Chercher')}</button>
        </form>
        <Lang />
        <button type="button" className="cart" onClick={onCart} aria-label={tr(`Cart, ${bag.count} items`, `Panier, ${bag.count} articles`)}><Icon name="bag" /><span>{tr('Cart', 'Panier')}<b>{money(bag.goods)}</b></span>{bag.count > 0 && <i>{bag.count}</i>}</button>
      </div>
      <nav aria-label={tr('Departments', 'Rayons')}>
        <a href="#home">{tr('Home', 'Accueil')}</a>
        {KINDS.map(([k, name]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); setQ(''); go('shop') }}>{t2(name)}</button>)}
        <a href="#compare">{tr('Compare batteries', 'Comparer')}</a>
        <a href="#delivery">{tr('Delivery', 'Livraison')}</a>
      </nav>
    </header>
  )
}

/* ---------- which battery do you need ---------- */

function Hero({onAdd}: {onAdd: Add}) {
  const [on, setOn] = useState<DeviceId[]>(['phone'])
  const [hours, setHours] = useState(10)
  const [done, flash] = useFlash()
  const flip = (id: DeviceId) => setOn((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]))
  const r = pick(on, hours)
  const p = piece(r.best.id)
  const price = useCount(on.length ? p.price : 0)
  const h = Math.floor(r.lasts)
  const lasts = h >= 48 ? tr(`${Math.floor(h / 24)} days`, `${Math.floor(h / 24)} jours`) : tr(`${h} hours`, `${h} heures`)
  return (
    <section className="hero" id="home">
      <img className="man" src={photo(HERO, 1200)} srcSet={`${photo(HERO, 800)} 800w, ${photo(HERO, 1200)} 1200w, ${photo(HERO, 1800)} 1800w`} sizes="(max-width: 900px) 100vw, 60vw" alt={tr('A man smiling at his desk with headphones on', 'Un homme souriant à son bureau, casque sur les oreilles')} fetchPriority="high" />
      <div className="panel">
        <h1>{tr('Light just went. What must stay on?', 'Plus de courant. Que garder allumé ?')}</h1>
        <div className="chips" role="group" aria-label={tr('What must stay on?', 'Que garder allumé ?')}>
          {DEVICES.map((d) => <button key={d.id} type="button" aria-pressed={on.includes(d.id)} onClick={() => flip(d.id)}><Icon name={d.icon} />{t2(d.name)}</button>)}
        </div>
        <div className="time">
          <label htmlFor="hours">{tr('For how long?', 'Combien de temps ?')} <b>{hours} {tr(hours === 1 ? 'hour' : 'hours', hours === 1 ? 'heure' : 'heures')}</b></label>
          <input id="hours" type="range" min={1} max={24} value={hours} onChange={(e) => setHours(+e.target.value)} style={{'--at': (hours - 1) / 23} as CSSProperties} />
        </div>
        {on.length ? (
          <div className="result" aria-live="polite">
            <img key={p.id} src={img(p.id, 240, 240)} alt="" />
            <div><h2>{t2(p.name)}</h2><p>{r.enough ? tr(`Lasts ${lasts} with this`, `Tient ${lasts} avec cela`) : tr(`Lasts ${lasts}. Turn off the fan or laptop to go longer.`, `Tient ${lasts}. Éteignez le ventilo ou l'ordi pour durer plus.`)}</p><strong>{money(price)}</strong></div>
            <button type="button" className="buy" onClick={() => { onAdd({id: p.id, opt: 0}); flash() }}>{done ? tr('In your cart', 'Dans le panier') : tr('Add to cart', 'Ajouter')}</button>
          </div>
        ) : <p className="result none">{tr('Tap at least one thing above.', 'Touchez au moins un appareil.')}</p>}
      </div>
    </section>
  )
}

/* ---------- the shop floor ---------- */

function Tile({id, onAdd, onOpen}: {id: string; onAdd: Add; onOpen: (id: string) => void}) {
  const p = piece(id)
  const [done, flash] = useFlash()
  return (
    <li>
      <button type="button" className="open" onClick={() => onOpen(id)}><img src={img(id, 520, 520)} alt="" loading="lazy" width={520} height={520} /><h3>{t2(p.name)}</h3><p>{t2(p.line)}</p></button>
      <strong>{money(p.price)}</strong>
      <button type="button" className="buy" data-done={done || undefined} aria-label={`${tr('Add to cart', 'Ajouter')}: ${t2(p.name)}`} onClick={() => { if (p.options.length > 1) onOpen(id); else { onAdd({id, opt: 0}); flash() } }}>{done ? tr('In your cart', 'Ajouté') : p.options.length > 1 ? tr('Pick a colour', 'Choisir la couleur') : tr('Add to cart', 'Ajouter')}</button>
    </li>
  )
}

const TOPS: [number, Two][] = [[Infinity, ['Any price', 'Tous les prix']], [20000, ['Under', 'Moins de']], [50000, ['Under', 'Moins de']], [200000, ['Under', 'Moins de']]]

function Shop({q, setQ, kind, setKind, onAdd, onOpen}: {q: string; setQ: (s: string) => void; kind: Kind | 'all'; setKind: (k: Kind | 'all') => void; onAdd: Add; onOpen: (id: string) => void}) {
  const [top, setTop] = useState(0)
  const [low, setLow] = useState(false)
  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/s$/, ''))
    const x = PIECES.filter((p) => (kind === 'all' || p.kind === kind) && p.price < TOPS[top][0] && words.every((w) => [...p.name, ...p.line, ...KINDS.find((k) => k[0] === p.kind)![1]].join(' ').toLowerCase().includes(w)))
    return low ? [...x].sort((a, b) => a.price - b.price) : x
  }, [q, kind, top, low])
  const [all, setAll] = useState(false)
  const few = !all && list.length > 9
  const reset = () => { setQ(''); setKind('all'); setTop(0) }
  return (
    <section className="shop" id="shop">
      <aside>
        <h2>{tr('Departments', 'Rayons')}</h2>
        <ul><li><button type="button" aria-pressed={kind === 'all'} onClick={() => setKind('all')}>{tr('Everything', 'Tout')} <span>{PIECES.length}</span></button></li>{KINDS.map(([k, name]) => <li key={k}><button type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{t2(name)} <span>{PIECES.filter((p) => p.kind === k).length}</span></button></li>)}</ul>
        <h2>{tr('Price', 'Prix')}</h2>
        <ul>{TOPS.map(([n, name], k) => <li key={k}><button type="button" aria-pressed={top === k} onClick={() => setTop(k)}>{t2(name)}{n < Infinity && ` ${money(n)}`}</button></li>)}</ul>
      </aside>
      <div className="floor">
        <div className="count"><p aria-live="polite">{q ? tr(`${list.length} found for “${q}”`, `${list.length} résultat${list.length > 1 ? 's' : ''} pour « ${q} »`) : tr(`${list.length} items`, `${list.length} articles`)}</p><label className="sr2"><input type="checkbox" checked={low} onChange={(e) => setLow(e.target.checked)} />{tr('Cheapest first', 'Moins chers d’abord')}</label></div>
        {list.length ? <><ul className="tiles" data-few={few || undefined}>{list.map((p) => <Tile key={p.id} id={p.id} onAdd={onAdd} onOpen={onOpen} />)}</ul>{few && <button type="button" className="all" onClick={() => setAll(true)}>{tr(`Show all ${list.length} items`, `Voir les ${list.length} articles`)}</button>}</> : <div className="empty"><p>{tr('We do not have that yet.', 'Nous n’avons pas encore cela.')}</p><button type="button" className="buy" onClick={reset}>{tr('Show everything', 'Tout afficher')}</button></div>}
      </div>
    </section>
  )
}

/* ---------- product page ---------- */

function Product({id, onAdd, onOpen, onClose}: {id: string; onAdd: Add; onOpen: (id: string) => void; onClose: () => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [many, setMany] = useState(1)
  const [done, flash] = useFlash()
  const b = BATTERIES.find((x) => x.id === id)
  const more = PIECES.filter((x) => x.id !== id && x.kind === p.kind).slice(0, 4)
  const rows: [string, string][] = [
    ...(b ? [[tr('Phone charges', 'Charges de téléphone'), String(charges(b.usable))] as [string, string]] : []),
    ...(b && !b.phoneOnly ? [[tr('Lamp, Wi-Fi and phone', 'Lampe, Wi-Fi et téléphone'), `${smallSet(b.usable)} h`] as [string, string]] : []),
    [tr('Warranty', 'Garantie'), tr('12 months, we change it', '12 mois, remplacement')],
    [tr('Lagos delivery', 'Livraison Lagos'), `${money(p.heavy ? AREAS[0].big! : AREAS[0].fee!)}, ${tr('same day before 1pm', 'le jour même avant 13 h')}`],
    [tr('Before you pay', 'Avant de payer'), tr('We send a video of yours working', 'Vidéo de votre article en marche')],
  ]
  return (
    <div className="prod">
      <button type="button" className="back" onClick={onClose}><Icon name="left" />{tr('Back to the shop', 'Retour à la boutique')}</button>
      <div className="two">
        <img key={p.options[n].image} src={photo(p.options[n].image, 1100, `&h=1100${p.crop ?? ''}`)} alt={t2(p.name)} width={1100} height={1100} />
        <div>
          <h2>{t2(p.name)}</h2><p>{t2(p.line)}</p>
          <strong className="price">{money(p.price)} <small>{otherMoney(p.price)}</small></strong>
          {p.options.length > 1 && <div className="cols" role="group" aria-label={tr('Colour', 'Couleur')}>{p.options.map((o, k) => <button key={k} type="button" aria-pressed={k === n} onClick={() => setN(k)}><i style={{background: o.hex}} />{t2(o.name)}</button>)}</div>}
          <div className="take"><label className="sr" htmlFor="many">{tr('How many', 'Quantité')}</label><select id="many" value={many} onChange={(e) => setMany(+e.target.value)}>{[1, 2, 3, 4, 5].map((x) => <option key={x}>{x}</option>)}</select><button type="button" className="buy" onClick={() => { onAdd({id, opt: n}, many); flash() }}>{done ? tr('In your cart', 'Dans le panier') : tr('Add to cart', 'Ajouter au panier')}</button></div>
          <table><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
        </div>
      </div>
      <h3>{tr('People also look at', 'À voir aussi')}</h3>
      <ul className="tiles">{more.map((x) => <li key={x.id}><button type="button" className="open" onClick={() => onOpen(x.id)}><img src={img(x.id, 400, 400)} alt="" width={400} height={400} loading="lazy" /><h3>{t2(x.name)}</h3></button><strong>{money(x.price)}</strong></li>)}</ul>
    </div>
  )
}

/* ---------- compare ---------- */

function Compare({onAdd}: {onAdd: Add}) {
  const lines: [string, (k: number) => string][] = [
    [tr('Phone charges', 'Charges de téléphone'), (k) => String(charges(BATTERIES[k].usable))],
    [tr('Lamp, Wi-Fi and phone', 'Lampe, Wi-Fi et téléphone'), (k) => (BATTERIES[k].phoneOnly ? tr('No', 'Non') : `${smallSet(BATTERIES[k].usable)} h`)],
    [tr('Laptop', 'Ordinateur'), (k) => (BATTERIES[k].phoneOnly ? tr('No', 'Non') : `${Math.floor(BATTERIES[k].usable / 45)} h`)],
    [tr('Fits in a bag', 'Tient dans un sac'), (k) => (BATTERIES[k].phoneOnly ? tr('Yes', 'Oui') : tr('No', 'Non'))],
    [tr('Price', 'Prix'), (k) => money(piece(BATTERIES[k].id).price)],
  ]
  return (
    <section className="compare" id="compare">
      <h2>{tr('What each battery can really do', 'Ce que chaque batterie peut vraiment faire')}</h2>
      <div className="wide"><table>
        <thead><tr><td />{BATTERIES.map((b) => <th key={b.id} scope="col"><img src={img(b.id, 300, 240)} alt="" loading="lazy" width={300} height={240} />{b.short}</th>)}</tr></thead>
        <tbody>{lines.map(([name, f]) => <tr key={name}><th scope="row">{name}</th>{BATTERIES.map((b, k) => <td key={b.id}>{f(k)}</td>)}</tr>)}</tbody>
        <tfoot><tr><td />{BATTERIES.map((b) => <td key={b.id}><button type="button" className="buy" onClick={() => onAdd({id: b.id, opt: 0})}>{tr('Add', 'Ajouter')}</button></td>)}</tr></tfoot>
      </table></div>
    </section>
  )
}

/* ---------- cart page ---------- */

function Cart({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="cartpage">
      <button type="button" className="back" onClick={onClose}><Icon name="left" />{tr('Keep shopping', 'Continuer mes achats')}</button>
      <h2>{tr('Your cart', 'Votre panier')}</h2>
      {!bag.lines.length ? <p className="none">{tr('Your cart is empty.', 'Votre panier est vide.')}</p> : (
        <div className="cols2">
          <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><img src={photo(piece(l.id).options[l.opt].image, 200, `&h=200${piece(l.id).crop ?? ''}`)} alt="" /><div><b>{s.name}</b><span>{s.detail || t2(piece(l.id).line)}</span><Qty bag={bag} line={l} /></div><strong>{money(s.price * l.qty)}</strong></li> })}</ul>
          <div className="till"><Fields bag={bag} /><Sums bag={bag} goods={tr('Items', 'Articles')} /><Send bag={bag} /><p>{tr('Pay by bank transfer after you have seen the video of your items working.', 'Payez par virement ou Mobile Money après la vidéo de vos articles en marche.')}</p></div>
        </div>
      )}
    </div>
  )
}

function Foot() {
  return (
    <footer id="delivery">
      <img src={photo(HOME, 900)} alt={tr('A man relaxing on his sofa with his phone', 'Un homme détendu sur son canapé avec son téléphone')} loading="lazy" />
      <div><h2>{tr('Delivery', 'Livraison')}</h2><p>Lagos: {tr('same day before 1pm', 'le jour même avant 13 h')}, {money(AREAS[0].fee!)}</p><p>{t2(AREAS[1].name)}: {tr('2 to 4 days', '2 à 4 jours')}, {money(AREAS[1].fee!)}</p><p>Cotonou: {tr('we confirm the fee on WhatsApp', 'prix confirmé sur WhatsApp')}</p></div>
      <div><h2>{tr('Our shop', 'La boutique')}</h2><p>Computer Village, Ikeja, Lagos</p><p>{tr('Monday to Saturday, 9am to 6pm', 'Du lundi au samedi, de 9 h à 18 h')}</p><a href={askLink()} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Ask which battery to buy', 'Quelle batterie choisir ?')}</a></div>
      <p className="last"><a className="logo" href="#home">Volt</a><a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a><Credit /></p>
    </footer>
  )
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [q, setQ] = useState('')
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const [cart, setCart] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  return (
    <>
      <Bar q={q} setQ={setQ} kind={kind} setKind={setKind} bag={bag} onCart={() => setCart(true)} />
      <main><Hero onAdd={bag.add} /><Shop q={q} setQ={setQ} kind={kind} setKind={setKind} onAdd={bag.add} onOpen={setOpen} /><Compare onAdd={bag.add} /></main>
      <Foot />
      <Layer open={!!open} onClose={() => setOpen(null)} className="page" label={open ? t2(piece(open).name) : ''}>{open && <Product key={open + getLang()} id={open} onAdd={bag.add} onOpen={setOpen} onClose={() => setOpen(null)} />}</Layer>
      <Layer open={cart} onClose={() => setCart(false)} className="page" label={tr('Your cart', 'Votre panier')}><Cart bag={bag} onClose={() => setCart(false)} /></Layer>
    </>
  )
}
