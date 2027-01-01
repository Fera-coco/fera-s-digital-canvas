import {useEffect, useState} from 'react'
import {AREAS, CAPS, LOOK, MEASURES, PIECES, SHOES, SIZES, off, piece, type Kind} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop} from './motion'
import {BASE, Credit, Fields, Lang, Layer, Qty, Send, Sums} from './shell'
import {askLink, keyOf, sent, show, studioLink, useBag, wa, type Bag} from './store'

type M = Record<string, string>
type Pick = Kind | 'all'
const OWN = 'own'
const src = (id: string) => `${BASE}img/${id}.webp`
const sizesOf = (id: string) => (id === 'shoes' ? SHOES : id === 'cap' ? CAPS : SIZES)
const noteOf = (id: string, size: string): Two | undefined => (piece(id).sized === false ? undefined : size === OWN ? ['my measurements', 'mes mesures'] : [`size ${size}`, `taille ${size}`])
const go = (id: string) => document.getElementById(id)?.scrollIntoView()

function Top({count, onBag, onAll}: {count: number; onBag: () => void; onAll: (k: Pick) => void}) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="top" data-menu={menu || undefined}>
      <a className="logo" href="#home">REGAL</a>
      <nav id="menu" aria-label={tr('Main menu', 'Menu principal')} onClick={() => setMenu(false)}>
        <a href="#home">{tr('Home', 'Accueil')}</a>
        <button type="button" onClick={() => onAll('agbada')}>Agbada</button>
        <button type="button" onClick={() => onAll('senator')}>Senator</button>
        <button type="button" onClick={() => onAll('extra')}>{tr('Caps and shoes', 'Bonnets et chaussures')}</button>
        <a href="#look">{tr('Full look', 'La tenue complète')}</a>
        <a href="#groomsmen">{tr('Groomsmen', 'Mariages')}</a>
      </nav>
      <div className="acts"><Lang /><button type="button" className="bagb" onClick={onBag} aria-label={tr(`Bag, ${count} items`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <i>{count}</i>}</button><button type="button" className="burger" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button></div>
    </header>
  )
}

function Hero({onOpen, onAll}: {onOpen: (id: string) => void; onAll: (k: Pick) => void}) {
  const p = piece('cow')
  return (
    <section className="hero" id="home">
      <svg className="wall" viewBox="0 0 1000 436" preserveAspectRatio="none" aria-hidden="true"><text x="0" y="436" fontSize="500" textLength="1000" lengthAdjust="spacingAndGlyphs">REGAL</text></svg>
      <button type="button" className="fig" onClick={() => onOpen('cow')} aria-label={`${t2(p.name)}, ${money(p.price)}`}><img src={src('cow-cut')} alt="" fetchPriority="high" /></button>
      <div className="say"><h1>{tr('Agbada and kaftans, sewn to your size.', 'Agbada et kaftans, cousus à votre taille.')}</h1><button type="button" className="btn2" onClick={() => onAll('all')}>{tr('Shop now', 'Voir la boutique')}</button></div>
      <button type="button" className="tag" onClick={() => onOpen('cow')}>{t2(p.name)}<b>{money(p.price)}</b></button>
    </section>
  )
}

function Card({id, onOpen, className}: {id: string; onOpen: (id: string) => void; className?: string}) {
  const p = piece(id)
  return <button type="button" className={`card ${className ?? ''}`} onClick={() => onOpen(id)}><span><img src={src(p.options[0].image)} alt="" loading="lazy" style={{objectPosition: `50% ${p.y ?? '50%'}`}} /></span><em>{t2(p.name)}</em><b>{money(p.price)}</b></button>
}

/* ---------- one outfit ---------- */

function Sizes({id, size, setSize}: {id: string; size: string; setSize: (s: string) => void}) {
  return <div className="sizes">{sizesOf(id).map((s) => <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}</div>
}

function Outfit({id, m, setM, size, setSize, bag, onClose, onBag}: {id: string; m: M; setM: (m: M) => void; size: string; setSize: (s: string) => void; bag: Bag; onClose: () => void; onBag: () => void}) {
  const p = piece(id)
  const worn = p.kind !== 'extra'
  const [own, setOwn] = useState(sizesOf(id)[2])
  const [done, setDone] = useState(false)
  const now = worn ? size : own
  const ok = !worn || size !== OWN || MEASURES.every((x) => m[x.id])
  const pick = (s: string) => { setDone(false); if (worn) setSize(s); else setOwn(s) }
  return (
    <div className="outfit">
      <div className="see"><img src={src(p.options[0].image)} alt={t2(p.name)} /><button type="button" className="shut" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
      <div className="tell">
        <h2>{t2(p.name)}</h2>
        <p>{t2(p.line)}.{worn && ` ${tr('Sewn for you in 12 days.', 'Cousu pour vous en 12 jours.')}`}</p>
        <p className="price">{money(p.price)}<small>{otherMoney(p.price)}</small></p>
        {p.sized !== false && <><h3>{id === 'cap' ? tr('Around your head, in inches', 'Tour de tête, en pouces') : tr('Your size', 'Votre taille')}</h3><Sizes id={id} size={now} setSize={pick} /></>}
        {worn && <button type="button" className="own" aria-expanded={size === OWN} onClick={() => pick(size === OWN ? 'L' : OWN)}>{size === OWN ? tr('Use a normal size', 'Utiliser une taille standard') : tr('Use my own measurements', 'Utiliser mes mesures')}</button>}
        {worn && size === OWN && <div className="tape"><p>{tr('In inches. We keep them on this phone for next time.', 'En pouces. Nous les gardons sur ce téléphone.')}</p>{MEASURES.map((x) => <label key={x.id}><b>{t2(x.name)}</b><small>{t2(x.how)}</small><input inputMode="decimal" value={m[x.id] ?? ''} placeholder={x.ph} maxLength={5} onChange={(e) => setM({...m, [x.id]: e.target.value.replace(/[^0-9.]/g, '')})} /></label>)}</div>}
        <button type="button" className="btn2 wide" disabled={!ok} onClick={() => { if (done) onBag(); else { bag.add({id, opt: 0, note: noteOf(id, now)}); setDone(true) } }}>{done ? tr('Added. See my bag', 'Ajouté. Voir le panier') : ok ? tr('Add to my bag', 'Ajouter au panier') : tr('Fill in all six', 'Remplissez les six mesures')}</button>
        <p className="fit">{tr('If it does not fit, send it back within 5 days and we fix it for free.', 'Si la taille ne va pas, renvoyez-la sous 5 jours, retouche gratuite.')}</p>
      </div>
    </div>
  )
}

/* ---------- the full look ---------- */

function Look({bag, size, onOpen, onBag}: {bag: Bag; size: string; onOpen: (id: string) => void; onBag: () => void}) {
  const [on, setOn] = useState<string[]>(LOOK.map((l) => l.id))
  const [done, setDone] = useState(false)
  const [s, setS] = useState(size === OWN ? 'L' : size)
  const [shoe, setShoe] = useState('43')
  const total = on.reduce((n, id) => n + piece(id).price, 0)
  const flip = (id: string) => { setDone(false); setOn((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id])) }
  const add = () => { if (done) return onBag(); LOOK.forEach((l) => { if (on.includes(l.id)) bag.add({id: l.id, opt: 0, note: noteOf(l.id, l.id === 'shoes' ? shoe : l.id === 'cap' ? '23' : s)}) }); setDone(true) }
  return (
    <section className="look" id="look">
      <button type="button" className="big" onClick={() => onOpen('cow')} aria-label={t2(piece('cow').name)}><img src={src('cow')} alt="" loading="lazy" /></button>
      <div>
        <h2>{tr('Buy the full look', 'La tenue complète')}</h2>
        <p>{tr('Tap a piece to take it off.', 'Touchez une pièce pour la retirer.')}</p>
        <ul>{LOOK.map((l) => <li key={l.id}><button type="button" aria-pressed={on.includes(l.id)} onClick={() => flip(l.id)}><span><img src={src(l.photo)} alt="" loading="lazy" /><i><Icon name="check" /></i></span><em>{t2(piece(l.id).name)}</em><b>{money(piece(l.id).price)}</b></button></li>)}</ul>
        <div className="picks">
          {on.includes('cow') && <label>{tr('Outfit size', 'Taille')}<select value={s} onChange={(e) => { setS(e.target.value); setDone(false) }}>{SIZES.map((x) => <option key={x}>{x}</option>)}</select></label>}
          {on.includes('shoes') && <label>{tr('Shoe size', 'Pointure')}<select value={shoe} onChange={(e) => { setShoe(e.target.value); setDone(false) }}>{SHOES.map((x) => <option key={x}>{x}</option>)}</select></label>}
        </div>
        <button type="button" className="btn2" disabled={!on.length} onClick={add}>{done ? tr('Added. See my bag', 'Ajouté. Voir le panier') : !on.length ? tr('Pick at least one', 'Choisissez une pièce') : `${on.length === 4 ? tr('Add all four', 'Ajouter les quatre') : on.length === 1 ? tr('Add this one', 'Ajouter cette pièce') : tr(`Add these ${on.length}`, `Ajouter ces ${on.length} pièces`)}, ${money(total)}`}</button>
      </div>
    </section>
  )
}

/* ---------- groomsmen ---------- */

const TALL = [0.9, 1, 0.86, 0.96, 0.91, 0.99, 0.88]
function Men() {
  const [men, setMen] = useState(5)
  const [id, setId] = useState('black')
  const p = piece(id)
  const each = Math.round((p.price * (1 - off(men))) / 500) * 500
  const link = wa([tr(`Hi Regal, I want to dress ${men} men for a wedding.`, `Bonjour Regal, je veux habiller ${men} hommes pour un mariage.`), `${tr('Outfit: ', 'Tenue : ')}${t2(p.name)}`, `${tr('Price each: ', 'Prix par homme : ')}${money(each)}`, `Total${tr(': ', ' : ')}${money(each * men)}`, tr('The wedding date is:', 'La date du mariage est :'), '', sent()].join('\n'))
  return (
    <section className="men" id="groomsmen">
      <div className="h"><h2>{tr('Dressing your groomsmen?', 'Vous habillez vos garçons d’honneur ?')}</h2><p>{tr('Same fabric for everybody, each one sewn to his own size.', 'Le même tissu pour tous, chacun à sa taille.')}</p></div>
      <div className="line" aria-hidden="true">{TALL.slice(0, Math.min(men, 7)).map((h, k) => <img key={k} src={src('black-cut')} alt="" loading="lazy" style={{height: `${h * 100}%`}} />)}</div>
      <div className="ask">
        <p className="num"><button type="button" aria-label={tr('Fewer men', 'Moins')} disabled={men < 3} onClick={() => setMen(men - 1)}><Icon name="minus" /></button><b>{men}</b><button type="button" aria-label={tr('More men', 'Plus')} disabled={men > 59} onClick={() => setMen(men + 1)}><Icon name="plus" /></button><span>{tr('men', 'hommes')}</span></p>
        <label>{tr('Outfit', 'Tenue')}<select value={id} onChange={(e) => setId(e.target.value)}>{PIECES.filter((x) => x.kind !== 'extra').map((x) => <option key={x.id} value={x.id}>{t2(x.name)}</option>)}</select></label>
        <p className="sum"><span>{money(each)} {tr('each', 'chacun')}{off(men) > 0 && <s>{money(p.price)}</s>}</span><b>{money(each * men)}</b></p>
        <a className="btn2" href={link} target="_blank" rel="noreferrer">{tr('Order for a group', 'Commander pour le groupe')}</a>
      </div>
    </section>
  )
}

/* ---------- everything ---------- */

function All({kind, setKind, onOpen, onClose}: {kind: Pick; setKind: (k: Pick) => void; onOpen: (id: string) => void; onClose: () => void}) {
  const kinds: [Pick, string][] = [['all', tr('Everything', 'Tout')], ['agbada', 'Agbada'], ['senator', 'Senator'], ['extra', tr('Caps and shoes', 'Bonnets et chaussures')]]
  return (
    <div className="all">
      <div className="bar2"><div>{kinds.map(([k, name]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{name}</button>)}</div><button type="button" className="shut" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
      <div className="grid">{PIECES.filter((p) => kind === 'all' || p.kind === kind).map((p) => <Card key={p.id} id={p.id} onOpen={onOpen} />)}</div>
    </div>
  )
}

function Sheet({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="sheet">
      <button type="button" className="shut" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button>
      <h2>{tr('Your bag', 'Votre panier')}</h2>
      {!bag.lines.length ? <><p>{tr('Nothing in here yet.', 'Rien pour le moment.')}</p><button type="button" className="btn2" onClick={onClose}>{tr('See the outfits', 'Voir les tenues')}</button></> : (
        <div className="two">
          <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><img src={src(s.image)} alt="" style={{objectPosition: `50% ${piece(l.id).y ?? '50%'}`}} /><div><em>{s.name}</em><span>{s.detail}</span><b>{money(s.price * l.qty)}</b><Qty bag={bag} line={l} /></div></li> })}</ul>
          <div><Fields bag={bag} /><Sums bag={bag} goods={tr('Outfits', 'Tenues')} /><Send bag={bag} /><p className="fit">{tr('Pay 70% by bank transfer to start and 30% before delivery.', 'Payez 70 % au départ et 30 % avant la livraison, par virement ou Mobile Money.')}</p></div>
        </div>
      )}
    </div>
  )
}

const KEY = 'demo-measure-regal'
const readM = (): M => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as M } catch { return {} } }

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const [m, setM] = useState<M>(readM)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(m)) } catch { /* storage unavailable */ } }, [m])
  const [size, setSize] = useState('L')
  const [open, setOpen] = useState<string | null>(null)
  const [all, setAll] = useState<Pick | null>(null)
  const [sheet, setSheet] = useState(false)
  const full = MEASURES.every((x) => m[x.id])
  const bag = useBag(full ? [tr('My measurements (inches):', 'Mes mesures (pouces) :'), ...MEASURES.map((x) => `${t2(x.name)}${tr(': ', '\u00a0: ')}${m[x.id]}`)] : [])
  return (
    <>
      <Top count={bag.count} onBag={() => setSheet(true)} onAll={setAll} />
      <main>
        <Hero onOpen={setOpen} onAll={setAll} />
        <section className="pair"><Card id="slate" onOpen={setOpen} /><Card id="navy" onOpen={setOpen} /></section>
        <section className="days"><div className="hd"><h2>{tr('For the big days', 'Pour les grands jours')}</h2><button type="button" onClick={() => setAll('all')}>{tr('See everything', 'Tout voir')}</button></div><div className="trio"><Card id="black" onOpen={setOpen} /><Card id="gold" onOpen={setOpen} /><Card id="white" onOpen={setOpen} /></div></section>
        <Look bag={bag} size={size} onOpen={setOpen} onBag={() => setSheet(true)} />
        <Men />
      </main>
      <footer>
        <div className="cols">
          <div><h2>{tr('Tell us your size once. We keep it.', 'Donnez votre taille une fois. Nous la gardons.')}</h2><a className="btn2" href={askLink()} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Message us on WhatsApp', 'Écrivez-nous sur WhatsApp')}</a></div>
          <div><b>{tr('Shop', 'Boutique')}</b><button type="button" onClick={() => setAll('agbada')}>Agbada</button><button type="button" onClick={() => setAll('senator')}>Senator</button><button type="button" onClick={() => setAll('extra')}>{tr('Caps and shoes', 'Bonnets et chaussures')}</button><button type="button" onClick={() => go('groomsmen')}>{tr('Group orders', 'Commandes de groupe')}</button></div>
          <div><b>{tr('Delivery', 'Livraison')}</b><p>Lagos, {money(AREAS[0].fee!)}</p><p>{t2(AREAS[1].name)}, {money(AREAS[1].fee!)}</p><p>Cotonou, {tr('we tell you the fee', 'prix sur demande')}</p></div>
          <div><b>{tr('Visit the shop', 'Venir à la boutique')}</b><p>Victoria Island, Lagos</p><p>{tr('Monday to Saturday, 10am to 7pm', 'Du lundi au samedi, 10 h à 19 h')}</p><a href={studioLink()} target="_blank" rel="noreferrer">+229 01 61 06 74 68</a></div>
        </div>
        <p className="sign" aria-hidden="true">REGAL</p>
        <p className="end"><span>© {new Date().getFullYear()} Regal</span><Credit /></p>
      </footer>
      <Layer open={!!all} onClose={() => setAll(null)} className="full" label={tr('Everything', 'Tout')}>{all && <All kind={all} setKind={setAll} onOpen={setOpen} onClose={() => setAll(null)} />}</Layer>
      <Layer open={!!open} onClose={() => setOpen(null)} className="full" label={open ? t2(piece(open).name) : ''}>{open && <Outfit key={open + getLang()} id={open} m={m} setM={setM} size={size} setSize={setSize} bag={bag} onClose={() => setOpen(null)} onBag={() => { setOpen(null); setAll(null); setSheet(true) }} />}</Layer>
      <Layer open={sheet} onClose={() => setSheet(false)} className="full" label={tr('Your bag', 'Votre panier')}><Sheet bag={bag} onClose={() => setSheet(false)} /></Layer>
    </>
  )
}
