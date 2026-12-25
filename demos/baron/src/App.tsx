import {useEffect, useState, type CSSProperties} from 'react'
import {BARBERS, CUTS, EXTRAS, HOME_FEE, SHELF, SHOP, TIMES, photo} from './content'
import {getLang, money, t2, tr, useLang} from './i18n'
import {Icon} from './icons'
import {useActive, useKeys, useOpenAtTop} from './motion'
import {Credit, Lang} from './shell'
import {sent, studioLink, wa} from './store'

const span = (m: number) => [m >= 60 ? `${Math.floor(m / 60)} h` : '', m % 60 ? `${m % 60} min` : ''].filter(Boolean).join(' ')

/* On a laptop the menu is a side board. On a phone it sits at the bottom, under the thumb. */
function Side({n}: {n: number}) {
  const links: [string, string][] = [['home', tr('Home', 'Accueil')], ['barbers', tr('Barbers', 'Barbiers')], ['shelf', tr('Shop', 'Boutique')], ['book', tr('Book', 'Réserver')], ['visit', tr('Find us', 'Adresse')]]
  const now = useActive(links.map((l) => l[0]))
  return (
    <header className="side">
      <a className="logo" href="#home">Baron</a>
      <nav aria-label={tr('Main menu', 'Menu principal')}>{links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={now === id || undefined}>{name}{id === 'book' && n > 0 && <i>{n}</i>}</a>)}</nav>
      <div className="low"><p>14 Allen Avenue<br />Ikeja, Lagos</p><Lang /></div>
    </header>
  )
}

/* ---------- the price board, with the real cut behind it ---------- */

function Board({cut, setCut}: {cut: number; setCut: (n: number) => void}) {
  const c = CUTS[cut]
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t) }, [])
  return (
    <section className="board" id="home" style={{'--tint': c.tint} as CSSProperties}>
      <div className="wallside">
        <h1>{tr('Today’s cuts', 'Nos coupes')}</h1>
        <ul>
          {CUTS.map((x, k) => (
            <li key={x.id}><button type="button" aria-pressed={k === cut} onMouseEnter={() => { setReady(true); setCut(k) }} onFocus={() => setCut(k)} onClick={() => { setReady(true); setCut(k) }}><span>{t2(x.name)}</span><small>{span(x.mins)}</small><b>{money(x.price)}</b></button></li>
          ))}
        </ul>
        <a className="go" href="#book">{tr('Book', 'Réserver')}: {t2(c.name).toLowerCase()}</a>
      </div>
      <div className="face">
        {CUTS.map((x, k) => (k === cut || ready) && <img key={x.id} data-on={k === cut || undefined} src={photo(x.image, 1200, 1200)} srcSet={`${photo(x.image, 780, 780)} 780w, ${photo(x.image, 1200, 1200)} 1200w, ${photo(x.image, 1700, 1700)} 1700w`} sizes="(max-width: 900px) 100vw, 50vw" alt={k === cut ? t2(x.name) : ''} fetchPriority={k === 0 ? 'high' : 'low'} />)}
        <p>{t2(c.what)}</p>
      </div>
    </section>
  )
}

function Barbers({barber, setBarber}: {barber: number; setBarber: (n: number) => void}) {
  return (
    <section className="barbers" id="barbers" aria-label={tr('Barbers', 'Barbiers')}>
      {BARBERS.map((b, k) => (
        <button key={b.id} type="button" aria-pressed={k === barber} onClick={() => setBarber(k)}>
          <img src={photo(b.image, 900, 1100, b.crop)} alt={tr(`${b.name} cutting a client's hair`, `${b.name} coiffe un client`)} loading="lazy" />
          <span><b>{b.name}</b>{t2(b.what)}<u>{k === barber ? tr('Your barber', 'Votre barbier') : tr('Pick me', 'Choisir')}</u></span>
        </button>
      ))}
    </section>
  )
}

type Take = Record<string, number>
function Shelf({take, setTake}: {take: Take; setTake: (t: Take) => void}) {
  return (
    <section className="shelf" id="shelf">
      <h2>{tr('Keep it sharp at home', 'Gardez la coupe à la maison')}</h2>
      <ul>
        {SHELF.map((s) => { const n = take[s.id] ?? 0; return (
          <li key={s.id}><img src={photo(s.image, 640, 640)} alt={t2(s.name)} loading="lazy" width={640} height={640} /><div><h3>{t2(s.name)}</h3><p>{t2(s.what)}</p><strong>{money(s.price)}</strong>
            {n ? <p className="have"><button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => setTake({...take, [s.id]: n - 1})}><Icon name="minus" /></button><b>{n}</b><button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => setTake({...take, [s.id]: Math.min(20, n + 1)})}><Icon name="plus" /></button></p> : <button type="button" className="put" onClick={() => setTake({...take, [s.id]: 1})}>{tr('Take one', 'J’en prends un')}</button>}</div></li>) })}
      </ul>
    </section>
  )
}

/* ---------- the appointment card ---------- */

function Card({cut, setCut, barber, setBarber, take}: {cut: number; setCut: (n: number) => void; barber: number; setBarber: (n: number) => void; take: Take}) {
  const [extras, setExtras] = useState<string[]>([])
  const [mode, setMode] = useState<'shop' | 'home' | 'items'>('shop')
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('16:30')
  const [name, setName] = useState('')
  const loc = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  /* Closed on Mondays. */
  const days = Array.from({length: 9}, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d }).filter((d) => d.getDay() !== 1).slice(0, 7)
  const f = (d: Date, o: Intl.DateTimeFormatOptions) => { const s = d.toLocaleDateString(loc, o).replace('.', ''); return s[0].toUpperCase() + s.slice(1) }
  const c = CUTS[cut]
  const only = mode === 'items'
  const more = only ? [] : EXTRAS.filter((x) => extras.includes(x.id))
  const goods = SHELF.filter((s) => take[s.id])
  const total = (only ? 0 : c.price) + more.reduce((n, x) => n + x.price, 0) + (mode === 'home' ? HOME_FEE : 0) + goods.reduce((n, s) => n + s.price * take[s.id], 0)
  const when = f(days[day], {weekday: 'long', day: 'numeric', month: 'long'})
  const is = tr(': ', '\u00a0: ')
  const link = wa([
    only ? tr("Hi Baron, I'd like to buy:", 'Bonjour Baron, je voudrais acheter :') : tr("Hi Baron, I'd like to book a cut:", 'Bonjour Baron, je voudrais réserver :'),
    ...(only ? [] : [`${t2(c.name)}${is}${money(c.price)}`]),
    ...more.map((x) => `${t2(x.name)}${is}${money(x.price)}`),
    ...goods.map((s) => `${take[s.id]} x ${t2(s.name)}${is}${money(s.price * take[s.id])}`),
    ...(mode === 'home' ? [`${tr('Home service', 'À domicile')}${is}${money(HOME_FEE)}`] : []),
    `Total${is}${money(total)}`, '',
    ...(only ? [] : [`${tr('Barber', 'Barbier')}${is}${BARBERS[barber].name}`, `${tr('Day', 'Jour')}${is}${when}`, `${tr('Time', 'Heure')}${is}${time}`]),
    ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
    ...(mode !== 'shop' ? [tr('My address is:', 'Mon adresse :')] : []),
    '', sent(),
  ].join('\n'))
  return (
    <section className="book" id="book">
      <div className="ask">
        <h2>{tr('When should we expect you?', 'On vous attend quand ?')}</h2>
        <div className="modes" role="group">{(['shop', 'home', ...(goods.length ? ['items'] : [])] as ('shop' | 'home' | 'items')[]).map((x) => <button key={x} type="button" aria-pressed={mode === x} onClick={() => setMode(x)}>{x === 'shop' ? tr('I will come to the shop', 'Je viens au salon') : x === 'home' ? tr(`Come to my house, +${money(HOME_FEE)}`, `Venez chez moi, +${money(HOME_FEE)}`) : tr('No cut, just deliver my items', 'Pas de coupe, livrez mes articles')}</button>)}</div>
        {!only && <>
          <div className="week">{days.map((d, k) => <button key={k} type="button" aria-pressed={k === day} aria-label={f(d, {weekday: 'long', day: 'numeric', month: 'long'})} onClick={() => setDay(k)}><span>{f(d, {weekday: 'short'})}</span><b>{d.getDate()}</b></button>)}</div>
          <div className="clock">{TIMES.map((x) => <button key={x} type="button" aria-pressed={x === time} onClick={() => setTime(x)}>{x}</button>)}</div>
          <div className="lines">
            <label>{tr('Cut', 'Coupe')}<select value={cut} onChange={(e) => setCut(+e.target.value)}>{CUTS.map((x, k) => <option key={x.id} value={k}>{t2(x.name)}</option>)}</select></label>
            <label>{tr('Barber', 'Barbier')}<select value={barber} onChange={(e) => setBarber(+e.target.value)}>{BARBERS.map((x, k) => <option key={x.id} value={k}>{x.name}</option>)}</select></label>
          </div>
          <div className="plus">{EXTRAS.map((x) => <label key={x.id}><input type="checkbox" checked={extras.includes(x.id)} onChange={(e) => setExtras(e.target.checked ? [...extras, x.id] : extras.filter((y) => y !== x.id))} />{t2(x.name)} <span>{money(x.price)}</span></label>)}</div>
        </>}
      </div>
      <div className="card">
        <div className="main">
          <p className="top"><b>Baron</b>{tr('Appointment card', 'Carte de rendez-vous')}</p>
          <p className="big">{only ? tr('Items to deliver', 'Articles à livrer') : <>{f(days[day], {weekday: 'long'})}<br />{f(days[day], {day: 'numeric', month: 'long'})}, {time}</>}</p>
          <dl>
            {!only && <div><dt>{t2(c.name)}, {tr('with', 'avec')} {BARBERS[barber].name}</dt><dd>{money(c.price)}</dd></div>}
            {more.map((x) => <div key={x.id}><dt>{t2(x.name)}</dt><dd>{money(x.price)}</dd></div>)}
            {goods.map((s) => <div key={s.id}><dt>{take[s.id]} x {t2(s.name)}</dt><dd>{money(s.price * take[s.id])}</dd></div>)}
            {mode === 'home' && <div><dt>{tr('Home service', 'À domicile')}</dt><dd>{money(HOME_FEE)}</dd></div>}
          </dl>
          <label>{tr('Name', 'Nom')}<input value={name} maxLength={40} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
        </div>
        <a className="stub" href={link} target="_blank" rel="noreferrer"><span>{only ? tr('Order on WhatsApp', 'Commander sur WhatsApp') : tr('Confirm on WhatsApp', 'Confirmer sur WhatsApp')}</span><b>{money(total)}</b></a>
      </div>
    </section>
  )
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const [cut, setCut] = useState(0)
  const [barber, setBarber] = useState(0)
  const [take, setTake] = useState<Take>({})
  const n = Object.values(take).reduce((a, b) => a + b, 0)
  return (
    <>
      <Side n={n} />
      <main>
        <Board cut={cut} setCut={setCut} />
        <Barbers barber={barber} setBarber={setBarber} />
        <Shelf take={take} setTake={setTake} />
        <Card cut={cut} setCut={setCut} barber={barber} setBarber={setBarber} take={take} />
        <footer id="visit">
          <img src={photo(SHOP, 1700, 900)} srcSet={`${photo(SHOP, 800, 640)} 800w, ${photo(SHOP, 1700, 900)} 1700w`} sizes="100vw" alt={tr('A bright barbershop with wooden mirrors and black chairs', 'Un salon lumineux avec miroirs en bois et fauteuils noirs')} loading="lazy" />
          <div><p><b>14 Allen Avenue, Ikeja, Lagos</b></p><p>{tr('Tuesday to Saturday, 9am to 9pm', 'Mardi à samedi, 9 h à 21 h')}<br />{tr('Sunday, 12 noon to 9pm', 'Dimanche, 12 h à 21 h')}<br />{tr('Closed on Monday', 'Fermé le lundi')}</p><p><a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a><br /><Credit /></p></div>
        </footer>
      </main>
    </>
  )
}
