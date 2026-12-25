import {useState, type CSSProperties} from 'react'
import {AREAS, ASK, COUPLE, EGUSI, PIECES, TRAYS, photo, piece, type Kind} from './content'
import {getLang, money, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop, useReveal} from './motion'
import {BagPanel, Footer, Nav, useFlash} from './shell'
import {sent, useBag, wa, type NewLine} from './store'

type Add = (l: NewLine) => void
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function Hero({onAdd}: {onAdd: Add}) {
  const [done, flash] = useFlash()
  const p = piece('egusi')
  return (
    <section className="hero" id="home">
      <div className="say">
        <h1>{tr('Hot Nigerian food, brought to your door', 'La cuisine nigériane, livrée chaude')}</h1>
        <p>{tr('Cooked fresh in Lekki every day, from noon to 10pm.', 'Préparée chaque jour à Lekki, de 12 h à 22 h.')}</p>
        <div className="acts"><a className="btn white" href="#menu">{tr('See the menu', 'Voir le menu')}</a><a className="btn clear" href="#table">{tr('Book a table', 'Réserver une table')}</a></div>
      </div>
      <div className="pot">
        <img src={photo(EGUSI, 1200, 1140)} srcSet={`${photo(EGUSI, 800, 760)} 800w, ${photo(EGUSI, 1200, 1140)} 1200w, ${photo(EGUSI, 1800, 1710)} 1800w`} sizes="(max-width: 900px) 100vw, 60vw" alt={tr('Two hands holding a big plate of egusi soup with assorted meat', 'Deux mains tenant un grand plat d’egusi aux viandes assorties')} fetchPriority="high" />
        <div className="dish"><p><b>{t2(p.name)}</b>{money(p.price)}</p><button type="button" className="btn" onClick={() => { onAdd({id: p.id, opt: 0, note: ASK.swallow.choices[0]}); flash() }}>{done ? <><Icon name="check" />{tr('Added', 'Ajouté')}</> : tr('Add', 'Ajouter')}</button></div>
      </div>
    </section>
  )
}

function Plate({id, onAdd}: {id: string; onAdd: Add}) {
  const p = piece(id)
  const ask = p.ask && ASK[p.ask]
  const [n, setN] = useState(p.ask === 'pepper' ? 1 : 0)
  const [done, flash] = useFlash()
  return (
    <li>
      <img src={photo(p.options[0].image, 640, 560)} alt={t2(p.name)} loading="lazy" width={640} height={560} />
      <h3>{t2(p.name)}</h3>
      {ask ? (
        <label className="ask"><span className="sr">{t2(ask.label)}</span><select value={n} onChange={(e) => setN(+e.target.value)}>{ask.choices.map((c, k) => <option key={k} value={k}>{cap(t2(c))}</option>)}</select><Icon name="down" /></label>
      ) : <p>{t2(p.line)}</p>}
      <div className="row"><strong>{money(p.price)}</strong><button type="button" className="btn mini" aria-label={`${tr('Add', 'Ajouter')} ${t2(p.name)}`} onClick={() => { onAdd({id, opt: 0, note: ask?.choices[n]}); flash() }}>{done ? tr('Added', 'Ajouté') : tr('Add', 'Ajouter')}</button></div>
    </li>
  )
}

function Menu({onAdd}: {onAdd: Add}) {
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const [all, setAll] = useState(false)
  const few = kind === 'all' && !all
  const kinds: [Kind | 'all', string][] = [['all', tr('Everything', 'Tout')], ['rice', tr('Rice', 'Riz')], ['soup', tr('Soups', 'Soupes')], ['grill', tr('Grills', 'Grillades')], ['side', tr('Sides and drinks', 'À côté et boissons')]]
  const list = PIECES.filter((p) => kind === 'all' ? p.id !== 'egusi' : p.kind === kind)
  return (
    <section className="menu" id="menu">
      <div className="head" data-reveal>
        <h2>{tr('What are you eating today?', 'Vous mangez quoi aujourd’hui ?')}</h2>
        <div className="kinds">{kinds.map(([k, name]) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{name}</button>)}</div>
      </div>
      <ul className="grid" data-few={few || undefined}>{list.map((p) => <Plate key={p.id} id={p.id} onAdd={onAdd} />)}</ul>
      {few && <button type="button" className="line more" onClick={() => setAll(true)}>{tr('Show the full menu', 'Voir tout le menu')}</button>}
    </section>
  )
}

function Party() {
  const [people, setPeople] = useState(30)
  const [on, setOn] = useState(['jollof', 'chicken'])
  const each = Math.ceil(people / 10)
  const picked = TRAYS.filter((x) => on.includes(x.id))
  const total = picked.reduce((n, x) => n + x.price * each, 0)
  const link = wa([tr(`Hi Second Helping, I need party trays for ${people} people:`, `Bonjour Second Helping, il me faut des plateaux pour ${people} personnes :`), ...picked.map((x) => `${each} x ${t2(x.name)}${tr(': ', '\u00a0: ')}${money(x.price * each)}`), `Total${tr(': ', '\u00a0: ')}${money(total)}`, tr('The date and address are:', 'La date et l’adresse sont :'), '', sent()].join('\n'))
  return (
    <section className="party" id="party">
      <div className="top">
        <h2>{tr('Feeding a crowd?', 'Beaucoup de monde à nourrir ?')}</h2>
        <p>{tr('One tray feeds ten people. Move the slider and pick what you want. Please order two days before.', 'Un plateau nourrit dix personnes. Déplacez le curseur et choisissez. Commandez deux jours avant.')}</p>
      </div>
      <div className="trays">
        {TRAYS.map((x) => {
          const yes = on.includes(x.id)
          return (
            <button key={x.id} type="button" aria-pressed={yes} onClick={() => setOn(yes ? on.filter((y) => y !== x.id) : [...on, x.id])}>
              <img src={photo(x.image, 800, 560)} alt="" loading="lazy" width={800} height={560} /><i>{yes && <Icon name="check" />}</i>
              <b>{t2(x.name)}</b><span>{yes ? `${each} x ${money(x.price)}` : `${money(x.price)} ${tr('a tray', 'le plateau')}`}</span>
            </button>
          )
        })}
      </div>
      <div className="sum">
        <div><label htmlFor="people">{tr('How many people?', 'Combien de personnes ?')} <b>{people}</b></label><input id="people" type="range" min={10} max={150} step={5} value={people} onChange={(e) => setPeople(+e.target.value)} style={{'--at': (people - 10) / 140} as CSSProperties} /></div>
        <p>{tr('Total', 'Total')}<strong aria-live="polite">{money(total)}</strong></p>
        {picked.length ? <a className="btn white" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order the trays', 'Commander')}</a> : <button type="button" className="btn white" disabled>{tr('Pick a tray', 'Choisissez un plateau')}</button>}
      </div>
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
  const days = Array.from({length: 7}, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d })
  const f = (d: Date, o: Intl.DateTimeFormatOptions) => cap(d.toLocaleDateString(loc, o))
  const full = f(days[day], {weekday: 'long', day: 'numeric', month: 'long'})
  const link = wa([tr('Hi Second Helping, please keep a table for me.', 'Bonjour Second Helping, je voudrais réserver une table.'), `${tr('Day: ', 'Jour : ')}${full}`, `${tr('Time: ', 'Heure : ')}${time}`, `${tr('People: ', 'Personnes : ')}${n}`, ...(name.trim() ? [`${tr('Name: ', 'Nom : ')}${name.trim()}`] : []), '', sent()].join('\n'))
  return (
    <section className="table" id="table">
      <div className="shot"><img src={photo(COUPLE, 1200, 1000)} srcSet={`${photo(COUPLE, 800, 660)} 800w, ${photo(COUPLE, 1600, 1320)} 1600w`} sizes="(max-width: 900px) 100vw, 50vw" alt={tr('A couple having dinner at a table with a green cloth', 'Un couple dîne à une table à nappe verte')} loading="lazy" /></div>
      <div className="book">
        <h2>{tr('Eat with us', 'Mangez chez nous')}</h2>
        <h3>{tr('Which day?', 'Quel jour ?')}</h3>
        <div className="days">{days.map((d, k) => <button key={k} type="button" aria-pressed={k === day} aria-label={f(d, {weekday: 'long', day: 'numeric', month: 'long'})} onClick={() => setDay(k)}>{f(d, {weekday: 'short'}).replace('.', '')}<b>{d.getDate()}</b></button>)}</div>
        <h3>{tr('What time?', 'À quelle heure ?')}</h3>
        <div className="times">{TIMES.map((x) => <button key={x} type="button" aria-pressed={x === time} onClick={() => setTime(x)}>{x}</button>)}</div>
        <div className="two">
          <div><h3>{tr('How many people?', 'Combien de personnes ?')}</h3><div className="step"><button type="button" aria-label={tr('Fewer', 'Moins')} disabled={n < 2} onClick={() => setN(n - 1)}><Icon name="minus" /></button><b>{n}</b><button type="button" aria-label={tr('More', 'Plus')} disabled={n > 19} onClick={() => setN(n + 1)}><Icon name="plus" /></button></div></div>
          <label><h3>{tr('Your name', 'Votre nom')}</h3><input value={name} maxLength={40} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
        </div>
        <a className="btn gold" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Book this table', 'Réserver cette table')}</a>
      </div>
    </section>
  )
}

function Visit() {
  const rows: [Two, string][] = [
    [['Where we are', 'Adresse'], 'Admiralty Way, Lekki, Lagos'],
    [['Open every day', 'Ouvert tous les jours'], tr('12 noon to 10pm', 'De 12 h à 22 h')],
    ...AREAS.map((a): [Two, string] => [a.fee ? a.name : ['Pick up', 'À emporter'], a.fee ? `${tr('Delivery', 'Livraison')} ${money(a.fee)}` : tr('Free, ready in 25 minutes', 'Gratuit, prêt en 25 minutes')]),
  ]
  return <section className="visit" id="visit"><h2>{tr('Find us, or we come to you', 'Venez, ou nous livrons')}</h2><dl>{rows.map(([k, v]) => <div key={k[0]}><dt>{t2(k)}</dt><dd>{v}</dd></div>)}</dl></section>
}

export default function App() {
  useLang()
  useReveal()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [open, setOpen] = useState(false)
  return (
    <>
      <Nav count={bag.count} onBag={() => setOpen(true)} />
      <main>
        <Hero onAdd={bag.add} />
        <Menu onAdd={bag.add} />
        <Party />
        <Table />
        <Visit />
      </main>
      <Footer />
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
