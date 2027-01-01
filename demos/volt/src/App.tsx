import {useEffect, useMemo, useRef, useState} from 'react'
import {AREAS, KINDS, PIECES, TIMES, piece, type Kind} from './content'
import {getLang, money, otherMoney, t2, tr, useLang} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop} from './motion'
import {Credit, Fields, Lang, Layer, Qty, Send, Sums, pic, useFlash} from './shell'
import {askLink, keyOf, sent, show, studioLink, useBag, wa, type Bag, type NewLine} from './store'

type Add = (l: NewLine, n?: number) => void
type Pick = Kind | 'all'
const go = (id: string) => document.getElementById(id)?.scrollIntoView()
const Logo = () => <a className="logo" href="#home"><svg viewBox="0 0 22 28" aria-hidden="true"><path d="M13 0 1 16h8L7 28 21 11h-8z" /></svg>volt</a>
const Glass = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>

function Bar({q, setQ, kind, setKind, count, onBag}: {q: string; setQ: (s: string) => void; kind: Pick; setKind: (k: Pick) => void; count: number; onBag: () => void}) {
  const [menu, setMenu] = useState(false)
  const [find, setFind] = useState(false)
  const box = useRef<HTMLInputElement>(null)
  useEffect(() => { if (find) box.current?.focus() }, [find])
  return (
    <header className="bar" data-menu={menu || undefined} data-find={find || undefined}>
      <Logo />
      <form role="search" onSubmit={(e) => { e.preventDefault(); setFind(false); go('shop') }}>
        <Glass /><input ref={box} type="search" value={q} placeholder={tr('Search phones, earbuds, laptops', 'Chercher un téléphone, un casque')} aria-label={tr('Search the shop', 'Chercher dans la boutique')} onChange={(e) => { setQ(e.target.value); setKind('all') }} />
      </form>
      <nav id="menu" aria-label={tr('Main menu', 'Menu principal')} onClick={() => setMenu(false)}>
        <a href="#home">{tr('Home', 'Accueil')}</a>
        {KINDS.map((k) => <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => { setKind(k.id); setQ(''); go('shop') }}>{t2(k.name)}</button>)}
      </nav>
      <div className="acts">
        <Lang />
        <button type="button" className="find" aria-label={tr('Search', 'Chercher')} aria-expanded={find} onClick={() => { setFind(!find); setMenu(false) }}><Glass /></button>
        <button type="button" className="bagb" aria-label={tr(`Bag, ${count} items`, `Panier, ${count} articles`)} onClick={onBag}><Icon name="bag" />{count > 0 && <i>{count}</i>}</button>
        <button type="button" className="burger" aria-label={tr('Menu', 'Menu')} aria-expanded={menu} aria-controls="menu" onClick={() => { setMenu(!menu); setFind(false) }}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
    </header>
  )
}

function Hero({onOpen}: {onOpen: (id: string) => void}) {
  return (
    <section className="hero" id="home">
      <div className="slab" />
      <div className="say">
        <h1>{tr('Original gadgets. Lagos prices.', 'Des appareils originaux. Au prix de Lagos.')}</h1>
        <p>{tr('Phones, laptops and sound, tested in front of you.', 'Téléphones, ordinateurs et son, testés devant vous.')}</p>
        <a className="btn2" href="#shop">{tr('Shop now', 'Voir la boutique')}<Icon name="arrow" /></a>
      </div>
      <div className="set">{(['iphone', 'max', 'watch', 'buds'] as const).map((id) => <button key={id} type="button" className={`s-${id}`} aria-label={`${t2(piece(id).name)}, ${money(piece(id).price)}`} onClick={() => onOpen(id)}><img src={pic(id)} alt="" fetchPriority="high" /></button>)}</div>
    </section>
  )
}

const Kinds = ({onPick}: {onPick: (k: Kind) => void}) => <section className="kinds" aria-label={tr('Shop by type', 'Par catégorie')}>{KINDS.map((k) => <button key={k.id} type="button" className={`k-${k.id}`} onClick={() => onPick(k.id)}><span>{t2(k.name)}</span><img src={pic(k.image)} alt="" loading="lazy" /></button>)}</section>

function Tile({id, onAdd, onOpen}: {id: string; onAdd: Add; onOpen: (id: string) => void}) {
  const p = piece(id)
  const [done, flash] = useFlash()
  return (
    <li>
      <button type="button" className="open" onClick={() => onOpen(id)}><span className="ph"><img src={pic(p.options[0].image)} alt="" loading="lazy" /></span><b>{t2(p.name)}</b></button>
      <p><strong>{money(p.price)}</strong>{p.was && <s>{money(p.was)}</s>}</p>
      <button type="button" className="plus" data-done={done || undefined} aria-label={`${tr('Add to bag', 'Ajouter au panier')}: ${t2(p.name)}`} onClick={() => { if (p.options.length > 1) onOpen(id); else { onAdd({id, opt: 0}); flash() } }}><Icon name={done ? 'check' : 'plus'} /></button>
    </li>
  )
}

function Shop({q, setQ, kind, setKind, onAdd, onOpen}: {q: string; setQ: (s: string) => void; kind: Pick; setKind: (k: Pick) => void; onAdd: Add; onOpen: (id: string) => void}) {
  const [all, setAll] = useState(false)
  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/s$/, ''))
    return PIECES.filter((p) => (kind === 'all' || p.kind === kind) && words.every((w) => [...p.name, ...p.line, ...KINDS.find((k) => k.id === p.kind)!.name].join(' ').toLowerCase().includes(w)))
  }, [q, kind])
  const plain = kind === 'all' && !q
  const seen = plain && !all ? list.slice(0, 12) : list
  return (
    <section className="shop" id="shop">
      <div className="top"><h2 aria-live="polite">{q ? tr(`${list.length} found for “${q}”`, `${list.length} résultat${list.length > 1 ? 's' : ''} pour « ${q} »`) : kind === 'all' ? tr('What people are buying', 'Ce que les gens achètent') : t2(KINDS.find((k) => k.id === kind)!.name)}</h2>
        {plain ? !all && <button type="button" onClick={() => setAll(true)}>{tr('See everything', 'Tout voir')}</button> : <button type="button" onClick={() => { setQ(''); setKind('all'); setAll(true) }}>{tr('See everything', 'Tout voir')}</button>}</div>
      {list.length ? <ul className="tiles">{seen.map((p) => <Tile key={p.id} id={p.id} onAdd={onAdd} onOpen={onOpen} />)}</ul> : <p className="nil">{tr('We do not have that one here. Ask us and we will find it.', 'Nous ne l’avons pas ici. Demandez-nous, nous le trouverons.')} <a href={askLink()} target="_blank" rel="noreferrer">WhatsApp</a></p>}
    </section>
  )
}

/* ---------- see it on video ---------- */

function Call({start}: {start: string}) {
  const [id, setId] = useState(start)
  const [day, setDay] = useState(1)
  const [time, setTime] = useState(TIMES[1])
  const days = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => { const d = new Date(); d.setDate(d.getDate() + k); return d }).filter((d) => d.getDay() !== 0).slice(0, 6)
  const say = (d: Date, long = false) => d.toLocaleDateString(getLang() === 'fr' ? 'fr-FR' : 'en-GB', long ? {weekday: 'long', day: 'numeric', month: 'long'} : {weekday: 'short', day: 'numeric'})
  const at = days[Math.min(day - 1, days.length - 1)]
  const p = piece(id)
  const hour = tr(time, time.replace(':', ' h '))
  const link = wa([tr('Hi Volt, please show me this on a video call before I pay:', 'Bonjour Volt, montrez-moi cet appareil en appel vidéo avant que je paie :'), `${t2(p.name)}, ${money(p.price)}`, `${say(at, true)}, ${hour}`, '', sent()].join('\n'))
  return (
    <div className="call">
      <h2>{tr('Book a video call', 'Réserver un appel vidéo')}</h2>
      <p>{tr('We open the box and switch it on while you watch.', 'Nous ouvrons la boîte et l’allumons devant vous.')}</p>
      <label>{tr('What should we show you?', 'Que voulez-vous voir ?')}<select value={id} onChange={(e) => setId(e.target.value)}>{PIECES.map((x) => <option key={x.id} value={x.id}>{t2(x.name)}</option>)}</select></label>
      <b>{tr('Day', 'Jour')}</b><div className="opts">{days.map((d, k) => <button key={k} type="button" aria-pressed={k + 1 === day} onClick={() => setDay(k + 1)}>{say(d)}</button>)}</div>
      <b>{tr('Time in Lagos', 'Heure de Lagos')}</b><div className="opts">{TIMES.map((x) => <button key={x} type="button" aria-pressed={x === time} onClick={() => setTime(x)}>{tr(x, x.replace(':', ' h '))}</button>)}</div>
      <a className="btn2" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Send on WhatsApp', 'Envoyer sur WhatsApp')}</a>
    </div>
  )
}

const Video = ({onCall}: {onCall: () => void}) => (
  <section className="video">
    <img src={pic('girl')} alt={tr('A woman in ankara smiling at her phone on a video call', 'Une femme en ankara souriant à son téléphone en appel vidéo')} loading="lazy" />
    <div><h2>{tr('See it on video before you pay', 'Voyez-le en vidéo avant de payer')}</h2><p>{tr('We call you on WhatsApp, open the box and switch it on.', 'Nous vous appelons sur WhatsApp, ouvrons la boîte et l’allumons.')}</p><button type="button" className="btn2" onClick={onCall}>{tr('Book a video call', 'Réserver un appel')}<Icon name="arrow" /></button></div>
  </section>
)

function Product({id, onAdd, onOpen, onCall, onClose, onBag}: {id: string; onAdd: Add; onOpen: (id: string) => void; onCall: () => void; onClose: () => void; onBag: () => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  const price = p.options[n].price ?? p.price
  const more = [...PIECES.filter((x) => x.id !== id && x.kind === p.kind), ...PIECES.filter((x) => x.kind !== p.kind)].slice(0, 4)
  return (
    <div className="prod">
      <div className="pane"><button type="button" className="back" onClick={onClose}><Icon name="left" />{tr('Back', 'Retour')}</button><img src={pic(p.options[n].image)} alt={t2(p.name)} /></div>
      <div className="tell">
        <h2>{t2(p.name)}</h2><p>{t2(p.line)}</p>
        <p className="price">{money(price)}{p.was && n === 0 && <s>{money(p.was)}</s>}<small>{otherMoney(price)}</small></p>
        {p.options.length > 1 && <><b>{t2(p.what!)}</b><div className="opts">{p.options.map((o, k) => <button key={k} type="button" aria-pressed={k === n} onClick={() => { setN(k); setDone(false) }}>{t2(o.name)}</button>)}</div></>}
        <button type="button" className="btn2 wide" onClick={() => { if (done) onBag(); else { onAdd({id, opt: n}); setDone(true) } }}>{done ? <><Icon name="check" />{tr('Added. See my bag', 'Ajouté. Voir le panier')}</> : tr('Add to bag', 'Ajouter au panier')}</button>
        <button type="button" className="btn2 line wide" onClick={onCall}>{tr('See this one on video first', 'Le voir en vidéo d’abord')}</button>
        <ul>{p.facts.map((f) => <li key={f[0]}><Icon name="check" />{t2(f)}</li>)}<li><Icon name="check" />{tr('12 months warranty from our shop', 'Garantie 12 mois en boutique')}</li></ul>
      </div>
      <div className="also"><h3>{tr('You may also like', 'Vous aimerez aussi')}</h3><ul className="tiles">{more.map((x) => <li key={x.id}><button type="button" className="open" onClick={() => onOpen(x.id)}><span className="ph"><img src={pic(x.options[0].image)} alt="" /></span><b>{t2(x.name)}</b></button><p><strong>{money(x.price)}</strong></p></li>)}</ul></div>
    </div>
  )
}

function BagView({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="bagv">
      <div className="h"><h2>{tr('Your bag', 'Votre panier')}</h2><button type="button" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
      {!bag.lines.length ? <div className="nil"><p>{tr('Nothing in here yet.', 'Rien pour le moment.')}</p><button type="button" className="btn2" onClick={() => { onClose(); go('shop') }}>{tr('Start shopping', 'Voir la boutique')}</button></div> : <>
        <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><span className="ph"><img src={pic(s.image)} alt="" /></span><div><b>{s.name}</b>{s.detail && <span>{s.detail}</span>}<strong>{money(s.price * l.qty)}</strong></div><Qty bag={bag} line={l} /></li> })}</ul>
        <Fields bag={bag} /><Sums bag={bag} goods={tr('Items', 'Articles')} /><Send bag={bag} />
        <p className="tiny">{tr('We show you everything on video, then you pay by bank transfer.', 'Nous vous montrons tout en vidéo, puis vous payez par virement ou Mobile Money.')}</p>
      </>}
    </div>
  )
}

const Foot = ({onPick}: {onPick: (k: Kind) => void}) => (
  <footer>
    <div className="cols">
      <div><Logo /><p>{tr('Ikeja, Lagos', 'Ikeja, Lagos')}<br />{tr('Monday to Saturday, 9am to 7pm', 'Du lundi au samedi, 9 h à 19 h')}</p></div>
      <div><h3>{tr('Shop', 'Boutique')}</h3>{KINDS.map((k) => <button key={k.id} type="button" onClick={() => onPick(k.id)}>{t2(k.name)}</button>)}</div>
      <div><h3>{tr('Delivery', 'Livraison')}</h3><p>Lagos, {tr('same day before 1pm', 'le jour même avant 13 h')}, {money(AREAS[0].fee!)}</p><p>{t2(AREAS[1].name)}, {tr('2 to 4 days', '2 à 4 jours')}, {money(AREAS[1].fee!)}</p><p>Cotonou, {tr('we tell you the fee', 'prix sur demande')}</p></div>
      <div><h3>{tr('Talk to us', 'Nous contacter')}</h3><a href={askLink()} target="_blank" rel="noreferrer">{tr('Ask about a gadget', 'Poser une question')}</a><a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a></div>
    </div>
    <p className="end"><span>© {new Date().getFullYear()} Volt</span><Credit /></p>
  </footer>
)

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [q, setQ] = useState('')
  const [kind, setKind] = useState<Pick>('all')
  const [open, setOpen] = useState<string | null>(null)
  const [call, setCall] = useState<string | null>(null)
  const [sheet, setSheet] = useState(false)
  const pick = (k: Kind) => { setKind(k); setQ(''); go('shop') }
  return (
    <>
      <Bar q={q} setQ={setQ} kind={kind} setKind={setKind} count={bag.count} onBag={() => setSheet(true)} />
      <main><Hero onOpen={setOpen} /><Kinds onPick={pick} /><Shop q={q} setQ={setQ} kind={kind} setKind={setKind} onAdd={bag.add} onOpen={setOpen} /><Video onCall={() => setCall('iphone')} /></main>
      <Foot onPick={pick} />
      <Layer open={!!open} onClose={() => setOpen(null)} className="page" label={open ? t2(piece(open).name) : ''}>{open && <Product key={open + getLang()} id={open} onAdd={bag.add} onOpen={(id) => { setOpen(id); document.querySelector('.page')?.scrollTo(0, 0) }} onCall={() => { setCall(open); setOpen(null) }} onClose={() => setOpen(null)} onBag={() => { setOpen(null); setSheet(true) }} />}</Layer>
      <Layer open={!!call} onClose={() => setCall(null)} className="box" label={tr('Book a video call', 'Réserver un appel vidéo')}>{call && <><button type="button" className="x" onClick={() => setCall(null)} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button><Call start={call} /></>}</Layer>
      <Layer open={sheet} onClose={() => setSheet(false)} className="side" label={tr('Your bag', 'Votre panier')}><BagView bag={bag} onClose={() => setSheet(false)} /></Layer>
    </>
  )
}
