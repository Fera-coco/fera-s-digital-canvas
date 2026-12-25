import {useState, type CSSProperties} from 'react'
import {AREAS, BATTERIES, DEVICES, HERO, HOME, PIECES, charges, photo, pick, piece, smallSet, type DeviceId, type Kind} from './content'
import {money, otherMoney, t2, tr, useLang} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useCount, useKeys, useOpenAtTop, useReveal} from './motion'
import {BagPanel, Footer, Nav, useFlash} from './shell'
import {askLink, useBag, type NewLine} from './store'

/* ---------- which battery do you need ---------- */

function Hero({onAdd}: {onAdd: (l: NewLine) => void}) {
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
      <div className="man"><img src={photo(HERO, 1200)} srcSet={`${photo(HERO, 800)} 800w, ${photo(HERO, 1200)} 1200w, ${photo(HERO, 1800)} 1800w`} sizes="(max-width: 900px) 100vw, 50vw" alt={tr('A man smiling at his desk with headphones on', 'Un homme souriant à son bureau, casque sur les oreilles')} fetchPriority="high" /></div>
      <div className="left">
        <h1>{tr('Stay on when light goes', 'Restez branché pendant les coupures')}</h1>
        <p className="lead">{tr('Tap what you want to keep on, and we show you the battery you need.', 'Touchez ce que vous voulez garder allumé, et nous vous montrons la bonne batterie.')}</p>
        <div className="panel">
          <div className="chips" role="group" aria-label={tr('What do you want to keep on?', 'Que voulez-vous garder allumé ?')}>
            {DEVICES.map((d) => <button key={d.id} type="button" aria-pressed={on.includes(d.id)} onClick={() => flip(d.id)}><Icon name={d.icon} />{t2(d.name)}</button>)}
          </div>
          <div className="time">
            <label htmlFor="hours">{tr('For how long?', 'Pendant combien de temps ?')} <b>{hours} {tr(hours === 1 ? 'hour' : 'hours', hours === 1 ? 'heure' : 'heures')}</b></label>
            <input id="hours" type="range" min={1} max={24} value={hours} onChange={(e) => setHours(+e.target.value)} style={{'--at': (hours - 1) / 23} as CSSProperties} />
          </div>
          {on.length ? (
            <div className="result" aria-live="polite">
              <img key={p.id} src={photo(p.options[0].image, 240, `&h=240${p.crop ?? ''}`)} alt="" />
              <div>
                <h2>{t2(p.name)}</h2>
                <p>{r.enough ? tr(`Lasts ${lasts} with this`, `Tient ${lasts} avec cela`) : tr(`Lasts ${lasts} with this. Turn off the fan or laptop to go longer.`, `Tient ${lasts}. Éteignez le ventilateur ou l'ordinateur pour durer plus.`)}</p>
                <strong>{money(price)}</strong>
              </div>
              <button type="button" className="btn gold" onClick={() => { onAdd({id: p.id, opt: 0}); flash() }}>{done ? <><Icon name="check" />{tr('Added', 'Ajouté')}</> : tr('Add to bag', 'Ajouter')}</button>
            </div>
          ) : <p className="result none">{tr('Tap at least one thing above.', 'Touchez au moins un appareil.')}</p>}
        </div>
      </div>
    </section>
  )
}

/* ---------- what each size can do ---------- */

function Sizes({onAdd}: {onAdd: (l: NewLine) => void}) {
  const [n, setN] = useState(1)
  const b = BATTERIES[n]
  const p = piece(b.id)
  const [done, flash] = useFlash()
  return (
    <section className="sizes" id="sizes">
      <div className="sizehead" data-reveal>
        <h2>{tr('What each battery can really do', 'Ce que chaque batterie peut vraiment faire')}</h2>
        <p>{tr('Every battery loses some power while it works, so we count only what reaches your things.', 'Une batterie perd un peu d’énergie en marche. Nous comptons seulement ce qui arrive à vos appareils.')}</p>
      </div>
      <div className="tabs" role="group" aria-label={tr('Battery size', 'Taille de la batterie')}>
        {BATTERIES.map((x, k) => <button key={x.id} type="button" aria-pressed={k === n} onClick={() => setN(k)}><img src={photo(piece(x.id).options[0].image, 300, `&h=300${piece(x.id).crop ?? ''}`)} alt="" loading="lazy" /><span>{x.short}</span></button>)}
      </div>
      <div className="fact">
        <img key={p.id} src={photo(p.options[0].image, 1000, `&h=800${p.crop ?? ''}`)} alt={t2(p.name)} loading="lazy" width={1000} height={800} />
        <div>
          <h3>{t2(p.name)}</h3>
          <dl>
            <div><dt>{charges(b.usable)}</dt><dd>{tr('full phone charges', 'charges complètes de téléphone')}</dd></div>
            {b.phoneOnly ? <div><dt>{Math.floor(b.usable / 4)}</dt><dd>{tr('hours of phone use', "heures d'utilisation du téléphone")}</dd></div> : <div><dt>{smallSet(b.usable)}</dt><dd>{tr('hours of lamp, Wi-Fi and phone', 'heures de lampe, Wi-Fi et téléphone')}</dd></div>}
            {!b.phoneOnly && <div><dt>{Math.floor(b.usable / 45)}</dt><dd>{tr('hours on a laptop', "heures d'ordinateur")}</dd></div>}
          </dl>
          <div className="buy"><strong>{money(p.price)} <span>{otherMoney(p.price)}</span></strong><button type="button" className="btn" onClick={() => { onAdd({id: p.id, opt: 0}); flash() }}>{done ? tr('Added', 'Ajouté') : tr('Add to bag', 'Ajouter au panier')}</button></div>
        </div>
      </div>
    </section>
  )
}

/* ---------- shop ---------- */

function Product({id, onAdd}: {id: string; onAdd: (l: NewLine) => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [done, flash] = useFlash()
  return (
    <li>
      <div className="pic"><img key={n} src={photo(p.options[n].image, 640, `&h=720${p.crop ?? ''}`)} alt={t2(p.name)} loading="lazy" width={640} height={720} /></div>
      <h3>{t2(p.name)}</h3>
      <p className="line2">{t2(p.line)}</p>
      <div className="row">
        <strong>{money(p.price)}</strong>
        {p.options.length > 1 && <div className="swatches" role="group" aria-label={tr('Colour', 'Couleur')}>{p.options.map((o, k) => <button key={k} type="button" aria-pressed={k === n} aria-label={t2(o.name)} title={t2(o.name)} onClick={() => setN(k)}><i style={{background: o.hex}} /></button>)}</div>}
        <button type="button" className="add" data-done={done || undefined} aria-label={tr(`Add ${p.name[0]} to bag`, `Ajouter au panier : ${p.name[1]}`)} onClick={() => { onAdd({id, opt: n}); flash() }}><Icon name={done ? 'check' : 'plus'} /></button>
      </div>
    </li>
  )
}

function Shop({onAdd}: {onAdd: (l: NewLine) => void}) {
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const [all, setAll] = useState(false)
  const few = kind === 'all' && !all
  const kinds: [Kind | 'all', string][] = [['all', tr('Everything', 'Tout')], ['air', tr('Fans and lights', 'Ventilateurs et lampes')], ['sound', tr('Sound and watches', 'Son et montres')], ['small', tr('Chargers and stands', 'Chargeurs et supports')], ['power', tr('Batteries', 'Batteries')]]
  return (
    <section className="shop" id="shop">
      <h2 data-reveal>{tr('Everything else we sell', 'Nos autres produits')}</h2>
      <div className="kinds">{kinds.map(([k, name]) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{name}</button>)}</div>
      <ul className="grid" data-few={few || undefined}>{PIECES.filter((p) => (kind === 'all' ? p.kind !== 'power' : p.kind === kind)).map((p) => <Product key={p.id} id={p.id} onAdd={onAdd} />)}</ul>
      {few && <button type="button" className="line more" onClick={() => setAll(true)}>{tr('Show everything', 'Tout afficher')}</button>}
    </section>
  )
}

function Delivery() {
  return (
    <section className="delivery" id="delivery">
      <div className="photo"><img src={photo(HOME, 1200)} srcSet={`${photo(HOME, 700)} 700w, ${photo(HOME, 1200)} 1200w`} sizes="(max-width: 900px) 100vw, 45vw" alt={tr('A man relaxing on his sofa with his phone', 'Un homme détendu sur son canapé avec son téléphone')} loading="lazy" /></div>
      <div className="info">
        <h2>{tr('We test every battery before you pay', 'Nous testons chaque batterie avant le paiement')}</h2>
        <p>{tr('We send you a video of your own battery working, with its serial number. If it stops working in 12 months, we change it.', 'Nous vous envoyons une vidéo de votre batterie en marche, avec son numéro de série. En cas de panne dans les 12 mois, nous la remplaçons.')}</p>
        <dl>
        <div><dt>Lagos</dt><dd>{tr(`Same day if you order before 1pm. From ${money(AREAS[0].fee!)}.`, `Le jour même avant 13 h. À partir de ${money(AREAS[0].fee!)}.`)}</dd></div>
        <div><dt>{t2(AREAS[1].name)}</dt><dd>{tr(`2 to 4 days. From ${money(AREAS[1].fee!)}.`, `2 à 4 jours. À partir de ${money(AREAS[1].fee!)}.`)}</dd></div>
        <div><dt>Cotonou</dt><dd>{tr('We confirm the fee on WhatsApp.', 'Nous confirmons le prix sur WhatsApp.')}</dd></div>
        <div><dt>{tr('Pick up', 'Retrait')}</dt><dd>{tr('Our shop is in Computer Village, Ikeja. Monday to Saturday, 9am to 6pm.', 'Notre boutique est à Computer Village, Ikeja. Du lundi au samedi, de 9 h à 18 h.')}</dd></div>
        </dl>
        <a className="btn white" href={askLink()} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Ask which battery to buy', 'Demander quelle batterie choisir')}</a>
      </div>
    </section>
  )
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
        <Sizes onAdd={bag.add} />
        <Shop onAdd={bag.add} />
        <Delivery />
      </main>
      <Footer />
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
