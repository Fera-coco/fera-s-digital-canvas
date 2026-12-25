import {useEffect, useState, type ReactNode} from 'react'
import {AREAS, GROUPS, HOME, PEPPERS, PIECES, SOUPS, SWALLOWS, TABLES, TIMES, TRAYS, piece} from './content'
import {getLang, money, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useActive, useKeys, useOpenAtTop} from './motion'
import {BASE, Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {askLink, keyOf, sent, show, studioLink, useBag, wa, type Bag, type NewLine} from './store'

type Add = (l: NewLine) => void
const src = (id: string) => `${BASE}img/${id}.webp`
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const choices = (id: string): Two[] | undefined => { const a = piece(id).ask; return a === 'swallow' ? SWALLOWS : a === 'pepper' ? PEPPERS : undefined }
const first = (id: string) => { const c = choices(id); return c?.[c === PEPPERS ? 1 : 0] }
const Wave = ({className}: {className: string}) => <svg className={`wave ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C160 120 330 118 520 74 720 28 880 4 1080 34c150 22 250 52 360 40v46H0z" /></svg>
const printing = (what: 'menu' | 'card') => {
  document.documentElement.dataset.print = what
  const done = () => { delete document.documentElement.dataset.print; window.removeEventListener('afterprint', done) }
  window.addEventListener('afterprint', done)
  setTimeout(() => window.print(), 60)
}

/* ---------- a plate: tap plus, or tap the plate to choose the swallow or the pepper ---------- */

function Plate({id, onAdd, onOpen, className = 'plate'}: {id: string; onAdd: Add; onOpen: (id: string) => void; className?: string}) {
  const p = piece(id)
  const [done, flash] = useFlash()
  const img = p.options[0].image
  return (
    <li className={className}>
      <button type="button" className="face" onClick={() => onOpen(id)}>{img && <span><img src={src(img)} alt="" loading="lazy" /></span>}<em>{t2(p.name)}</em>{p.line[0] && <small>{t2(p.line)}</small>}<b>{money(p.price)}</b></button>
      <button type="button" className="plus" data-done={done || undefined} aria-label={`${tr('Add', 'Ajouter')} ${t2(p.name)}`} onClick={() => { if (p.ask === 'swallow') onOpen(id); else { onAdd({id, opt: 0, note: first(id)}); flash() } }}><Icon name={done ? 'check' : 'plus'} /></button>
    </li>
  )
}

function Dish({id, onAdd, onClose}: {id: string; onAdd: Add; onClose: () => void}) {
  const p = piece(id)
  const c = choices(id)
  const [note, setNote] = useState(first(id))
  return (
    <div className="dish">
      <button type="button" className="shut" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button>
      {p.options[0].image && <img src={src(p.options[0].image)} alt="" />}
      <h2>{t2(p.name)}</h2>{p.line[0] && <p>{t2(p.line)}</p>}
      {c && <div className="chips" role="group" aria-label={p.ask === 'swallow' ? tr('Swallow', 'Pâte') : tr('Pepper', 'Piment')}>{c.map((x) => <button key={x[0]} type="button" aria-pressed={note === x} onClick={() => setNote(x)}>{cap(t2(x))}</button>)}</div>}
      <button type="button" className="btn2 red" onClick={() => { onAdd({id, opt: 0, note}); onClose() }}>{tr('Add to my order', 'Ajouter à la commande')}, {money(p.price)}</button>
    </div>
  )
}

/* ---------- home ---------- */

function Top({bag, onBag, onMenu, onTable}: {bag: Bag; onBag: () => void; onMenu: () => void; onTable: () => void}) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="top" data-menu={menu || undefined}>
      <a className="logo" href="#home">Savour</a>
      <nav id="nav" aria-label={tr('Main menu', 'Menu principal')} onClick={() => setMenu(false)}><a href="#home">{tr('Home', 'Accueil')}</a><button type="button" onClick={onMenu}>Menu</button><a href="#chops">Small chops</a><a href="#party">{tr('Party trays', 'Plateaux de fête')}</a><button type="button" onClick={onTable}>{tr('Book a table', 'Réserver')}</button></nav>
      <Lang />
      <button type="button" className="bagb" onClick={onBag} aria-label={tr(`Your order, ${bag.count} items`, `Votre commande, ${bag.count} plats`)}><Icon name="bag" /><span>{money(bag.goods)}</span></button>
      <button type="button" className="burger" aria-label="Menu" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
    </header>
  )
}

const Hero = ({onMenu}: {onMenu: () => void}) => (
  <section className="hero" id="home">
    <img src={src('hands')} alt={tr('Two hands holding a full bowl of egusi with assorted meat', 'Deux mains tenant un grand bol d’egusi aux viandes')} fetchPriority="high" />
    <div><h1>{tr('Come hungry', 'Venez affamé')}</h1><p>{tr('Egusi, jollof, amala and pepper soup, cooked fresh in Lekki every day.', 'Egusi, jollof, amala et pepper soup, cuisinés chaque jour à Lekki.')}</p><button type="button" className="btn2" onClick={onMenu}>{tr('See the menu', 'Voir le menu')}</button><a className="btn2 white" href={askLink()} target="_blank" rel="noreferrer">{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a></div>
    <Wave className="w-cream" />
  </section>
)

function Paper() {
  return (
    <div className="paper">
      <p className="logo">Savour</p>
      {GROUPS.map(([k, name]) => <section key={k}><h3>{t2(name)}</h3><ul>{PIECES.filter((p) => p.kind === k).map((p) => <li key={p.id}><span>{t2(p.name)}{p.line[0] && <small>{t2(p.line)}</small>}</span><b>{money(p.price)}</b></li>)}</ul></section>)}
      <div className="scan"><img src={`${BASE}qr/0.svg`} alt="" /><p>{tr('Scan to order from home', 'Scannez pour commander de chez vous')}<br />Lekki, Lagos<br />{tr('Every day, 11am to 11pm', 'Tous les jours, 11 h à 23 h')}</p></div>
    </div>
  )
}
const Tent = ({table}: {table: number}) => <div className="tent"><p className="logo">Savour</p><i><img src={`${BASE}qr/${table}.svg`} alt={tr(`QR code that opens the menu for table ${table}`, `QR code qui ouvre le menu de la table ${table}`)} /></i><b>{tr('Scan to see the menu', 'Scannez pour voir le menu')}</b><span>{tr('Table', 'Table')} {table}</span></div>

function Everywhere({onMenu}: {onMenu: (table?: number) => void}) {
  const [table, setTable] = useState(6)
  return (
    <section className="every" id="everywhere">
      <Wave className="w-gold" />
      <div className="say"><h2>{tr('One menu, everywhere', 'Un menu, partout')}</h2><p>{tr('Order from your house, scan the code on your table, or take the printed copy. When a price changes, the code stays the same.', 'Commandez de chez vous, scannez le code sur votre table ou prenez la version imprimée. Si un prix change, le code reste le même.')}</p><button type="button" className="btn2 red" onClick={() => onMenu()}>{tr('Open the menu', 'Ouvrir le menu')}</button><button type="button" className="btn2 white" onClick={() => printing('menu')}>{tr('Print it', 'L’imprimer')}</button></div>
      <div className="three">
        <button type="button" className="phone" onClick={() => onMenu(table)} aria-label={tr(`Open the menu as table ${table}`, `Ouvrir le menu de la table ${table}`)}><span><span className="ph"><b className="logo">Savour</b>{tr('Table', 'Table')} {table}</span>{['egusi', 'amala', 'jollof', 'peppersoup'].map((id) => <span className="pr" key={id}><img src={src(piece(id).options[0].image)} alt="" loading="lazy" /><span>{t2(piece(id).name)}<b>{money(piece(id).price)}</b></span></span>)}<span className="sendp">{tr('Send to the kitchen', 'Envoyer en cuisine')}</span></span></button>
        <div className="stand"><Tent table={table} /><div className="pick"><button type="button" aria-label={tr('Table before', 'Table précédente')} disabled={table < 2} onClick={() => setTable(table - 1)}><Icon name="minus" /></button><button type="button" className="pt" onClick={() => printing('card')}>{tr('Print this card', 'Imprimer la carte')}</button><button type="button" aria-label={tr('Next table', 'Table suivante')} disabled={table >= TABLES} onClick={() => setTable(table + 1)}><Icon name="plus" /></button></div></div>
        <div className="mini" aria-hidden="true"><Paper /></div>
      </div>
      <div className="printed" aria-hidden="true"><Paper /><Tent table={table} /></div>
    </section>
  )
}

function Swallow({onAdd}: {onAdd: Add}) {
  const [soup, setSoup] = useState('egusi')
  const [sw, setSw] = useState<Two>(SWALLOWS[0])
  const [done, flash] = useFlash()
  const s = SOUPS.find((x) => x.id === soup)!
  return (
    <section className="swallow">
      <div><h2>{tr('Pick your soup, pick your swallow', 'Votre soupe, votre pâte')}</h2>
        <div className="soups" role="group" aria-label={tr('Soup', 'Soupe')}>{SOUPS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === soup} onClick={() => setSoup(x.id)}><img src={src(x.image)} alt="" loading="lazy" />{t2(x.name)}</button>)}</div>
        <div className="chips" role="group" aria-label={tr('Swallow', 'Pâte')}>{SWALLOWS.map((x) => <button key={x[0]} type="button" aria-pressed={x === sw} onClick={() => setSw(x)}>{cap(t2(x))}</button>)}</div>
        <button type="button" className="btn2 red" onClick={() => { onAdd({id: soup, opt: 0, note: sw}); flash() }}>{done ? tr('Added to your order', 'Ajouté à la commande') : `${tr(`Add ${t2(s.name).toLowerCase()} and ${sw[0]}`, `Ajouter ${t2(s.name).toLowerCase()} et ${sw[1]}`)}, ${money(piece(soup).price)}`}</button>
      </div>
      <img src={src('efo')} alt={tr('A bowl of vegetable soup beside a ball of pounded yam', 'Un bol de soupe de légumes et une boule d’igname pilée')} loading="lazy" />
    </section>
  )
}

function Chops({onAdd, onOpen}: {onAdd: Add; onOpen: (id: string) => void}) {
  const [done, flash] = useFlash()
  return (
    <section className="chops" id="chops">
      <div className="lead"><div><h2>Small chops</h2><p>{tr('Fried when you order, packed hot. One tray is 60 pieces and feeds fifteen people.', 'Frits à la commande, emballés chauds. Un plateau de 60 pièces pour quinze personnes.')}</p><button type="button" className="btn2" onClick={() => { onAdd({id: 'chopstray', opt: 0}); flash() }}>{done ? tr('Added to your order', 'Ajouté à la commande') : `${tr('Add a tray', 'Ajouter un plateau')}, ${money(piece('chopstray').price)}`}</button></div><img src={src('chops')} alt={tr('A foil tray full of samosa, spring rolls and puff puff', 'Un plateau rempli de samoussas, nems et puff puff')} loading="lazy" /></div>
      <ul>{['puffpuff', 'samosa', 'rolls', 'pepperchicken'].map((id) => <Plate key={id} id={id} className="chop" onAdd={onAdd} onOpen={onOpen} />)}</ul>
    </section>
  )
}

function Party() {
  const [n, setN] = useState<Record<string, number>>({jollof: 1})
  const got = TRAYS.filter((t) => n[t.id])
  const trays = got.reduce((s, t) => s + n[t.id], 0)
  const total = got.reduce((s, t) => s + t.price * n[t.id], 0)
  const set = (id: string, by: number) => setN({...n, [id]: Math.max(0, Math.min(30, (n[id] ?? 0) + by))})
  const link = wa([tr('Hi Savour, I need party trays:', 'Bonjour Savour, il me faut des plateaux de fête :'), ...got.map((t) => `${n[t.id]} x ${t2(t.name)}${tr(': ', '\u00a0: ')}${money(t.price * n[t.id])}`), `Total${tr(': ', '\u00a0: ')}${money(total)}`, tr('The date and address are:', 'La date et l’adresse sont :'), '', sent()].join('\n'))
  return (
    <section className="party" id="party">
      <img src={src('trays')} alt={tr('Trays of jollof, fried rice with prawns, vegetable soup with snails and stew', 'Plateaux de riz jollof, riz aux crevettes, soupe aux escargots et sauce')} loading="lazy" />
      <div><h2>{tr("Owambe? We'll cook", 'Une fête ? On cuisine')}</h2><p>{tr('One tray feeds ten people. Order two days before.', 'Un plateau pour dix personnes. Commandez deux jours avant.')}</p>
        <ul>{TRAYS.map((t) => <li key={t.id}><span>{t2(t.name)}<b>{money(t.price)}</b></span><span className="step"><button type="button" disabled={!n[t.id]} aria-label={`${tr('One less', 'Un de moins')}: ${t2(t.name)}`} onClick={() => set(t.id, -1)}><Icon name="minus" /></button><i>{n[t.id] ?? 0}</i><button type="button" aria-label={`${tr('One more', 'Un de plus')}: ${t2(t.name)}`} onClick={() => set(t.id, 1)}><Icon name="plus" /></button></span></li>)}</ul>
        {trays > 0 ? <a className="btn2" href={link} target="_blank" rel="noreferrer">{tr(`Order for ${trays * 10} people`, `Commander pour ${trays * 10} personnes`)}, {money(total)}</a> : <p className="nil">{tr('Tap plus to add a tray.', 'Touchez plus pour ajouter un plateau.')}</p>}
      </div>
    </section>
  )
}

function Table() {
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('19:30')
  const [n, setN] = useState(2)
  const [name, setName] = useState('')
  const loc = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const days = Array.from({length: 7}, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return cap(d.toLocaleDateString(loc, {weekday: 'long', day: 'numeric', month: 'long'})) })
  const link = wa([tr('Hi Savour, please keep a table for me.', 'Bonjour Savour, je voudrais réserver une table.'), `${tr('Day: ', 'Jour : ')}${days[day]}`, `${tr('Time: ', 'Heure : ')}${time}`, `${tr('People: ', 'Personnes : ')}${n}`, ...(name.trim() ? [`${tr('Name: ', 'Nom : ')}${name.trim()}`] : []), '', sent()].join('\n'))
  return (
    <div className="booking">
      <h2>{tr('Book a table', 'Réserver une table')}</h2>
      <div className="fields2">
        <label>{tr('Day', 'Jour')}<select value={day} onChange={(e) => setDay(+e.target.value)}>{days.map((d, k) => <option key={d} value={k}>{d}</option>)}</select></label>
        <label>{tr('Time', 'Heure')}<select value={time} onChange={(e) => setTime(e.target.value)}>{TIMES.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>{tr('How many people', 'Combien de personnes')}<select value={n} onChange={(e) => setN(+e.target.value)}>{Array.from({length: 20}, (_, k) => <option key={k}>{k + 1}</option>)}</select></label>
        <label>{tr('Your name', 'Votre nom')}<input value={name} maxLength={40} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
      </div>
      <a className="btn2 red" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Keep my table', 'Réserver ma table')}</a>
    </div>
  )
}

function Order({bag, table, onClose}: {bag: Bag; table: number; onClose: () => void}) {
  const kitchen = wa([tr(`Hi Savour, this is table ${table}. Please bring:`, `Bonjour Savour, table ${table}. Merci d’apporter :`), ...bag.lines.map((l) => { const s = show(l); return `${l.qty} x ${s.name}${s.detail ? ` (${s.detail})` : ''}` }), `Total${tr(': ', '\u00a0: ')}${money(bag.goods)}`, '', sent()].join('\n'))
  return (
    <div className="slip">
      <div className="h"><h2>{table ? `${tr('Table', 'Table')} ${table}` : tr('Your order', 'Votre commande')}</h2><button type="button" className="shut" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
      {!bag.lines.length ? <><p>{tr('Nothing here yet.', 'Rien pour le moment.')}</p><button type="button" className="btn2 red" onClick={onClose}>{tr('Pick some food', 'Choisir un plat')}</button></> : <>
        <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><div><b>{s.name}</b>{s.detail && <span>{cap(s.detail)}</span>}<strong>{money(s.price * l.qty)}</strong></div><Qty bag={bag} line={l} /></li> })}</ul>
        {table ? <a className="btn2 red" href={kitchen} target="_blank" rel="noreferrer">{tr('Send to the kitchen', 'Envoyer en cuisine')}, {money(bag.goods)}</a> : <><Fields bag={bag} /><Sums bag={bag} goods={tr('Food', 'Plats')} /><Send bag={bag} /><p className="tiny">{tr('Pay by bank transfer when we confirm. It reaches you hot in about 60 minutes.', 'Virement ou Mobile Money à la confirmation. Livré chaud en 60 minutes environ.')}</p></>}
      </>}
    </div>
  )
}

/* ---------- the menu: what the QR code opens ---------- */

function Menu({table, bag, onAdd, onOpen, onBag, onHome}: {table: number; bag: Bag; onAdd: Add; onOpen: (id: string) => void; onBag: () => void; onHome: () => void}) {
  const now = useActive(GROUPS.map((g) => g[0]))
  return (
    <div className="menu">
      <header><button type="button" className="logo" onClick={onHome} aria-label={tr('Savour home page', 'Accueil Savour')}>Savour</button>{table > 0 && <b>{tr('Table', 'Table')} {table}</b>}<button type="button" className="home" onClick={onHome}>{tr('Home', 'Accueil')}</button><button type="button" className="pt" onClick={() => printing('menu')}>{tr('Print', 'Imprimer')}</button><Lang /></header>
      <nav aria-label={tr('Menu sections', 'Parties du menu')}>{GROUPS.map(([k, name]) => <a key={k} href={`#${k}`} aria-current={now === k || undefined} onClick={(e) => { e.preventDefault(); document.getElementById(k)?.scrollIntoView() }}>{t2(name)}</a>)}</nav>
      <main>{GROUPS.map(([k, name]) => <section key={k} id={k}><h2>{t2(name)}</h2><ul className={k === 'drink' ? 'words' : ''}>{PIECES.filter((p) => p.kind === k).map((p) => <Plate key={p.id} id={p.id} className="item" onAdd={onAdd} onOpen={onOpen} />)}</ul></section>)}</main>
      {bag.count > 0 && <button type="button" className="orderbar" onClick={onBag}><i>{bag.count}</i>{table ? tr('Send to the kitchen', 'Envoyer en cuisine') : tr('See your order', 'Voir la commande')}<b>{money(bag.goods)}</b></button>}
      <div className="printed" aria-hidden="true"><Paper /></div>
    </div>
  )
}

/* The QR code opens /menu?table=6. */
const place = () => {
  const on = /\/menu\/?$/.test(window.location.pathname)
  const t = Math.floor(Number(new URLSearchParams(window.location.search).get('table')))
  return {on, table: on && t >= 1 && t <= TABLES ? t : 0}
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [at, setAt] = useState(place)
  const [open, setOpen] = useState<string | null>(null)
  const [slip, setSlip] = useState(false)
  const [book, setBook] = useState(false)
  useEffect(() => { const f = () => { setAt(place()); window.scrollTo(0, 0) }; window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f) }, [])
  const to = (path: string) => { history.pushState(null, '', BASE + path); setAt(place()); window.scrollTo({top: 0, behavior: 'instant'}) }
  const menu = (table?: number) => to(table ? `menu?table=${table}` : 'menu')
  let page: ReactNode
  if (at.on) page = <Menu table={at.table} bag={bag} onAdd={bag.add} onOpen={setOpen} onBag={() => setSlip(true)} onHome={() => to('')} />
  else page = (
    <>
      <Top bag={bag} onBag={() => setSlip(true)} onMenu={() => menu()} onTable={() => setBook(true)} />
      <main>
        <Hero onMenu={() => menu()} />
        <section className="today"><h2>{tr('What will you eat today?', 'Que mangez-vous aujourd’hui ?')}</h2><ul>{HOME.map((id) => <Plate key={id} id={id} onAdd={bag.add} onOpen={setOpen} />)}</ul><button type="button" className="more" onClick={() => menu()}>{tr('See the full menu', 'Voir tout le menu')}</button></section>
        <Everywhere onMenu={menu} />
        <Swallow onAdd={bag.add} />
        <Chops onAdd={bag.add} onOpen={setOpen} />
        <Party />
        <section className="already"><h2>{tr('Hungry already?', 'Déjà faim ?')}</h2><button type="button" className="btn2 red" onClick={() => (bag.count ? setSlip(true) : menu())}>{bag.count ? tr('Finish your order', 'Terminer la commande') : tr('Order now', 'Commander')}</button><img src={src('handbowl')} alt={tr('A hand holding a bowl of jollof rice and chicken', 'Une main tenant un bol de riz jollof au poulet')} loading="lazy" /></section>
      </main>
      <footer>
        <div className="cols">
          <div><p className="logo">Savour</p><a className="btn2" href={askLink()} target="_blank" rel="noreferrer">{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a></div>
          <div><b>{tr('Eat', 'Manger')}</b><button type="button" onClick={() => menu()}>Menu</button><a href="#chops">Small chops</a><a href="#party">{tr('Party trays', 'Plateaux de fête')}</a><button type="button" onClick={() => printing('menu')}>{tr('Print the menu', 'Imprimer le menu')}</button></div>
          <div><b>{tr('Delivery', 'Livraison')}</b>{AREAS.slice(0, 3).map((a) => <p key={a.id}>{t2(a.name)}, {money(a.fee!)}</p>)}</div>
          <div><b>{tr('Come in', 'Venir')}</b><p>Lekki, Lagos</p><p>{tr('Every day, 11am to 11pm', 'Tous les jours, 11 h à 23 h')}</p><button type="button" onClick={() => setBook(true)}>{tr('Book a table', 'Réserver une table')}</button><a href={studioLink()} target="_blank" rel="noreferrer">+229 01 61 06 74 68</a></div>
        </div>
        <p className="end"><span>© 2026 Savour</span><Credit /></p>
      </footer>
      {bag.count > 0 && <button type="button" className="orderbar" onClick={() => setSlip(true)}><i>{bag.count}</i>{tr('See your order', 'Voir la commande')}<b>{money(bag.goods)}</b></button>}
    </>
  )
  return (
    <>
      {page}
      <Layer open={!!open} onClose={() => setOpen(null)} className="box" label={open ? t2(piece(open).name) : ''}>{open && <Dish key={open + getLang()} id={open} onAdd={bag.add} onClose={() => setOpen(null)} />}</Layer>
      <Layer open={slip} onClose={() => setSlip(false)} className="side" label={tr('Your order', 'Votre commande')}><Order bag={bag} table={at.table} onClose={() => setSlip(false)} /></Layer>
      <Layer open={book} onClose={() => setBook(false)} className="box" label={tr('Book a table', 'Réserver une table')}><button type="button" className="shut" onClick={() => setBook(false)} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button><Table /></Layer>
    </>
  )
}
