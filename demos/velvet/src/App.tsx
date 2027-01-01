import {useState} from 'react'
import {AREAS, PERFUMES, RIBBONS, SMALL, SOUVENIRS, TRY, WRAP, piece, type Tag} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop} from './motion'
import {BASE, Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {askLink, keyOf, sent, show, studioLink, useBag, wa, type Bag} from './store'

type Filter = 'all' | 'small' | Exclude<Tag, 'wrap'>
const src = (id: string) => `${BASE}img/${id}.webp`
const go = (id: string) => document.getElementById(id)?.scrollIntoView()
const FILTERS: [Filter, Two][] = [['all', ['All', 'Tous']], ['lattafa', ['Lattafa', 'Lattafa']], ['armaf', ['Armaf', 'Armaf']], ['butterfly', ['Butterflies', 'Papillons']], ['him', ['For him', 'Pour lui']], ['small', ['10ml', '10 ml']]]
/* The one product we show as a full photo instead of a bottle on pink. */
const photo = (id: string) => id === 'asadb'

function Top({count, onBag, onFind, onShop}: {count: number; onBag: () => void; onFind: () => void; onShop: (f: Filter) => void}) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="top" data-menu={menu || undefined}>
      <a className="logo" href="#home">Velvet</a>
      <nav id="menu" aria-label={tr('Main menu', 'Menu principal')} onClick={() => setMenu(false)}>
        <a href="#home">{tr('Home', 'Accueil')}</a>
        <button type="button" onClick={() => onShop('all')}>{tr('All perfumes', 'Tous les parfums')}</button>
        <button type="button" onClick={() => onShop('lattafa')}>Lattafa</button>
        <button type="button" onClick={() => onShop('butterfly')}>{tr('Butterflies', 'Papillons')}</button>
        <button type="button" onClick={() => onShop('him')}>{tr('For him', 'Pour lui')}</button>
        <a href="#gifts">{tr('Gifts', 'Cadeaux')}</a>
      </nav>
      <div className="acts">
        <Lang />
        <button type="button" onClick={onFind} aria-label={tr('Search', 'Rechercher')}><Icon name="search" /></button>
        <button type="button" onClick={onBag} aria-label={tr(`Bag, ${count} items`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <i>{count}</i>}</button>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
    </header>
  )
}

function Hero({onOpen, onShop}: {onOpen: (id: string) => void; onShop: () => void}) {
  return (
    <section className="hero" id="home">
      <div className="duo">
        <button type="button" className="d1" onClick={() => onOpen('fly')} aria-label={t2(piece('fly').name)}><img src={src('fly-l')} alt="" fetchPriority="high" /></button>
        <button type="button" className="d2" onClick={() => onOpen('yara')} aria-label={t2(piece('yara').name)}><img src={src('yara-l')} alt="" fetchPriority="high" /></button>
      </div>
      <div className="say">
        <h1>{tr('Perfumes as pretty as you', 'Des parfums aussi beaux que vous')}</h1>
        <p>{tr('The Lattafa and Armaf you already love, and butterfly bottles too pretty to hide in a drawer.', 'Les Lattafa et Armaf que vous aimez déjà, et des flacons papillon trop beaux pour rester dans un tiroir.')}</p>
        <button type="button" className="btn2" onClick={onShop}>{tr('Shop perfumes', 'Voir les parfums')}</button>
      </div>
    </section>
  )
}

function Card({id, bag, onOpen}: {id: string; bag: Bag; onOpen: (id: string) => void}) {
  const p = piece(id)
  const [on, flash] = useFlash()
  return (
    <li>
      <button type="button" className="q" data-photo={photo(id) || undefined} onClick={() => onOpen(id)} aria-label={t2(p.name)}><img src={src(p.options[0].image)} alt="" loading="lazy" /></button>
      <button type="button" className="nm" onClick={() => onOpen(id)}>{t2(p.name)}</button>
      <div><b>{money(p.price)}</b><button type="button" className="add" onClick={() => { bag.add({id, opt: 0}); flash() }} aria-label={on ? tr('Added', 'Ajouté') : tr(`Add ${p.name[0]} to my bag`, `Ajouter ${p.name[1]} au panier`)}><Icon name={on ? 'check' : 'plus'} /></button></div>
    </li>
  )
}

function Shop({filter, setFilter, bag, onOpen}: {filter: Filter; setFilter: (f: Filter) => void; bag: Bag; onOpen: (id: string) => void}) {
  const [every, setEvery] = useState(false)
  const list = filter === 'all' ? PERFUMES : filter === 'small' ? SMALL : PERFUMES.filter((p) => p.tags.includes(filter))
  const cut = filter === 'all' && !every
  return (
    <section className="shop" id="shop">
      <div className="hd"><h2>{tr('Pick your favourite', 'Choisissez le vôtre')}</h2><div className="chips">{FILTERS.map(([f, name]) => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{t2(name)}</button>)}</div></div>
      <ul className="grid" data-cut={cut || undefined}>{list.map((p) => <Card key={p.id} id={p.id} bag={bag} onOpen={onOpen} />)}</ul>
      {cut && <button type="button" className="btn2 more" onClick={() => setEvery(true)}>{tr(`See all ${list.length} perfumes`, `Voir les ${list.length} parfums`)}</button>}
    </section>
  )
}

function Big({id, img, y, bag, onOpen}: {id: string; img: string; y: string; bag: Bag; onOpen: (id: string) => void}) {
  const p = piece(id)
  const [on, flash] = useFlash()
  return (
    <div>
      <button type="button" onClick={() => onOpen(id)} aria-label={t2(p.name)}><img src={src(img)} alt="" loading="lazy" style={{objectPosition: `50% ${y}`}} /></button>
      <div><h2>{t2(p.name)}<small>{money(p.price)}</small></h2><button type="button" className="btn2 lite" onClick={() => { bag.add({id, opt: 0}); flash() }}>{on ? tr('Added', 'Ajouté') : tr('Add to bag', 'Ajouter')}</button></div>
    </div>
  )
}

function Gift({bag, onBag}: {bag: Bag; onBag: () => void}) {
  const [who, setWho] = useState('')
  const [card, setCard] = useState('')
  const [rib, setRib] = useState(1)
  const [done, setDone] = useState(false)
  const w = piece(WRAP)
  const has = bag.lines.some((l) => l.id !== WRAP)
  const add = () => {
    if (done) return has ? onBag() : go('shop')
    const n = who.trim()
    const c = card.trim().replace(/\s+/g, ' ')
    const note: Two | undefined = n || c ? [[n && `for ${n}`, c && `card: "${c}"`].filter(Boolean).join(', '), [n && `pour ${n}`, c && `carte : « ${c} »`].filter(Boolean).join(', ')] : undefined
    bag.add({id: WRAP, opt: rib, note})
    setDone(true)
  }
  const edit = <T,>(f: (v: T) => void) => (v: T) => { setDone(false); f(v) }
  return (
    <section className="gift" id="gifts">
      <img src={src('gift')} alt="" loading="lazy" />
      <div>
        <h2>{tr('Buying it for someone?', 'C’est pour offrir ?')}</h2>
        <p>{tr("We'll wrap it, write your card by hand and take it to their door.", 'Nous l’emballons, écrivons la carte à la main et la livrons à sa porte.')}</p>
        <label>{tr('Who is it for?', 'C’est pour qui ?')}<input value={who} maxLength={40} placeholder="Amina" onChange={(e) => edit(setWho)(e.target.value)} /></label>
        <label>{tr('What should the card say?', 'Que doit dire la carte ?')}<textarea value={card} maxLength={180} rows={3} placeholder={tr('Happy birthday my darling. I picked this one because it smells like you.', 'Joyeux anniversaire ma chérie. Je l’ai choisi parce qu’il te ressemble.')} onChange={(e) => edit(setCard)(e.target.value)} /></label>
        <fieldset><legend>{tr('Ribbon', 'Ruban')}</legend>{RIBBONS.map((c, k) => <button key={c} type="button" aria-pressed={rib === k} aria-label={t2(w.options[k].name)} style={{background: c}} onClick={() => edit(setRib)(k)} />)}</fieldset>
        <button type="button" className="btn2" onClick={add}>{!done ? tr(`Add gift wrap, ${money(w.price)}`, `Ajouter l’emballage, ${money(w.price)}`) : has ? tr('Added. See my bag', 'Ajouté. Voir le panier') : tr('Added. Now pick the perfume', 'Ajouté. Choisissez le parfum')}</button>
      </div>
    </section>
  )
}

function Try({bag, onBag, onShop}: {bag: Bag; onBag: () => void; onShop: () => void}) {
  const [id, setId] = useState('khamrah')
  const [done, setDone] = useState(false)
  return (
    <section className="try" id="try">
      <div>
        <h2>{tr('Not sure yet?', 'Vous hésitez ?')}<br />{tr('Try 10ml first', 'Essayez 10 ml')}</h2>
        <p>{tr('We fill a small spray bottle from the original. Wear it for a week, then come back for the full size.', 'Nous remplissons un petit spray à partir de l’original. Portez-le une semaine, puis revenez pour le grand flacon.')}</p>
        <div className="chips">{TRY.map((x) => <button key={x} type="button" aria-pressed={x === id} onClick={() => { setId(x); setDone(false) }}>{piece(x).name[0].replace(/^Lattafa | Intense Man$/g, '')}</button>)}</div>
        <div className="acts2"><button type="button" className="btn2" onClick={() => { if (done) onBag(); else { bag.add({id, opt: 1}); setDone(true) } }}>{done ? tr('Added. See my bag', 'Ajouté. Voir le panier') : tr(`Add 10ml, ${money(piece(id).options[1].price!)}`, `Ajouter 10 ml, ${money(piece(id).options[1].price!)}`)}</button><button type="button" className="link" onClick={onShop}>{tr(`See all ${SMALL.length} in 10ml`, `Voir les ${SMALL.length} en 10 ml`)}</button></div>
      </div>
      <img src={src('spray')} alt={tr('A woman with braids spraying perfume, eyes closed', 'Une femme aux tresses se parfume, les yeux fermés')} loading="lazy" />
    </section>
  )
}

/* ---------- layers ---------- */

const Shut = ({onClose}: {onClose: () => void}) => <button type="button" className="shut" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button>

function Perfume({id, bag, onClose, onBag}: {id: string; bag: Bag; onClose: () => void; onBag: () => void}) {
  const p = piece(id)
  const [opt, setOpt] = useState(0)
  const [done, setDone] = useState(false)
  const price = p.options[opt].price ?? p.price
  return (
    <div className="one">
      <Shut onClose={onClose} />
      <div className="q" data-photo={photo(id) || undefined}><img src={src(id === 'fly' || id === 'yara' ? `${id}-l` : p.options[0].image)} alt={t2(p.name)} /></div>
      <div className="tell">
        <h2>{t2(p.name)}</h2>
        <p>{tr('Smells like ', 'Notes : ')}{t2(p.line).replace(/^./, (c) => c.toLowerCase())}.</p>
        <p className="price">{money(price)}<small>{otherMoney(price)}</small></p>
        {p.options.length > 1 && <div className="chips">{p.options.map((o, k) => <button key={k} type="button" aria-pressed={opt === k} onClick={() => { setOpt(k); setDone(false) }}>{t2(o.name).replace(/^./, (c) => c.toUpperCase())}</button>)}</div>}
        <button type="button" className="btn2 wide" onClick={() => { if (done) onBag(); else { bag.add({id, opt}); setDone(true) } }}>{done ? tr('Added. See my bag', 'Ajouté. Voir le panier') : tr('Add to my bag', 'Ajouter au panier')}</button>
        <button type="button" className="link" onClick={() => { onClose(); setTimeout(() => go('gifts'), 60) }}>{tr('Wrap it as a gift', 'L’offrir en cadeau')}</button>
      </div>
    </div>
  )
}

function Find({onOpen, onClose}: {onOpen: (id: string) => void; onClose: () => void}) {
  const [q, setQ] = useState('')
  const flat = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const words = flat(q).split(/\s+/).filter(Boolean)
  const hits = PERFUMES.filter((p) => { const all = flat([...p.name, ...p.line, ...p.tags].join(' ')); return words.every((w) => all.includes(w)) })
  return (
    <div className="find">
      <div className="box"><Icon name="search" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label={tr('Search perfumes', 'Rechercher un parfum')} placeholder={tr('Try Yara, oud or vanilla', 'Yara, oud ou vanille')} /><Shut onClose={onClose} /></div>
      {hits.length ? <ul>{hits.map((p) => <li key={p.id}><button type="button" onClick={() => onOpen(p.id)}><span className="q" data-photo={photo(p.id) || undefined}><img src={src(p.options[0].image)} alt="" loading="lazy" /></span><em>{t2(p.name)}<small>{t2(p.line)}</small></em><b>{money(p.price)}</b></button></li>)}</ul> : <p>{tr("We don't have that one on the site.", 'Ce parfum n’est pas sur le site.')} <a href={wa([tr(`Hi Velvet, do you have this perfume: ${q.trim()}?`, `Bonjour Velvet, avez-vous ce parfum : ${q.trim()} ?`), '', sent()].join('\n'))} target="_blank" rel="noreferrer">{tr('Ask us on WhatsApp', 'Demandez-nous sur WhatsApp')}</a></p>}
    </div>
  )
}

function Souvenirs({onClose}: {onClose: () => void}) {
  const [k, setK] = useState(1)
  const [names, setNames] = useState('')
  const [day, setDay] = useState('')
  const [n, each] = SOUVENIRS[k]
  const date = day ? new Date(`${day}T12:00`).toLocaleDateString(tr('en-GB', 'fr-FR'), {day: 'numeric', month: 'long', year: 'numeric'}) : ''
  const link = wa([tr(`Hi Velvet, I'd like ${n} mini perfumes for my guests.`, `Bonjour Velvet, je voudrais ${n} mini parfums pour mes invités.`), `${tr('Price: ', 'Prix : ')}${money(n * each)}`, ...(names.trim() ? [`${tr('On the box: ', 'Sur la boîte : ')}${names.trim()}`] : []), ...(date ? [`${tr('Event date: ', 'Date : ')}${date}`] : []), '', sent()].join('\n'))
  return (
    <div className="slip">
      <Shut onClose={onClose} />
      <h2>{tr('Souvenirs your guests will keep', 'Des souvenirs que vos invités garderont')}</h2>
      <p>{tr('Mini perfumes with your names on the box, for weddings and birthdays.', 'Des mini parfums avec vos noms sur la boîte, pour mariages et anniversaires.')}</p>
      <div className="chips">{SOUVENIRS.map(([c], x) => <button key={c} type="button" aria-pressed={x === k} onClick={() => setK(x)}>{c}</button>)}</div>
      <div className="fields2"><label>{tr('Names on the box', 'Noms sur la boîte')}<input value={names} maxLength={60} placeholder="Zainab & Tolu" onChange={(e) => setNames(e.target.value)} /></label><label>{tr('Date of the event', 'Date de l’événement')}<input type="date" value={day} onChange={(e) => setDay(e.target.value)} /></label></div>
      <p className="price">{money(n * each)}<small>{money(each)} {tr('each', 'pièce')}</small></p>
      <a className="send" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a>
    </div>
  )
}

function Sheet({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="slip">
      <Shut onClose={onClose} />
      <h2>{tr('Your bag', 'Votre panier')}</h2>
      {!bag.lines.length ? <><p>{tr('Nothing in here yet.', 'Rien pour le moment.')}</p><button type="button" className="btn2" onClick={() => { onClose(); setTimeout(() => go('shop'), 60) }}>{tr('See the perfumes', 'Voir les parfums')}</button></> : <>
        <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><span className="q" data-photo={photo(l.id) || l.id === WRAP || undefined}><img src={src(s.image)} alt="" /></span><div><em>{s.name}</em>{s.detail && <small>{s.detail}</small>}<p><b>{money(s.price * l.qty)}</b><Qty bag={bag} line={l} /></p></div></li> })}</ul>
        <Fields bag={bag} />
        <Sums bag={bag} goods={tr('Perfumes', 'Parfums')} />
        <Send bag={bag} />
        <p className="fit">{tr('You pay by bank transfer after we confirm your order.', 'Vous payez par virement ou Mobile Money après confirmation de la commande.')}</p>
      </>}
    </div>
  )
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<string | null>(null)
  const [layer, setLayer] = useState<'' | 'bag' | 'find' | 'souvenirs'>('')
  const shut = () => setLayer('')
  const shop = (f: Filter) => { setFilter(f); requestAnimationFrame(() => go('shop')) }
  const onBag = () => { setOpen(null); setLayer('bag') }
  return (
    <>
      <Top count={bag.count} onBag={onBag} onFind={() => setLayer('find')} onShop={shop} />
      <main>
        <Hero onOpen={setOpen} onShop={() => shop('all')} />
        <Shop filter={filter} setFilter={setFilter} bag={bag} onOpen={setOpen} />
        <section className="bigs"><Big id="fly" img="fly-p" y="45%" bag={bag} onOpen={setOpen} /><Big id="yara" img="yara-p" y="70%" bag={bag} onOpen={setOpen} /><Big id="asadb" img="asadb" y="45%" bag={bag} onOpen={setOpen} /></section>
        <Gift bag={bag} onBag={onBag} />
        <Try bag={bag} onBag={onBag} onShop={() => shop('small')} />
      </main>
      <footer>
        <div className="cols">
          <p className="sign" aria-hidden="true">Velvet</p>
          <div><b>{tr('Shop', 'Boutique')}</b><button type="button" onClick={() => shop('lattafa')}>Lattafa</button><button type="button" onClick={() => shop('armaf')}>Armaf</button><button type="button" onClick={() => shop('butterfly')}>{tr('Butterflies', 'Papillons')}</button><button type="button" onClick={() => shop('him')}>{tr('For him', 'Pour lui')}</button><button type="button" onClick={() => go('gifts')}>{tr('Gifts', 'Cadeaux')}</button><button type="button" onClick={() => setLayer('souvenirs')}>{tr('Souvenirs', 'Souvenirs pour invités')}</button></div>
          <div><b>{tr('Delivery', 'Livraison')}</b><p>Lagos, {tr('same day, from ', 'le jour même, dès ')}{money(AREAS[0].fee!)}</p><p>{t2(AREAS[2].name)}, {tr('2 to 4 days', '2 à 4 jours')}</p><p>Cotonou, {tr('3 days', '3 jours')}</p></div>
          <div><b>{tr('Talk to us', 'Nous parler')}</b><a href={askLink()} target="_blank" rel="noreferrer">{tr('Ask about a perfume', 'Une question sur un parfum')}</a><a href={studioLink()} target="_blank" rel="noreferrer">+229 01 61 06 74 68</a><p>Surulere, Lagos</p><p>{tr('Monday to Saturday, 10am to 7pm', 'Du lundi au samedi, 10 h à 19 h')}</p></div>
        </div>
        <p className="end"><span>© {new Date().getFullYear()} Velvet</span><Credit /></p>
      </footer>
      <Layer open={!!open} onClose={() => setOpen(null)} className="wide1" label={open ? t2(piece(open).name) : ''}>{open && <Perfume key={open + getLang()} id={open} bag={bag} onClose={() => setOpen(null)} onBag={onBag} />}</Layer>
      <Layer open={layer === 'find'} onClose={shut} className="wide1 tall" label={tr('Search', 'Rechercher')}><Find onOpen={(id) => { shut(); setOpen(id) }} onClose={shut} /></Layer>
      <Layer open={layer === 'souvenirs'} onClose={shut} className="side" label="Souvenirs"><Souvenirs onClose={shut} /></Layer>
      <Layer open={layer === 'bag'} onClose={shut} className="side" label={tr('Your bag', 'Votre panier')}><Sheet bag={bag} onClose={shut} /></Layer>
    </>
  )
}
