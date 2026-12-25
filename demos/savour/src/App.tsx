import {useEffect, useState, type CSSProperties} from 'react'
import {ASK, COUPLE, EGUSI, PIECES, TRAYS, photo, piece, type Kind, type Piece} from './content'
import {getLang, money, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useActive, useKeys, useOpenAtTop} from './motion'
import {Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {keyOf, sent, show, studioLink, useBag, wa, type Bag, type NewLine} from './store'

type Add = (l: NewLine) => void
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const GROUPS: [Kind, Two][] = [['rice', ['Rice', 'Riz']], ['soup', ['Soups and swallow', 'Soupes et pâtes']], ['grill', ['From the grill', 'Au gril']], ['side', ['Small things and drinks', 'Petits plats et boissons']]]
/* The label already says pepper, so the choices can be short. */
const short = (s: string) => s.replace(/ (pepper|de piment)$/, '').replace(/^piment /, '')
const plate = (w: number) => `${photo(EGUSI, w, w)}&crop=focalpoint&fp-x=.546&fp-y=.553&fp-z=1.22`

/* The kitchen runs on Lagos time, wherever the customer is. */
const useOpen = () => {
  const now = () => { const h = (new Date().getUTCHours() + 1) % 24; return h >= 12 && h < 22 }
  const [on, set] = useState(now)
  useEffect(() => { const t = setInterval(() => set(now()), 60000); return () => clearInterval(t) }, [])
  return on
}

function Top() {
  const on = useOpen()
  return (
    <header className="top">
      <a className="logo" href="#home">Savour</a>
      <p className="state" data-on={on || undefined}>{on ? tr('Kitchen is open until 10pm', 'Cuisine ouverte jusqu’à 22 h') : tr('Order now for 12 noon', 'Commandez pour midi')}</p>
      <nav aria-label={tr('Main menu', 'Menu principal')}><a href="#home">{tr('Home', 'Accueil')}</a><a href="#menu">Menu</a><a href="#party">{tr('Parties', 'Fêtes')}</a><a href="#table">{tr('Tables', 'Tables')}</a></nav>
      <Lang />
    </header>
  )
}

function Hero({onAdd}: {onAdd: Add}) {
  const [done, flash] = useFlash()
  const p = piece('egusi')
  return (
    <section className="hero" id="home">
      <h1>{tr('Hungry? We are already cooking.', 'Faim ? Nous cuisinons déjà.')}</h1>
      <div className="plate"><img src={plate(1000)} srcSet={`${plate(600)} 600w, ${plate(1000)} 1000w, ${plate(1500)} 1500w`} sizes="(max-width: 900px) 105vw, 46vw" alt={tr('A full plate of egusi soup with assorted meat', 'Une assiette d’egusi aux viandes assorties')} fetchPriority="high" /></div>
      <div className="today">
        <p>{tr('Today', 'Aujourd’hui')}: <b>{t2(p.name)}</b></p>
        <button type="button" onClick={() => { onAdd({id: p.id, opt: 0, note: ASK.swallow.choices[0]}); flash() }}>{done ? tr('It is on your order', 'Ajouté à la commande') : <>{tr('Add with pounded yam', 'Ajouter avec igname pilée')} <b>{money(p.price)}</b></>}</button>
      </div>
    </section>
  )
}

function Row({p, onAdd}: {p: Piece; onAdd: Add}) {
  const ask = p.ask && ASK[p.ask]
  const [n, setN] = useState(p.ask === 'pepper' ? 1 : 0)
  const [done, flash] = useFlash()
  return (
    <li>
      <div className="say">
        <h3>{t2(p.name)}</h3>
        <p>{t2(p.line)}</p>
        {ask && <div className="ask" role="group" aria-label={t2(ask.label)}>{p.ask === 'pepper' && <span>{t2(ask.label)}</span>}{ask.choices.map((c, k) => <button key={k} type="button" aria-pressed={k === n} onClick={() => setN(k)}>{cap(short(t2(c)))}</button>)}</div>}
        <strong>{money(p.price)}</strong>
      </div>
      <div className="shot">
        <img src={photo(p.options[0].image, 480, 480)} alt={t2(p.name)} loading="lazy" width={480} height={480} />
        <button type="button" data-done={done || undefined} aria-label={`${tr('Add', 'Ajouter')} ${t2(p.name)}`} onClick={() => { onAdd({id: p.id, opt: 0, note: ask?.choices[n]}); flash() }}><Icon name={done ? 'check' : 'plus'} /></button>
      </div>
    </li>
  )
}

/* The order fills up like the paper slip that goes to the kitchen. */
function Slip({bag}: {bag: Bag}) {
  return (
    <div className="slip">
      <h2>{tr('Your order', 'Votre commande')}</h2>
      {!bag.lines.length ? <p className="none">{tr('Nothing here yet. Tap the plus on any plate.', 'Rien pour le moment. Touchez le plus sur un plat.')}</p> : (
        <>
          <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><div><b>{s.name}</b>{s.detail && <span>{s.detail}</span>}</div><strong>{money(s.price * l.qty)}</strong><Qty bag={bag} line={l} /></li> })}</ul>
          <Fields bag={bag} />
          <Sums bag={bag} goods={tr('Food', 'Plats')} />
          <Send bag={bag} />
          <p className="tiny">{tr('Pay by bank transfer when we confirm. It reaches you hot in about 60 minutes.', 'Virement à la confirmation. Livré chaud en 60 minutes environ.')}</p>
        </>
      )}
    </div>
  )
}

function Counter({bag}: {bag: Bag}) {
  const now = useActive(GROUPS.map((g) => g[0]))
  return (
    <section className="counter" id="menu">
      <nav className="cats" aria-label={tr('Menu sections', 'Parties du menu')}>{GROUPS.map(([k, name]) => <a key={k} href={`#${k}`} aria-current={now === k || undefined}>{t2(name)}</a>)}</nav>
      <div className="list">{GROUPS.map(([k, name]) => <section key={k} id={k}><h2>{t2(name)}</h2><ul>{PIECES.filter((p) => p.kind === k).map((p) => <Row key={p.id} p={p} onAdd={bag.add} />)}</ul></section>)}</div>
      <aside><Slip bag={bag} /></aside>
    </section>
  )
}

function Party() {
  const [people, setPeople] = useState(30)
  const [on, setOn] = useState(['jollof', 'chicken'])
  const each = Math.ceil(people / 10)
  const picked = TRAYS.filter((x) => on.includes(x.id))
  const total = picked.reduce((n, x) => n + x.price * each, 0)
  const link = wa([tr(`Hi Savour, I need party trays for ${people} people:`, `Bonjour Savour, il me faut des plateaux pour ${people} personnes :`), ...picked.map((x) => `${each} x ${t2(x.name)}${tr(': ', '\u00a0: ')}${money(x.price * each)}`), `Total${tr(': ', '\u00a0: ')}${money(total)}`, tr('The date and address are:', 'La date et l’adresse sont :'), '', sent()].join('\n'))
  return (
    <section className="party" id="party">
      <h2>{tr('Food for', 'À manger pour')} <output>{people}</output> {tr('people', 'personnes')}</h2>
      <input aria-label={tr('How many people?', 'Combien de personnes ?')} id="people" type="range" min={10} max={150} step={5} value={people} onChange={(e) => setPeople(+e.target.value)} style={{'--at': (people - 10) / 140} as CSSProperties} />
      <ul>{TRAYS.map((x) => { const yes = on.includes(x.id); return (
        <li key={x.id}><button type="button" aria-pressed={yes} onClick={() => setOn(yes ? on.filter((y) => y !== x.id) : [...on, x.id])}><img src={photo(x.image, 700, 420)} alt="" loading="lazy" width={700} height={420} /><b>{t2(x.name)}</b><span>{yes ? `${each} ${tr(each > 1 ? 'trays' : 'tray', each > 1 ? 'plateaux' : 'plateau')}, ${money(x.price * each)}` : tr('Tap to add', 'Touchez pour ajouter')}</span></button></li>) })}</ul>
      <div className="end"><p>{tr('One tray feeds ten. Order two days before.', 'Un plateau nourrit dix personnes. Commandez deux jours avant.')}</p>{picked.length > 0 && <a href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order trays', 'Commander')} <b>{money(total)}</b></a>}</div>
    </section>
  )
}

const TIMES = ['12:00', '14:00', '16:00', '18:00', '19:30', '21:00']
function Table() {
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('19:30')
  const [n, setN] = useState(2)
  const [name, setName] = useState('')
  const loc = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const days = Array.from({length: 7}, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return cap(d.toLocaleDateString(loc, {weekday: 'long', day: 'numeric', month: 'long'})) })
  const link = wa([tr('Hi Savour, please keep a table for me.', 'Bonjour Savour, je voudrais réserver une table.'), `${tr('Day: ', 'Jour : ')}${days[day]}`, `${tr('Time: ', 'Heure : ')}${time}`, `${tr('People: ', 'Personnes : ')}${n}`, ...(name.trim() ? [`${tr('Name: ', 'Nom : ')}${name.trim()}`] : []), '', sent()].join('\n'))
  return (
    <section className="table" id="table">
      <img src={photo(COUPLE, 1600, 1000)} srcSet={`${photo(COUPLE, 800, 660)} 800w, ${photo(COUPLE, 1900, 1100)} 1900w`} sizes="100vw" alt={tr('A couple having dinner at a table with a green cloth', 'Un couple dîne à une table à nappe verte')} loading="lazy" />
      <div className="card">
        <h2>{tr('Keep a table for', 'Une table pour')} <span className="step"><button type="button" aria-label={tr('Fewer people', 'Moins')} disabled={n < 2} onClick={() => setN(n - 1)}><Icon name="minus" /></button><b>{n}</b><button type="button" aria-label={tr('More people', 'Plus')} disabled={n > 19} onClick={() => setN(n + 1)}><Icon name="plus" /></button></span></h2>
        <label>{tr('Day', 'Jour')}<select value={day} onChange={(e) => setDay(+e.target.value)}>{days.map((d, k) => <option key={d} value={k}>{d}</option>)}</select></label>
        <label>{tr('Time', 'Heure')}<select value={time} onChange={(e) => setTime(e.target.value)}>{TIMES.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>{tr('Your name', 'Votre nom')}<input value={name} maxLength={40} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
        <a className="keep" href={link} target="_blank" rel="noreferrer">{tr('Keep my table', 'Réserver ma table')}</a>
      </div>
    </section>
  )
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [open, setOpen] = useState(false)
  return (
    <>
      <Top />
      <main><Hero onAdd={bag.add} /><Counter bag={bag} /><Party /><Table /></main>
      <footer>
        <p className="addr">Admiralty Way, Lekki, Lagos<br />{tr('Every day, 12 noon to 10pm', 'Tous les jours, de 12 h à 22 h')}</p>
        <a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a>
        <Credit />
      </footer>
      {bag.count > 0 && <button type="button" className="orderbar" onClick={() => setOpen(true)}><i>{bag.count}</i>{tr('See your order', 'Voir la commande')}<b>{money(bag.goods)}</b></button>}
      <Layer open={open} onClose={() => setOpen(false)} className="slipbox" label={tr('Your order', 'Votre commande')}><button type="button" className="shut" onClick={() => setOpen(false)}>{tr('Back to the menu', 'Retour au menu')}</button><Slip bag={bag} /></Layer>
    </>
  )
}
