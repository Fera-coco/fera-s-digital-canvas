import {useState} from 'react'
import {AREAS, COUPLE, MAN, PIECES, ROLL, SMELLS, photo, piece, type Smell} from './content'
import {money, t2, tr, useLang, type Two} from './i18n'
import {Icon} from './icons'
import {useKeys, useOpenAtTop, useReveal} from './motion'
import {BagPanel, Footer, Nav, useFlash} from './shell'
import {useBag, type NewLine} from './store'

type Add = (l: NewLine) => void
const SCENTS = PIECES.filter((p) => p.smell)

function Sizes({id, n, setN}: {id: string; n: number; setN: (n: number) => void}) {
  return <div className="sizes" role="group" aria-label={tr('Size', 'Format')}>{piece(id).options.map((o, k) => <button key={k} type="button" aria-pressed={k === n} aria-label={t2(o.name)} onClick={() => setN(k)}>{t2(o.name).replace(/ ?(roll-on|oil|spray|Roll-on|Huile|Spray) ?/, '')}</button>)}</div>
}

function Hero({onAdd}: {onAdd: Add}) {
  const p = piece('dry')
  const [n, setN] = useState(0)
  const [done, flash] = useFlash()
  return (
    <section className="hero" id="home">
      <img className="bottle" src={photo(p.options[0].image, 900, 1200)} srcSet={`${photo(p.options[0].image, 500, 667)} 500w, ${photo(p.options[0].image, 900, 1200)} 900w`} sizes="(max-width: 900px) 50vw, 32vw" alt={tr('A round perfume bottle beside a stone', 'Un flacon de parfum rond près d’une pierre')} fetchPriority="high" />
      <div className="mid">
        <h1>{tr('Perfume that stays with you', 'Un parfum qui reste sur vous')}</h1>
        <div className="one">
          <h2>{t2(p.name)}</h2>
          <p>{t2(p.notes)}</p>
          <Sizes id="dry" n={n} setN={setN} />
          <div className="row"><strong>{money(p.options[n].price!)}<small>{t2(p.options[n].name)}</small></strong><button type="button" className="btn" onClick={() => { onAdd({id: 'dry', opt: n}); flash() }}>{done ? <><Icon name="check" />{tr('Added', 'Ajouté')}</> : tr('Add to bag', 'Ajouter')}</button></div>
        </div>
      </div>
      <img className="man" src={photo(MAN, 900, 1200, '&crop=bottom')} srcSet={`${photo(MAN, 500, 667, '&crop=bottom')} 500w, ${photo(MAN, 900, 1200, '&crop=bottom')} 900w`} sizes="(max-width: 900px) 50vw, 32vw" alt={tr('A man in an open white shirt', 'Un homme en chemise blanche ouverte')} fetchPriority="high" />
    </section>
  )
}

function Scent({id, onAdd}: {id: string; onAdd: Add}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [done, flash] = useFlash()
  return (
    <li>
      <img src={photo(p.options[0].image, 720, 800)} alt={t2(p.name)} loading="lazy" width={720} height={800} />
      <h3>{t2(p.name)}</h3>
      <p>{t2(p.notes)}</p>
      {!p.body && <p className="when">{t2(p.when)}</p>}
      {!p.body && <Sizes id={id} n={n} setN={setN} />}
      <div className="row"><strong>{money(p.options[n].price ?? p.price)}<small>{t2(p.options[n].name)}</small></strong><button type="button" className="btn mini" aria-label={`${tr('Add', 'Ajouter')} ${t2(p.name)}`} onClick={() => { onAdd({id, opt: n}); flash() }}>{done ? tr('Added', 'Ajouté') : tr('Add', 'Ajouter')}</button></div>
    </li>
  )
}

function Scents({onAdd}: {onAdd: Add}) {
  const [smell, setSmell] = useState<Smell | 'all'>('all')
  const [all, setAll] = useState(false)
  const few = smell === 'all' && !all
  return (
    <section className="scents" id="scents">
      <h2 data-reveal>{tr('Which smells do you like?', 'Quelles odeurs aimez-vous ?')}</h2>
      <div className="kinds"><button type="button" aria-pressed={smell === 'all'} onClick={() => setSmell('all')}>{tr('Show me all', 'Tout voir')}</button>{SMELLS.map(([k, name]) => <button key={k} type="button" aria-pressed={smell === k} onClick={() => setSmell(k)}>{t2(name)}</button>)}</div>
      <ul className="grid" data-few={few || undefined}>{SCENTS.filter((p) => smell === 'all' ? p.id !== 'dry' : p.smell === smell).map((p) => <Scent key={p.id} id={p.id} onAdd={onAdd} />)}</ul>
      {few && <button type="button" className="line more" onClick={() => setAll(true)}>{tr('Show all the scents', 'Voir tous les parfums')}</button>}
    </section>
  )
}

function Three({onAdd}: {onAdd: Add}) {
  const [pick, setPick] = useState<string[]>(['rain', 'amber'])
  const [done, flash] = useFlash()
  const left = 3 - pick.length
  const tap = (id: string) => setPick((x) => (x.includes(id) ? x.filter((y) => y !== id) : x.length < 3 ? [...x, id] : [...x.slice(1), id]))
  const box = piece('box')
  const names = (k: 0 | 1) => pick.map((id) => piece(id).name[k]).join(' + ')
  return (
    <section className="three" id="three">
      <div className="text">
        <h2>{tr('Cannot choose? Take three', 'Vous hésitez ? Prenez-en trois')}</h2>
        <p>{tr('Three 10ml roll-ons in one box. Wear each one for a week, then buy the big bottle of the one people ask you about.', 'Trois roll-ons de 10 ml dans un coffret. Portez chacun une semaine, puis achetez le grand flacon de votre préféré.')}</p>
        <div className="picks">{SCENTS.map((p) => <button key={p.id} type="button" aria-pressed={pick.includes(p.id)} onClick={() => tap(p.id)}><img src={photo(p.options[0].image, 160, 160)} alt="" width={160} height={160} loading="lazy" /><span>{t2(p.name)}</span></button>)}</div>
        <div className="row"><p className="price"><strong>{money(box.price)}</strong> <s>{money(ROLL * 3)}</s></p>
          <button type="button" className="btn gold" disabled={left > 0} onClick={() => { const note: Two = [names(0), names(1)]; onAdd({id: 'box', opt: 0, note}); flash() }}>{done ? tr('Added', 'Ajouté') : left > 0 ? tr(`Pick ${left} more`, `Encore ${left}`) : tr('Add the box', 'Ajouter le coffret')}</button></div>
      </div>
      <div className="shot"><img src={photo(COUPLE, 1000, 1200)} srcSet={`${photo(COUPLE, 700, 840)} 700w, ${photo(COUPLE, 1200, 1440)} 1200w`} sizes="(max-width: 900px) 100vw, 42vw" alt={tr('A woman smiles with her head on a man’s shoulder', 'Une femme sourit, la tête contre l’épaule d’un homme')} loading="lazy" /></div>
    </section>
  )
}

function Body({onAdd}: {onAdd: Add}) {
  return (
    <section className="scents body" id="body">
      <div className="intro"><h2 data-reveal>{tr('Oil your skin first', 'L’huile d’abord, sur la peau')}</h2><p>{tr('Perfume fades fast on dry skin. Rub in a little body oil after your bath, then put your perfume on top.', 'Le parfum part vite sur une peau sèche. Massez un peu d’huile après la douche, puis mettez votre parfum.')}</p></div>
      <ul className="grid">{PIECES.filter((p) => p.body).map((p) => <Scent key={p.id} id={p.id} onAdd={onAdd} />)}</ul>
    </section>
  )
}

function Delivery() {
  const rows: [Two, string][] = [
    [['Lagos', 'Lagos'], `${money(AREAS[0].fee!)}, ${tr('same day if you order before 12 noon', 'le jour même si vous commandez avant midi')}`],
    [AREAS[1].name, `${money(AREAS[1].fee!)}, ${tr('2 to 4 days', '2 à 4 jours')}`],
    [['Cotonou', 'Cotonou'], tr('We confirm the fee on WhatsApp.', 'Nous confirmons le prix sur WhatsApp.')],
    [['Gifts', 'Cadeaux'], tr('We wrap it and add your note for free.', 'Emballage et petit mot offerts.')],
    [['Not for you?', 'Pas pour vous ?'], tr('Send it back unopened within 5 days.', 'Renvoyez-le non ouvert sous 5 jours.')],
  ]
  return <section className="delivery" id="delivery"><h2>{tr('Delivery', 'Livraison')}</h2><dl>{rows.map(([k, v]) => <div key={k[0]}><dt>{t2(k)}</dt><dd>{v}</dd></div>)}</dl></section>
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
        <Scents onAdd={bag.add} />
        <Three onAdd={bag.add} />
        <Body onAdd={bag.add} />
        <Delivery />
      </main>
      <Footer />
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
