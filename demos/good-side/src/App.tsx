import {useEffect, useState, type CSSProperties} from 'react'
import {BARBERS, CUTS, EXTRAS, HOME_FEE, SHOP, TIMES, photo} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop, useReveal} from './motion'
import {Footer, Nav} from './shell'
import {sent, wa} from './store'

const span = (m: number) => { const h = Math.floor(m / 60), r = m % 60; return [h ? `${h} h` : '', r ? `${r} min` : ''].filter(Boolean).join(' ') }

/* ---------- eight cuts, on real heads ---------- */

function Hero({cut, setCut}: {cut: number; setCut: (n: number) => void}) {
  const c = CUTS[cut]
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t) }, [])
  return (
    <section className="hero" id="home" style={{'--tint': c.tint} as CSSProperties}>
      <div className="face">
        {CUTS.map((x, k) => (k === cut || ready) && <img key={x.id} data-on={k === cut || undefined} src={photo(x.image, 1200, 1100)} srcSet={`${photo(x.image, 780, 715)} 780w, ${photo(x.image, 1200, 1100)} 1200w, ${photo(x.image, 1800, 1650)} 1800w`} sizes="(max-width: 900px) 100vw, 60vw" alt={k === cut ? t2(x.name) : ''} fetchPriority={k === 0 ? 'high' : 'low'} />)}
      </div>
      <h1>{tr('Pick your cut, book your chair', 'Choisissez la coupe, réservez')}</h1>
      <div className="now">
        <h2>{t2(c.name)}</h2>
        <p>{t2(c.what)}</p>
        <p className="price">{money(c.price)} <span>{otherMoney(c.price)}, {span(c.mins)}</span></p>
        <a className="btn" href="#book">{tr('Book this cut', 'Réserver cette coupe')}</a>
      </div>
      <div className="cuts" id="cuts" role="group" aria-label={tr('Cuts', 'Coupes')}>
        {CUTS.map((x, k) => <button key={x.id} type="button" aria-pressed={k === cut} onClick={() => { setReady(true); setCut(k) }}><img src={photo(x.image, 240, 240)} alt="" width={240} height={240} loading="lazy" /><span>{t2(x.name)}</span></button>)}
      </div>
    </section>
  )
}

function Barbers({barber, setBarber}: {barber: number; setBarber: (n: number) => void}) {
  return (
    <section className="barbers" id="barbers">
      <h2 data-reveal>{tr('Who is cutting your hair?', 'Qui vous coiffe ?')}</h2>
      <div className="three">
        {BARBERS.map((b, k) => (
          <article key={b.id}>
            <img src={photo(b.image, 900, 800, b.crop)} alt={tr(`${b.name} cutting a client's hair`, `${b.name} coiffe un client`)} loading="lazy" width={900} height={800} />
            <div><h3>{b.name}</h3><p>{t2(b.what)}</p></div>
            <a className="btn mini" data-on={k === barber || undefined} href="#book" onClick={() => setBarber(k)}>{tr(`Book ${b.name}`, `Réserver`)}</a>
          </article>
        ))}
      </div>
    </section>
  )
}

function Book({cut, setCut, barber, setBarber}: {cut: number; setCut: (n: number) => void; barber: number; setBarber: (n: number) => void}) {
  const [extras, setExtras] = useState<string[]>([])
  const [home, setHome] = useState(false)
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('16:30')
  const [name, setName] = useState('')
  const loc = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  /* Closed on Mondays. */
  const days = Array.from({length: 9}, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d }).filter((d) => d.getDay() !== 1).slice(0, 7)
  const f = (d: Date, o: Intl.DateTimeFormatOptions) => { const s = d.toLocaleDateString(loc, o).replace('.', ''); return s[0].toUpperCase() + s.slice(1) }
  const c = CUTS[cut]
  const more = EXTRAS.filter((x) => extras.includes(x.id))
  const total = c.price + more.reduce((n, x) => n + x.price, 0) + (home ? HOME_FEE : 0)
  const when = f(days[day], {weekday: 'long', day: 'numeric', month: 'long'})
  const is = tr(': ', '\u00a0: ')
  const link = wa([
    tr("Hi Good Side, I'd like to book a cut:", 'Bonjour Good Side, je voudrais réserver :'),
    `${t2(c.name)}${is}${money(c.price)}`,
    ...more.map((x) => `${t2(x.name)}${is}${money(x.price)}`),
    ...(home ? [`${tr('Home service', 'À domicile')}${is}${money(HOME_FEE)}`] : []),
    `Total${is}${money(total)}`, '',
    `${tr('Barber', 'Barbier')}${is}${BARBERS[barber].name}`,
    `${tr('Day', 'Jour')}${is}${when}`,
    `${tr('Time', 'Heure')}${is}${time}`,
    ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
    ...(home ? [tr('My address is:', 'Mon adresse :')] : []),
    '', sent(),
  ].join('\n'))
  return (
    <section className="book" id="book">
      <div className="form">
        <h2>{tr('Book your chair', 'Réservez votre place')}</h2>
        <h3>{tr('Cut', 'Coupe')}</h3>
        <label className="pick"><span className="sr">{tr('Cut', 'Coupe')}</span><select value={cut} onChange={(e) => setCut(+e.target.value)}>{CUTS.map((x, k) => <option key={x.id} value={k}>{t2(x.name)}, {money(x.price)}</option>)}</select><Icon name="down" /></label>
        <h3>{tr('Anything else?', 'Autre chose ?')}</h3>
        <div className="chips">{EXTRAS.map((x) => { const on = extras.includes(x.id); return <button key={x.id} type="button" aria-pressed={on} onClick={() => setExtras(on ? extras.filter((y) => y !== x.id) : [...extras, x.id])}>{t2(x.name)} <small>+{money(x.price)}</small></button> })}</div>
        <h3>{tr('Barber', 'Barbier')}</h3>
        <div className="chips">{BARBERS.map((b, k) => <button key={b.id} type="button" aria-pressed={k === barber} onClick={() => setBarber(k)}>{b.name}</button>)}</div>
        <h3>{tr('Where?', 'Où ?')}</h3>
        <div className="chips"><button type="button" aria-pressed={!home} onClick={() => setHome(false)}>{tr('At the shop', 'Au salon')}</button><button type="button" aria-pressed={home} onClick={() => setHome(true)}>{tr('At my house', 'Chez moi')} <small>+{money(HOME_FEE)}</small></button></div>
        <h3>{tr('Day and time', 'Jour et heure')}</h3>
        <div className="days">{days.map((d, k) => <button key={k} type="button" aria-pressed={k === day} aria-label={f(d, {weekday: 'long', day: 'numeric', month: 'long'})} onClick={() => setDay(k)}>{f(d, {weekday: 'short'})}<b>{d.getDate()}</b></button>)}</div>
        <div className="times">{TIMES.map((x) => <button key={x} type="button" aria-pressed={x === time} onClick={() => setTime(x)}>{x}</button>)}</div>
      </div>
      <aside>
        <img src={photo(c.image, 760, 600)} alt="" width={760} height={600} loading="lazy" />
        <h3>{t2(c.name)}</h3>
        <p>{tr(`With ${BARBERS[barber].name}, ${home ? 'at your house' : 'at the shop'}`, `Avec ${BARBERS[barber].name}, ${home ? 'chez vous' : 'au salon'}`)}<br />{when}, {time}</p>
        {more.length > 0 && <p>{more.map((x) => t2(x.name)).join(', ')}</p>}
        <p className="total">Total <strong aria-live="polite">{money(total)}</strong></p>
        <label>{tr('Your name', 'Votre nom')}<input value={name} maxLength={40} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
        <a className="btn gold" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Confirm on WhatsApp', 'Confirmer sur WhatsApp')}</a>
      </aside>
    </section>
  )
}

function Visit() {
  const rows: [Two, Two][] = [
    [['Where we are', 'Adresse'], ['14 Allen Avenue, Ikeja, Lagos', '14 Allen Avenue, Ikeja, Lagos']],
    [['Tuesday to Saturday', 'Mardi à samedi'], ['9am to 9pm', '9 h à 21 h']],
    [['Sunday', 'Dimanche'], ['12 noon to 9pm', '12 h à 21 h']],
    [['Monday', 'Lundi'], ['Closed', 'Fermé']],
    [['Running late?', 'En retard ?'], ['We keep your chair for 15 minutes.', 'Nous gardons votre place 15 minutes.']],
    [['Clippers', 'Tondeuses'], ['Cleaned with spirit in front of you, every time.', 'Désinfectées à l’alcool devant vous, à chaque fois.']],
  ]
  return (
    <section className="visit" id="visit">
      <div className="text"><h2>{tr('Come and sit down', 'Venez vous asseoir')}</h2><dl>{rows.map(([k, v]) => <div key={k[0]}><dt>{t2(k)}</dt><dd>{t2(v)}</dd></div>)}</dl></div>
      <div className="shot"><img src={photo(SHOP, 1200, 1000)} srcSet={`${photo(SHOP, 800, 660)} 800w, ${photo(SHOP, 1600, 1320)} 1600w`} sizes="(max-width: 900px) 100vw, 50vw" alt={tr('A bright barbershop with wooden mirrors and black chairs', 'Un salon lumineux avec miroirs en bois et fauteuils noirs')} loading="lazy" /></div>
    </section>
  )
}

export default function App() {
  useLang()
  useReveal()
  useKeys()
  useOpenAtTop()
  const [cut, setCut] = useState(0)
  const [barber, setBarber] = useState(0)
  return (
    <>
      <Nav />
      <main>
        <Hero cut={cut} setCut={setCut} />
        <Barbers barber={barber} setBarber={setBarber} />
        <Book cut={cut} setCut={setCut} barber={barber} setBarber={setBarber} />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
