import {useEffect, useRef, useState, type CSSProperties} from 'react'
import {AREAS, COUPLE, DETAIL, GROUP, LOOKS, MEASURES, PIECES, SIZES, off, photo, piece} from './content'
import {getLang, money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {useKeys, useOpenAtTop} from './motion'
import {Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {keyOf, sent, show, studioLink, useBag, wa, type Bag} from './store'

type M = Record<string, string>
const OWN = 'own'
const noteOf = (size: string): Two => (size === OWN ? ['my measurements', 'mes mesures'] : [`size ${size}`, `taille ${size}`])

function Mast({count, onBag}: {count: number; onBag: () => void}) {
  return (
    <header className="mast">
      <nav aria-label={tr('Main menu', 'Menu principal')}><a href="#home">{tr('Home', 'Accueil')}</a><a href="#looks">{tr('Outfits', 'Tenues')}</a><a href="#weddings">{tr('Weddings', 'Mariages')}</a></nav>
      <a className="logo" href="#home">Regal</a>
      <div><Lang /><button type="button" onClick={onBag}>{tr('Bag', 'Panier')}{count > 0 && ` (${count})`}</button></div>
    </header>
  )
}

/* ---------- the name on the wall, the man in front of it ---------- */

function Hero({onOpen}: {onOpen: (id: string, opt: number) => void}) {
  const [n, setN] = useState(0)
  const [ready, setReady] = useState(false)
  const look = LOOKS[n]
  const p = piece(look.id)
  useEffect(() => { const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t) }, [])
  return (
    <section className="hero" id="home" style={{'--tint': look.tint, '--cloth': look.hex} as CSSProperties}>
      <p className="wall" aria-hidden="true">Regal</p>
      <div className="model">{LOOKS.map((l, k) => (k === n || ready) && <img key={l.image} src={photo(l.image, 1100)} srcSet={`${photo(l.image, 700)} 700w, ${photo(l.image, 1100)} 1100w, ${photo(l.image, 1600)} 1600w`} sizes="(max-width: 900px) 120vw, 76vh" alt={k === n ? `${t2(l.what)}, ${t2(l.name)}` : ''} data-on={k === n || undefined} fetchPriority={k === 0 ? 'high' : 'low'} />)}</div>
      <h1>{tr('Native wear, cut to your body', 'La tenue africaine, taillée pour vous')}</h1>
      <div className="tones" role="group" aria-label={tr('Colour', 'Couleur')}>{LOOKS.map((l, k) => <button key={l.image} type="button" aria-pressed={k === n} aria-label={t2(l.name)} onClick={() => { setReady(true); setN(k) }}><i style={{background: l.hex}} /><span>{t2(l.name)}</span></button>)}</div>
      <button type="button" className="this" onClick={() => onOpen(look.id, look.opt)}><b>{t2(look.what)}</b><span>{t2(look.name)}, {money(p.price)}</span><u>{tr('Choose your size', 'Choisir la taille')}</u></button>
    </section>
  )
}

/* ---------- lookbook: swipe sideways ---------- */

function Looks({onOpen}: {onOpen: (id: string, opt: number) => void}) {
  const rail = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)
  const move = (by: number) => { const r = rail.current!; r.scrollBy({left: by * r.clientWidth * 0.7, behavior: 'smooth'}) }
  return (
    <section className="looks" id="looks">
      <div className="head"><h2>{tr('The outfits', 'Les tenues')}</h2><p><button type="button" onClick={() => move(-1)}>{tr('Back', 'Précédent')}</button><button type="button" onClick={() => move(1)}>{tr('Next', 'Suivant')}</button></p></div>
      <ul ref={rail} onScroll={(e) => { const r = e.currentTarget; setAt(r.scrollLeft / Math.max(1, r.scrollWidth - r.clientWidth)) }}>
        {PIECES.map((p) => <li key={p.id}><button type="button" onClick={() => onOpen(p.id, 0)}><img src={photo(p.options[0].image, 800, '&h=1060')} alt="" loading="lazy" width={800} height={1060} /><b>{t2(p.name)}</b><span>{money(p.price)}</span></button></li>)}
      </ul>
      <div className="track"><i style={{transform: `translateX(${at * 300}%)`}} /></div>
    </section>
  )
}

/* ---------- one outfit, on its own page ---------- */

function Outfit({id, start, m, setM, size, setSize, bag, onClose, onBag}: {id: string; start: number; m: M; setM: (m: M) => void; size: string; setSize: (s: string) => void; bag: Bag; onClose: () => void; onBag: () => void}) {
  const p = piece(id)
  const [n, setN] = useState(start)
  const [done, flash] = useFlash()
  const full = MEASURES.every((x) => m[x.id])
  const o = p.options[n]
  const ok = size !== OWN || full
  return (
    <div className="outfit">
      <div className="look"><img key={o.image} src={photo(o.image, 1300, '&h=1600')} alt={`${t2(p.name)}, ${t2(o.name)}`} width={1300} height={1600} /><button type="button" className="shut" onClick={onClose}>{tr('Close', 'Fermer')}</button></div>
      <div className="tell">
        <h2>{t2(p.name)}</h2>
        <p className="price">{money(p.price)} <span>{otherMoney(p.price)}</span></p>
        <p>{t2(p.line)}. {p.kind === 'agbada' ? tr('Sewn for you in 12 days.', 'Cousu pour vous en 12 jours.') : tr('Sewn for you in 7 days.', 'Cousu pour vous en 7 jours.')}</p>
        <h3>{tr('Colour', 'Couleur')}: {t2(o.name)}</h3>
        {p.options.length > 1 && <div className="cloths">{p.options.map((x, k) => <button key={k} type="button" aria-pressed={k === n} aria-label={t2(x.name)} style={{background: x.hex}} onClick={() => setN(k)} />)}</div>}
        <h3>{tr('Size', 'Taille')}</h3>
        <div className="sizes">{SIZES.map((s) => <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}<button type="button" className="own" aria-pressed={size === OWN} onClick={() => setSize(OWN)}>{tr('Use my own measurements', 'Utiliser mes mesures')}</button></div>
        {size === OWN && (
          <div className="tape">
            <img src={photo(DETAIL, 500, '&h=200')} alt="" />
            <p>{tr('In inches. We keep them on this phone for next time.', 'En pouces. Nous les gardons sur ce téléphone.')}</p>
            {MEASURES.map((x) => <label key={x.id}><b>{t2(x.name)}</b><small>{t2(x.how)}</small><input inputMode="decimal" value={m[x.id] ?? ''} placeholder={x.ph} maxLength={5} onChange={(e) => setM({...m, [x.id]: e.target.value.replace(/[^0-9.]/g, '')})} /></label>)}
          </div>
        )}
        <button type="button" className="add" disabled={!ok} onClick={() => { if (done) onBag(); else { bag.add({id, opt: n, note: noteOf(size)}); flash() } }}>{done ? tr('Added. See my bag', 'Ajouté. Voir le panier') : ok ? tr('Add to my bag', 'Ajouter au panier') : tr('Fill in all six', 'Remplissez les six mesures')}</button>
      </div>
    </div>
  )
}

/* ---------- weddings ---------- */

function Weddings() {
  const [men, setMen] = useState(12)
  const each = Math.round((GROUP * (1 - off(men))) / 500) * 500
  const link = wa([tr(`Hi Regal, I need senator sets for ${men} men for a wedding.`, `Bonjour Regal, il me faut des ensembles senator pour ${men} hommes pour un mariage.`), `${tr('Price each: ', 'Prix par homme : ')}${money(each)}`, `${tr('Total: ', 'Total : ')}${money(each * men)}`, tr('The wedding date is:', 'La date du mariage est :'), '', sent()].join('\n'))
  return (
    <section className="weddings" id="weddings">
      <img src={photo(COUPLE, 1700, '&h=1150')} srcSet={`${photo(COUPLE, 800, '&h=900')} 800w, ${photo(COUPLE, 1900, '&h=1250')} 1900w`} sizes="100vw" alt={tr('A couple in matching magenta agbada and aso ebi', 'Un couple en agbada et aso ebi magenta assortis')} loading="lazy" />
      <div>
        <h2>{tr('Sewing for the groom’s men?', 'Pour les hommes du marié ?')}</h2>
        <p>{tr('One fabric, every man in his own size.', 'Un seul tissu, chacun à sa taille.')}</p>
        <p className="men"><button type="button" aria-label={tr('Fewer', 'Moins')} disabled={men < 3} onClick={() => setMen(men - 1)}>−</button><b>{men}</b><button type="button" aria-label={tr('More', 'Plus')} disabled={men > 59} onClick={() => setMen(men + 1)}>+</button><span>{tr('men', 'hommes')}</span></p>
        <p className="sum"><span>{money(each)} {tr('each', 'chacun')}{off(men) > 0 && <s>{money(GROUP)}</s>}</span><b>{money(each * men)}</b></p>
        <a href={link} target="_blank" rel="noreferrer">{tr('Send this on WhatsApp', 'Envoyer sur WhatsApp')}</a>
      </div>
    </section>
  )
}

function Sheet({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="sheet">
      <button type="button" className="shut" onClick={onClose}>{tr('Close', 'Fermer')}</button>
      <h2>{tr('Your order', 'Votre commande')}</h2>
      {!bag.lines.length ? <p>{tr('Nothing yet. Tap any outfit to choose a colour and a size.', 'Rien encore. Touchez une tenue pour choisir la couleur et la taille.')}</p> : <>
        <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><img src={photo(s.image, 300, '&h=380')} alt="" /><div><b>{s.name}</b><span>{s.detail}</span><span>{money(s.price * l.qty)}</span></div><Qty bag={bag} line={l} /></li> })}</ul>
        <Fields bag={bag} /><Sums bag={bag} goods={tr('Outfits', 'Tenues')} /><Send bag={bag} />
        <p className="tiny">{tr('You pay 70% by bank transfer to start and 30% before delivery.', 'Vous payez 70 % au départ et 30 % avant la livraison.')}</p>
      </>}
    </div>
  )
}

const KEY = 'demo-measure-regal'
const readM = (): M => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as M } catch { return {} } }

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const [m, setM] = useState<M>(readM)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(m)) } catch { /* storage unavailable */ } }, [m])
  const [size, setSize] = useState('L')
  const [open, setOpen] = useState<{id: string; opt: number} | null>(null)
  const [sheet, setSheet] = useState(false)
  const full = MEASURES.every((x) => m[x.id])
  const bag = useBag(full ? [tr('My measurements (inches):', 'Mes mesures (pouces) :'), ...MEASURES.map((x) => `${t2(x.name)}${tr(': ', '\u00a0: ')}${m[x.id]}`)] : [])
  const view = (id: string, opt: number) => setOpen({id, opt})
  return (
    <>
      <Mast count={bag.count} onBag={() => setSheet(true)} />
      <main><Hero onOpen={view} /><Looks onOpen={view} /><Weddings /></main>
      <footer>
        <div className="cols">
          <p><b>{tr('Delivery', 'Livraison')}</b>Lagos {money(AREAS[0].fee!)}<br />{t2(AREAS[1].name)} {money(AREAS[1].fee!)}<br />Cotonou, {tr('ask us', 'demandez-nous')}</p>
          <p><b>{tr('If it does not fit', 'Si la taille ne va pas')}</b>{tr('Send it back within 5 days and we adjust it for free.', 'Renvoyez-la sous 5 jours, retouche gratuite.')}</p>
          <p><b>{tr('Visit us', 'Nous voir')}</b>Broad Street, Lagos Island<br /><a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a></p>
          <p className="cr"><Credit /></p>
        </div>
        <p className="sign" aria-hidden="true">Regal</p>
      </footer>
      <Layer open={!!open} onClose={() => setOpen(null)} className="full" label={open ? t2(piece(open.id).name) : ''}>{open && <Outfit key={open.id + open.opt + getLang()} id={open.id} start={open.opt} m={m} setM={setM} size={size} setSize={setSize} bag={bag} onClose={() => setOpen(null)} onBag={() => { setOpen(null); setSheet(true) }} />}</Layer>
      <Layer open={sheet} onClose={() => setSheet(false)} className="order" label={tr('Your order', 'Votre commande')}><Sheet bag={bag} onClose={() => setSheet(false)} /></Layer>
    </>
  )
}
