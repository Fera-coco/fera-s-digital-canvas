import {useEffect, useRef, useState, type CSSProperties} from 'react'
import {AREAS, COUPLE, MAN, PIECES, ROLL, photo, piece} from './content'
import {money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon} from './icons'
import {useActive, useKeys, useOpenAtTop} from './motion'
import {Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {keyOf, show, studioLink, useBag, type Bag, type NewLine} from './store'

type Add = (l: NewLine) => void
const SCENTS = PIECES.filter((p) => p.smell)
/* The page takes the colour of each bottle. */
const TINT: Record<string, string> = {dry: '#ece4dc', rain: '#e2e6e6', office: '#dfe5ee', white: '#f1efee', amber: '#fbe7b0', honey: '#f3d9bb', grove: '#dcefe9', night: '#ecd3b4', clove: '#e4dad6'}

/* A small dock floats at the bottom, on phones and laptops. */
function Dock({count, onBag}: {count: number; onBag: () => void}) {
  const links: [string, string][] = [['home', tr('Home', 'Accueil')], ['scents', tr('Scents', 'Parfums')], ['three', tr('Box', 'Coffret')], ['body', tr('Oils', 'Huiles')]]
  const now = useActive(links.map((l) => l[0]))
  return (
    <nav className="dock" aria-label={tr('Main menu', 'Menu principal')}>
      {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={now === id || undefined}>{name}</a>)}
      <Lang />
      <button type="button" onClick={onBag} aria-label={tr(`Bag, ${count} items`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <b>{count}</b>}</button>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img src={photo(MAN, 1200, 1500, '&crop=bottom')} srcSet={`${photo(MAN, 700, 875, '&crop=bottom')} 700w, ${photo(MAN, 1200, 1500, '&crop=bottom')} 1200w`} sizes="(max-width: 900px) 100vw, 50vw" alt={tr('A man in an open white shirt', 'Un homme en chemise blanche ouverte')} fetchPriority="high" />
      <div><p className="name">Velvet</p><h1>{tr('Perfume oils that stay on your skin till night', 'Des huiles parfumées qui tiennent jusqu’au soir')}</h1><a href="#scents">{tr('Smell them one by one', 'Les découvrir un par un')}<Icon name="down" /></a></div>
    </section>
  )
}

/* ---------- nine names. Point at one and its bottle comes out ---------- */

function Scents({onAdd}: {onAdd: Add}) {
  const [id, setId] = useState('dry')
  const [n, setN] = useState(0)
  const [ready, setReady] = useState(false)
  const [done, flash] = useFlash()
  const top = useRef<HTMLElement>(null)
  const p = piece(id)
  useEffect(() => { const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setReady(true); io.disconnect() } }, {rootMargin: '300px'}); io.observe(top.current!); return () => io.disconnect() }, [])
  /* Opening one name closes another above it, so bring the open one back into view. */
  const open = (x: string) => {
    setId(x); setReady(true)
    setTimeout(() => {
      const li = top.current!.querySelector('li[data-on]')!.getBoundingClientRect()
      const roof = window.innerWidth <= 900 ? top.current!.querySelector('.bottle')!.clientHeight + 12 : 40
      if (li.top < roof || li.bottom > window.innerHeight - 90) window.scrollBy({top: li.top - roof, behavior: 'smooth'})
    }, 60)
  }
  return (
    <section ref={top} className="scents" id="scents" style={{'--tint': TINT[id]} as CSSProperties}>
      <div className="bottle">
        {SCENTS.map((s) => (s.id === id || ready) && <img key={s.id} data-on={s.id === id || undefined} src={photo(s.options[0].image, 1100, 1300)} alt={s.id === id ? t2(s.name) : ''} />)}
      </div>
      <div className="story">
        <h2 className="sr">{tr('Our scents', 'Nos parfums')}</h2>
        <ul>{SCENTS.map((s) => (
          <li key={s.id} data-on={s.id === id || undefined}>
            <button type="button" aria-expanded={s.id === id} onClick={() => open(s.id)}>{t2(s.name)}</button>
            {s.id === id && (
              <div className="more">
                <p>{t2(p.notes)}. {t2(p.when)}.</p>
                <div className="vol" role="group" aria-label={tr('Size', 'Format')}>{p.options.map((o, k) => <button key={k} type="button" aria-pressed={k === n} onClick={() => setN(k)}>{t2(o.name)}<b>{money(o.price!)}</b></button>)}</div>
                <button type="button" className="take" onClick={() => { onAdd({id, opt: n}); flash() }}>{done ? tr('It is in your bag', 'C’est dans le panier') : <>{tr('Take it home', 'Je le prends')} <span>{otherMoney(p.options[n].price!)}</span></>}</button>
              </div>
            )}
          </li>
        ))}</ul>
      </div>
    </section>
  )
}

/* ---------- three empty places in a box ---------- */

function Three({onAdd}: {onAdd: Add}) {
  const [pick, setPick] = useState<string[]>([])
  const [done, flash] = useFlash()
  const left = 3 - pick.length
  const box = piece('box')
  const names = (k: 0 | 1) => pick.map((id) => piece(id).name[k]).join(' + ')
  return (
    <section className="three" id="three">
      <h2>{tr('Three small ones in a box', 'Trois petits dans un coffret')}</h2>
      <p>{tr('Try each for a week. Then buy the big bottle of the one people keep asking about.', 'Essayez chacun une semaine, puis prenez le grand flacon de votre préféré.')}</p>
      <div className="tray">{[0, 1, 2].map((k) => { const s = pick[k]; return <div key={k} data-full={!!s || undefined}>{s ? <button type="button" aria-label={tr(`Take out ${piece(s).name[0]}`, `Retirer ${piece(s).name[1]}`)} onClick={() => setPick(pick.filter((x) => x !== s))}><img key={s} src={photo(piece(s).options[0].image, 700, 900)} alt="" /><span>{t2(piece(s).name)}</span></button> : <span>{k + 1}</span>}</div> })}</div>
      <div className="choose" role="group" aria-label={tr('Choose three', 'Choisissez-en trois')}>{SCENTS.map((s) => <button key={s.id} type="button" aria-pressed={pick.includes(s.id)} disabled={left === 0 && !pick.includes(s.id)} onClick={() => setPick(pick.includes(s.id) ? pick.filter((x) => x !== s.id) : [...pick, s.id])}>{t2(s.name)}</button>)}</div>
      <button type="button" className="take" disabled={left > 0} onClick={() => { const note: Two = [names(0), names(1)]; onAdd({id: 'box', opt: 0, note}); flash(); setPick([]) }}>{done ? tr('The box is in your bag', 'Le coffret est dans le panier') : left ? tr(`Tap ${left} ${left < 3 ? 'more' : 'names'}`, `Touchez ${left} ${left > 1 ? 'noms' : 'nom'}`) : tr('Close the box', 'Fermer le coffret')} <span>{money(box.price)}</span> <s>{money(ROLL * 3)}</s></button>
    </section>
  )
}

function Body({onAdd}: {onAdd: Add}) {
  const [just, setJust] = useState('')
  useEffect(() => { if (!just) return; const t = setTimeout(() => setJust(''), 1600); return () => clearTimeout(t) }, [just])
  return (
    <section className="body" id="body">
      <img className="couple" src={photo(COUPLE, 1200, 1400)} srcSet={`${photo(COUPLE, 700, 816)} 700w, ${photo(COUPLE, 1200, 1400)} 1200w`} sizes="(max-width: 900px) 100vw, 50vw" alt={tr('A woman smiles with her head on a man’s shoulder', 'Une femme sourit, la tête contre l’épaule d’un homme')} loading="lazy" />
      <div>
        <h2>{tr('Dry skin eats perfume', 'La peau sèche boit le parfum')}</h2>
        <p>{tr('Rub a little body oil in after your bath. Your perfume will last hours longer on top of it.', 'Massez un peu d’huile après la douche. Le parfum tiendra des heures de plus.')}</p>
        <ul>{PIECES.filter((p) => p.body).map((p) => <li key={p.id}><img src={photo(p.options[0].image, 360, 360)} alt="" width={360} height={360} loading="lazy" /><h3>{t2(p.name)}</h3><p>{t2(p.notes)}</p><button type="button" onClick={() => { onAdd({id: p.id, opt: 0}); setJust(p.id) }}>{just === p.id ? tr('In your bag', 'Dans le panier') : `100ml, ${money(p.price)}`}</button></li>)}</ul>
      </div>
    </section>
  )
}

function Sheet({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="sheet">
      <button type="button" className="pull" onClick={onClose} aria-label={tr('Close', 'Fermer')}><i /></button>
      <h2>{bag.lines.length ? tr('In your bag', 'Dans votre panier') : tr('Your bag is empty', 'Votre panier est vide')}</h2>
      {bag.lines.length > 0 && <div className="pair">
        <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><img src={photo(s.image, 260, 300)} alt="" /><div><b>{s.name}</b><span>{s.detail}</span><span>{money(s.price * l.qty)}</span></div><Qty bag={bag} line={l} /></li> })}</ul>
        <div><Fields bag={bag} /><Sums bag={bag} goods={tr('Scents', 'Parfums')} /><Send bag={bag} /><p>{tr('Pay by bank transfer when we confirm. Gift wrap and a note are free.', 'Virement ou Mobile Money à la confirmation. Emballage cadeau et petit mot offerts.')}</p></div>
      </div>}
    </div>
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
      <main><Hero /><Scents onAdd={bag.add} /><Three onAdd={bag.add} /><Body onAdd={bag.add} /></main>
      <footer>
        <p>Yaba, Lagos. {tr('Lagos delivery', 'Livraison à Lagos')} {money(AREAS[0].fee!)}, {tr('same day before 12 noon', 'le jour même avant midi')}. {t2(AREAS[1].name)} {money(AREAS[1].fee!)}, {tr('2 to 4 days', '2 à 4 jours')}. Cotonou, {tr('ask us', 'demandez-nous')}.</p>
        <p><a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a> <Credit /></p>
      </footer>
      <Dock count={bag.count} onBag={() => setOpen(true)} />
      <Layer open={open} onClose={() => setOpen(false)} className="low" label={tr('Your bag', 'Votre panier')}><Sheet bag={bag} onClose={() => setOpen(false)} /></Layer>
    </>
  )
}
