import {useState} from 'react'
import {EXTRA, HANDS, KIT, LOOKS, MORE, PLACES, WORK, photo} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop} from './motion'
import {Credit, Lang} from './shell'
import {sent, studioLink, wa} from './store'

const span = (m: number) => [m >= 60 ? `${Math.floor(m / 60)} h` : '', m % 60 ? `${m % 60} min` : ''].filter(Boolean).join(' ')
const clock = (m: number) => { const d = (m + 1440) % 1440; const h = Math.floor(d / 60), r = String(d % 60).padStart(2, '0'); return getLang() === 'fr' ? `${h} h ${r}` : `${h % 12 || 12}:${r}${h < 12 ? 'am' : 'pm'}` }
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const colon = () => tr(': ', '\u00a0: ')

/* The name runs across the top like a magazine cover. */
function Cover({look, setLook}: {look: number; setLook: (n: number) => void}) {
  return (
    <section className="cover" id="home">
      <header>
        <p>{tr('Bridal and event makeup, Lagos', 'Maquillage de mariée, Lagos')}</p>
        <nav aria-label={tr('Main menu', 'Menu principal')}><a href="#home">{tr('Home', 'Accueil')}</a><a href="#faces">{tr('Faces', 'Visages')}</a><a href="#kit">{tr('Shop', 'Boutique')}</a><a href="#date">{tr('Dates', 'Dates')}</a><Lang /></nav>
      </header>
      <h1>Rouge</h1>
      <div className="strips">
        {LOOKS.map((l, k) => (
          <article key={l.id} data-on={k === look || undefined}>
            <button type="button" aria-expanded={k === look} aria-label={t2(l.name)} onClick={() => setLook(k)}><img src={photo(l.image, 900, 1100)} srcSet={`${photo(l.image, 560, 685)} 560w, ${photo(l.image, 900, 1100)} 900w, ${photo(l.image, 1400, 1711)} 1400w`} sizes="(max-width: 900px) 100vw, 45vw" alt="" fetchPriority={k === 0 ? 'high' : 'auto'} /><span>{t2(l.name)}</span></button>
            {k === look && <div className="tag"><h2>{t2(l.name)}</h2><p>{t2(l.what)}</p><a href="#date">{tr('Check your date', 'Voir votre date')}<b>{money(l.price)}</b></a></div>}
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- a spread of faces, laid out like magazine pages ---------- */

function Faces() {
  const alts: Two[] = [['A woman with glowing skin and red lips', 'Une femme au teint lumineux et aux lèvres rouges'], ['A smiling guest in pink lace, gele and coral beads', 'Une invitée souriante en dentelle rose, gele et perles'], ['A bride with coral beads in the evening sun', 'Une mariée aux perles de corail au soleil du soir'], ['A bride in green with pearls in her hair', 'Une mariée en vert, des perles dans les cheveux']]
  return (
    <section className="faces" id="faces">
      {MORE.map((id, k) => <img key={id} className={`f${k}`} src={photo(id, 900, k === 1 ? 900 : 1150)} alt={t2(alts[k])} loading="lazy" />)}
      <div className="t0"><h2>{tr('We find your real shade', 'Nous trouvons votre vraie teinte')}</h2><p>{tr('From the lightest brown to the deepest. We test it on your jaw, in daylight, before anything else touches your face.', 'Du brun le plus clair au plus profond. Nous la testons sur la mâchoire, à la lumière du jour, avant tout le reste.')}</p></div>
      <div className="t1"><h2>{tr('And it stays on', 'Et ça tient')}</h2><p>{tr('Through the heat, the dancing, the money spraying and your mother’s hug. Lashes and a small pot of your lipstick are included.', 'Malgré la chaleur, la danse et les câlins de maman. Les faux cils et un petit pot de votre rouge à lèvres sont compris.')}</p></div>
    </section>
  )
}

type Cart = Record<string, number>
function Kit({cart, setCart}: {cart: Cart; setCart: (c: Cart) => void}) {
  const [shade, setShade] = useState(3)
  const lip = KIT[0].shades!
  const key = (id: string) => (id === 'lip' ? `lip${shade}` : id)
  const put = (k: string, by: number) => { const n = Math.max(0, Math.min(20, (cart[k] ?? 0) + by)); const c = {...cart}; if (n) c[k] = n; else delete c[k]; setCart(c) }
  const lines = Object.entries(cart).map(([k, n]) => { const i = KIT.find((x) => k.startsWith(x.id))!; const s = i.id === 'lip' ? lip[+k.slice(3)] : null; return {k, n, name: t2(i.name) + (s ? ` (${t2(s.name)})` : ''), sum: i.price * n} })
  const total = lines.reduce((a, l) => a + l.sum, 0)
  const link = wa([tr("Hi Rouge, I'd like to buy:", 'Bonjour Rouge, je voudrais acheter :'), ...lines.map((l) => `${l.n} x ${l.name}${colon()}${money(l.sum)}`), `Total${colon()}${money(total)}`, tr('Deliver to:', 'Livrer à :'), '', sent()].join('\n'))
  return (
    <section className="kit" id="kit">
      <h2>{tr('Shop from our makeup bag', 'Dans notre trousse')}</h2>
      <ul>{KIT.map((i) => { const k = key(i.id); return (
        <li key={i.id}><img src={photo(i.image, 800, 800)} alt={t2(i.name)} loading="lazy" width={800} height={800} style={i.id === 'lip' ? {borderColor: lip[shade].hex} : undefined} />
          <h3>{t2(i.name)}</h3><p>{i.id === 'lip' ? t2(lip[shade].name) : t2(i.what)}</p>
          {i.shades && <div className="shades" role="group" aria-label={tr('Shade', 'Teinte')}>{lip.map((s, n) => <button key={n} type="button" aria-pressed={n === shade} aria-label={t2(s.name)} style={{background: s.hex}} onClick={() => setShade(n)} />)}</div>}
          {cart[k] ? <p className="have"><button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => put(k, -1)}><Icon name="minus" /></button><b>{cart[k]}</b><button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => put(k, 1)}><Icon name="plus" /></button></p> : <button type="button" className="want" onClick={() => put(k, 1)}>{tr('I want it', 'Je le veux')}, {money(i.price)}</button>}
        </li>) })}</ul>
      {lines.length > 0 && <div className="purse"><p>{lines.map((l) => `${l.n} x ${l.name}`).join(', ')}</p><a href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Buy on WhatsApp', 'Acheter sur WhatsApp')} <b>{money(total)}</b></a></div>}
    </section>
  )
}

/* ---------- a real calendar ---------- */

const READY = [480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140]
function Dates({look, setLook}: {look: number; setLook: (n: number) => void}) {
  const now = new Date(); now.setHours(0, 0, 0, 0)
  const first = new Date(now); first.setDate(first.getDate() + 2)
  const [month, setMonth] = useState(() => new Date(first.getFullYear(), first.getMonth(), 1))
  const [date, setDate] = useState<Date | null>(null)
  const [ready, setReady] = useState(660)
  const [extra, setExtra] = useState(0)
  const [place, setPlace] = useState(0)
  const [name, setName] = useState('')
  const loc = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const l = LOOKS[look]
  const p = PLACES[place]
  const total = l.price + extra * EXTRA.price + (p.fee ?? 0)
  const start = ready - l.mins - extra * EXTRA.mins
  const lead = (month.getDay() + 6) % 7
  const many = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const heads = Array.from({length: 7}, (_, k) => cap(new Date(2024, 0, 1 + k).toLocaleDateString(loc, {weekday: 'short'}).replace('.', '')))
  const shift = (by: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + by, 1))
  const nice = date ? cap(date.toLocaleDateString(loc, {weekday: 'long', day: 'numeric', month: 'long'})) : ''
  const link = wa([
    tr("Hi Rouge, I'd like to book makeup:", 'Bonjour Rouge, je voudrais réserver un maquillage :'),
    `${t2(l.name)}${colon()}${money(l.price)}`,
    ...(extra ? [`${extra} x ${tr('extra face', 'visage en plus')}${colon()}${money(extra * EXTRA.price)}`] : []),
    `${tr('Where', 'Où')}${colon()}${t2(p.name)}${p.fee === undefined ? `, ${tr('please tell me the travel cost', 'merci de me dire le coût du trajet')}` : p.fee ? `, ${money(p.fee)}` : ''}`,
    `Total${colon()}${money(total)}`, '',
    `Date${colon()}${nice} ${date?.getFullYear()}`, `${tr('Ready by', 'Prête pour')}${colon()}${clock(ready)}`, `${tr('Start at', 'Début')}${colon()}${clock(start)}`,
    ...(name.trim() ? [`${tr('Name', 'Nom')}${colon()}${name.trim()}`] : []), '', sent(),
  ].join('\n'))
  return (
    <section className="dates" id="date">
      <div className="cal">
        <p className="mon"><button type="button" aria-label={tr('Month before', 'Mois précédent')} disabled={month <= first} onClick={() => shift(-1)}><Icon name="left" /></button><b>{cap(month.toLocaleDateString(loc, {month: 'long'}))} <span>{month.getFullYear()}</span></b><button type="button" aria-label={tr('Next month', 'Mois suivant')} onClick={() => shift(1)}><Icon name="right" /></button></p>
        <div className="days">{heads.map((h) => <span key={h}>{h}</span>)}{Array.from({length: many}, (_, k) => { const d = new Date(month.getFullYear(), month.getMonth(), k + 1); return <button key={k} type="button" style={k === 0 ? {gridColumnStart: lead + 1} : undefined} disabled={d < first} aria-pressed={date?.getTime() === d.getTime()} aria-label={d.toLocaleDateString(loc, {weekday: 'long', day: 'numeric', month: 'long'})} onClick={() => setDate(d)}>{k + 1}</button> })}</div>
      </div>
      <div className="say">
        <h2>{date ? nice : tr('When is the day?', 'C’est quel jour ?')}</h2>
        <p className="line">{tr('I need', 'Je veux un maquillage')} <select aria-label={tr('Look', 'Look')} value={look} onChange={(e) => setLook(+e.target.value)}>{LOOKS.map((x, k) => <option key={x.id} value={k}>{t2(x.name).toLowerCase()}</option>)}</select> {tr('makeup, ready by', ', prête à')} <select aria-label={tr('Ready by', 'Prête à')} value={ready} onChange={(e) => setReady(+e.target.value)}>{READY.map((r) => <option key={r} value={r}>{clock(r)}</option>)}</select>, {tr('at', '')} <select aria-label={tr('Where', 'Où')} value={place} onChange={(e) => setPlace(+e.target.value)}>{PLACES.map((x, k) => <option key={x.id} value={k}>{t2(x.name).replace(/^[A-Z]/, (c) => c.toLowerCase())}</option>)}</select>, {tr('for me and', 'pour moi et')} <select aria-label={tr('More people', 'Autres personnes')} value={extra} onChange={(e) => setExtra(+e.target.value)}>{[0, 1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n === 0 ? tr('nobody else', 'personne d’autre') : tr(`${n} more`, `${n} autre${n > 1 ? 's' : ''}`)}</option>)}</select>. {tr('My name is', 'Je m’appelle')} <input aria-label={tr('Your name', 'Votre nom')} value={name} maxLength={30} autoComplete="name" onChange={(e) => setName(e.target.value)} />.</p>
        <p className="start">{tr('We start at', 'Nous commençons à')} <b>{clock(start)}</b>{tr(` and need ${span(ready - start)}.`, ` et il nous faut ${span(ready - start)}.`)}{p.fee === undefined && ` ${tr('Travel outside Lagos is added after we talk.', 'Le trajet hors de Lagos est ajouté après discussion.')}`}</p>
        {date ? <a href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Ask for this date', 'Demander cette date')}<b>{money(total)}</b></a> : <p className="wait">{tr('Tap your date on the calendar', 'Touchez votre date sur le calendrier')} <b>{money(total)}</b> <small>{otherMoney(total)}</small></p>}
        <p className="half">{tr('Half by bank transfer holds the date. The rest is paid on the day.', 'La moitié par virement bloque la date. Le reste se paie le jour même.')}</p>
      </div>
    </section>
  )
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const [look, setLook] = useState(0)
  const [cart, setCart] = useState<Cart>({})
  return (
    <>
      <main>
        <Cover look={look} setLook={setLook} />
        <Faces />
        <Dates look={look} setLook={setLook} />
        <Kit cart={cart} setCart={setCart} />
        <section className="before">
          <img src={photo(HANDS, 1000, 1250)} alt={tr('A makeup artist fixing a crystal headpiece on a bride', 'Une maquilleuse pose un bijou de tête sur une mariée')} loading="lazy" />
          <ol>
            <li><b>{tr('A week before', 'Une semaine avant')}</b>{tr('No new cream, no facial, no wax.', 'Pas de nouvelle crème, ni soin, ni cire.')}</li>
            <li><b>{tr('The night before', 'La veille')}</b>{tr('Drink water and sleep.', 'Buvez de l’eau et dormez.')}</li>
            <li><b>{tr('That morning', 'Le matin même')}</b>{tr('Wear a shirt with buttons.', 'Portez une chemise à boutons.')}</li>
          </ol>
          <img src={photo(WORK, 1000, 1250)} alt={tr('A bride in an orange robe having her makeup and hair done', 'Une mariée en robe orange se fait maquiller et coiffer')} loading="lazy" />
        </section>
      </main>
      <footer><p>Bode Thomas, Surulere, Lagos</p><a className="tel" href={studioLink()} target="_blank" rel="noreferrer">+229 01 61 06 74 68</a><Credit /></footer>
    </>
  )
}
