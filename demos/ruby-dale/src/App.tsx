import {useState, type CSSProperties} from 'react'
import {EXTRA, HANDS, LOOKS, MORE, PLACES, WORK, photo} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop, useReveal} from './motion'
import {Footer, Nav} from './shell'
import {sent, wa} from './store'

const span = (m: number) => [m >= 60 ? `${Math.floor(m / 60)} h` : '', m % 60 ? `${m % 60} min` : ''].filter(Boolean).join(' ')
const clock = (m: number) => { const d = (m + 1440) % 1440; const h = Math.floor(d / 60), r = String(d % 60).padStart(2, '0'); return getLang() === 'fr' ? `${h} h ${r}` : `${h % 12 || 12}:${r}${h < 12 ? 'am' : 'pm'}` }

/* ---------- six looks, edge to edge. Tap one and it opens ---------- */

function Hero({look, setLook}: {look: number; setLook: (n: number) => void}) {
  return (
    <section className="hero" id="home">
      <h1>{tr('Makeup for your big days', 'Le maquillage de vos grands jours')}</h1>
      <div className="strips" style={{'--n': look} as CSSProperties}>
        {LOOKS.map((l, k) => (
          <article key={l.id} data-on={k === look || undefined}>
            <button type="button" aria-expanded={k === look} aria-label={t2(l.name)} onClick={() => setLook(k)}><img src={photo(l.image, 900, 1100)} srcSet={`${photo(l.image, 560, 685)} 560w, ${photo(l.image, 900, 1100)} 900w, ${photo(l.image, 1400, 1711)} 1400w`} sizes="(max-width: 900px) 100vw, 45vw" alt="" fetchPriority={k === 0 ? 'high' : 'auto'} /><span>{t2(l.name)}</span></button>
            {k === look && <div className="tag"><h2>{t2(l.name)}</h2><p>{t2(l.what)}</p><p className="price">{money(l.price)} <small>{otherMoney(l.price)}</small></p><a className="btn gold" href="#book">{tr('Book this look', 'Réserver')}</a></div>}
          </article>
        ))}
      </div>
    </section>
  )
}

function Faces() {
  const alts: Two[] = [['A woman with glowing skin and red lips', 'Une femme au teint lumineux et aux lèvres rouges'], ['A smiling guest in pink lace, gele and coral beads', 'Une invitée souriante en dentelle rose, gele et perles'], ['A bride with coral beads in the evening sun', 'Une mariée aux perles de corail au soleil du soir'], ['A bride in green with pearls in her hair', 'Une mariée en vert, des perles dans les cheveux']]
  return (
    <section className="faces" id="faces">
      <h2 data-reveal>{tr('Your face, only softer', 'Votre visage, en plus doux')}</h2>
      <p className="lead">{tr('We match your real shade, from the lightest brown to the deepest, and test it in daylight before we start.', 'Nous trouvons votre vraie teinte, du brun le plus clair au plus profond, et la testons à la lumière du jour.')}</p>
      <div className="four">{MORE.map((id, k) => <img key={id} src={photo(id, 720, 900)} alt={t2(alts[k])} loading="lazy" width={720} height={900} />)}</div>
    </section>
  )
}

function Included() {
  const rows: [Two, Two][] = [
    [['Skin prep', 'Préparation'], ['Cleanse, moisturise and prime, so it lasts through sweat and tears.', 'Nettoyage, hydratation et base, pour tenir malgré la chaleur et les larmes.']],
    [['Lashes', 'Faux cils'], ['Included. Tell us if you do not want them.', 'Compris. Dites-nous si vous n’en voulez pas.']],
    [['Your lipstick', 'Votre rouge à lèvres'], ['You keep a small pot of the shade for the rest of the day.', 'Vous gardez un petit pot de la teinte pour la journée.']],
    [['Clean brushes', 'Pinceaux propres'], ['Washed and sprayed after every single face.', 'Lavés et désinfectés après chaque visage.']],
  ]
  return (
    <section className="included" id="included">
      <img src={photo(WORK, 1000, 1100)} srcSet={`${photo(WORK, 700, 770)} 700w, ${photo(WORK, 1200, 1320)} 1200w`} sizes="(max-width: 900px) 100vw, 45vw" alt={tr('A bride in an orange robe having her makeup and hair done', 'Une mariée en robe orange se fait maquiller et coiffer')} loading="lazy" />
      <div><h2>{tr('What comes with every face', 'Compris pour chaque visage')}</h2><dl>{rows.map(([k, v]) => <div key={k[0]}><dt>{t2(k)}</dt><dd>{t2(v)}</dd></div>)}</dl></div>
    </section>
  )
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const READY = [480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140]

function Book({look, setLook}: {look: number; setLook: (n: number) => void}) {
  const [date, setDate] = useState('')
  const [ready, setReady] = useState(660)
  const [extra, setExtra] = useState(0)
  const [place, setPlace] = useState(0)
  const [name, setName] = useState('')
  const l = LOOKS[look]
  const p = PLACES[place]
  const total = l.price + extra * EXTRA.price + (p.fee ?? 0)
  const start = ready - l.mins - extra * EXTRA.mins
  const min = new Date(); min.setDate(min.getDate() + 2)
  const nice = date ? new Date(`${date}T12:00`).toLocaleDateString(getLang() === 'fr' ? 'fr-FR' : 'en-GB', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}) : ''
  const is = tr(': ', '\u00a0: ')
  const link = wa([
    tr("Hi Ruby Dale, I'd like to book makeup:", 'Bonjour Ruby Dale, je voudrais réserver un maquillage :'),
    `${t2(l.name)}${is}${money(l.price)}`,
    ...(extra ? [`${extra} x ${tr('extra face', 'visage en plus')}${is}${money(extra * EXTRA.price)}`] : []),
    `${tr('Where', 'Où')}${is}${t2(p.name)}${p.fee === undefined ? `, ${tr('please tell me the travel cost', 'merci de me dire le coût du trajet')}` : p.fee ? `, ${money(p.fee)}` : ''}`,
    `Total${is}${money(total)}`, '',
    `${tr('Date', 'Date')}${is}${nice || tr('not fixed yet', 'pas encore fixée')}`,
    `${tr('Ready by', 'Prête pour')}${is}${clock(ready)}`,
    `${tr('Start at', 'Début')}${is}${clock(start)}`,
    ...(name.trim() ? [`${tr('Name', 'Nom')}${is}${name.trim()}`] : []),
    '', sent(),
  ].join('\n'))
  return (
    <section className="book" id="book">
      <div className="form">
        <h2>{tr('Is your date free?', 'Votre date est-elle libre ?')}</h2>
        <h3>{tr('Which look?', 'Quel look ?')}</h3>
        <div className="looks">{LOOKS.map((x, k) => <button key={x.id} type="button" aria-pressed={k === look} onClick={() => setLook(k)}><img src={photo(x.image, 160, 160)} alt="" width={160} height={160} loading="lazy" /><span>{t2(x.name)}<small>{money(x.price)}</small></span></button>)}</div>
        <div className="two">
          <label><h3>{tr('What date?', 'Quelle date ?')}</h3><input type="date" min={iso(min)} value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <label className="sel"><h3>{tr('Ready by what time?', 'Prête à quelle heure ?')}</h3><select value={ready} onChange={(e) => setReady(+e.target.value)}>{READY.map((r) => <option key={r} value={r}>{clock(r)}</option>)}</select><Icon name="down" /></label>
        </div>
        <div className="two">
          <label className="sel"><h3>{tr('Where?', 'Où ?')}</h3><select value={place} onChange={(e) => setPlace(+e.target.value)}>{PLACES.map((x, k) => <option key={x.id} value={k}>{t2(x.name)}</option>)}</select><Icon name="down" /></label>
          <div><h3>{tr('Bridesmaids, mum, friends?', 'Demoiselles, maman, amies ?')}</h3><div className="step"><button type="button" aria-label={tr('Fewer', 'Moins')} disabled={extra < 1} onClick={() => setExtra(extra - 1)}><Icon name="minus" /></button><b>{extra}</b><button type="button" aria-label={tr('More', 'Plus')} disabled={extra > 5} onClick={() => setExtra(extra + 1)}><Icon name="plus" /></button><span>{money(EXTRA.price)} {tr('each', 'chacune')}</span></div></div>
        </div>
      </div>
      <aside>
        <p>{tr('To be ready by', 'Pour être prête à')} {clock(ready)}{tr(', we start at', ', nous commençons à')}</p>
        <p className="big" aria-live="polite">{clock(start)}</p>
        <dl>
          <div><dt>{t2(l.name)}</dt><dd>{span(l.mins)}</dd></div>
          {extra > 0 && <div><dt>{extra} {tr(extra > 1 ? 'more faces' : 'more face', extra > 1 ? 'visages en plus' : 'visage en plus')}</dt><dd>{span(extra * EXTRA.mins)}</dd></div>}
          {nice && <div><dt>{tr('Date', 'Date')}</dt><dd>{nice}</dd></div>}
          <div className="total"><dt>Total</dt><dd>{money(total)}</dd></div>
        </dl>
        {p.fee === undefined && <p className="note">{tr('Travel outside Lagos is added after we talk.', 'Le trajet hors de Lagos est ajouté après discussion.')}</p>}
        <label>{tr('Your name', 'Votre nom')}<input value={name} maxLength={40} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
        <a className="btn gold" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Ask for this date', 'Demander cette date')}</a>
        <p className="note">{tr('Pay 50% by bank transfer to hold the date.', 'Payez 50 % par virement pour bloquer la date.')}</p>
      </aside>
    </section>
  )
}

function Before() {
  const rows: [Two, Two][] = [
    [['One week before', 'Une semaine avant'], ['Do not try a new cream, facial or wax.', 'Pas de nouvelle crème, ni soin, ni épilation à la cire.']],
    [['The night before', 'La veille'], ['Drink water, sleep and wash your face with your normal soap.', 'Buvez de l’eau, dormez et lavez votre visage comme d’habitude.']],
    [['In the morning', 'Le matin'], ['Wear a shirt with buttons, so nothing goes over your head.', 'Portez une chemise à boutons, rien à passer par la tête.']],
    [['If the date changes', 'Si la date change'], ['Tell us two weeks before and we move your deposit.', 'Prévenez deux semaines avant, l’acompte est reporté.']],
  ]
  return (
    <section className="included before" id="before">
      <div><h2>{tr('Before the day', 'Avant le grand jour')}</h2><dl>{rows.map(([k, v]) => <div key={k[0]}><dt>{t2(k)}</dt><dd>{t2(v)}</dd></div>)}</dl></div>
      <img src={photo(HANDS, 1000, 1000)} srcSet={`${photo(HANDS, 700, 700)} 700w, ${photo(HANDS, 1200, 1200)} 1200w`} sizes="(max-width: 900px) 100vw, 45vw" alt={tr('A makeup artist fixing a crystal headpiece on a bride', 'Une maquilleuse pose un bijou de tête sur une mariée')} loading="lazy" />
    </section>
  )
}

export default function App() {
  useLang()
  useReveal()
  useKeys()
  useOpenAtTop()
  const [look, setLook] = useState(0)
  return (
    <>
      <Nav />
      <main>
        <Hero look={look} setLook={setLook} />
        <Faces />
        <Included />
        <Book look={look} setLook={setLook} />
        <Before />
      </main>
      <Footer />
    </>
  )
}
