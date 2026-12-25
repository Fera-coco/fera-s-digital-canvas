import {useEffect, useState, type CSSProperties} from 'react'
import {AREAS, COUPLE, DETAIL, GROUP, LOOKS, MEASURES, PIECES, SIZES, off, photo, piece, type Kind} from './content'
import {money, otherMoney, t2, tr, useLang, type Two} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useKeys, useOpenAtTop, useReveal} from './motion'
import {BagPanel, Footer, Nav, useFlash} from './shell'
import {sent, useBag, wa, type NewLine} from './store'

type Fit = {size: string; setSize: (s: string) => void; own: boolean}
const OWN = 'own'
const noteOf = (size: string): Two => (size === OWN ? ['my measurements', 'mes mesures'] : [`size ${size}`, `taille ${size}`])

function SizePick({fit}: {fit: Fit}) {
  return (
    <div className="sizes" role="group" aria-label={tr('Size', 'Taille')}>
      {SIZES.map((s) => <button key={s} type="button" aria-pressed={fit.size === s} onClick={() => fit.setSize(s)}>{s}</button>)}
      {fit.own ? <button type="button" className="own" aria-pressed={fit.size === OWN} onClick={() => fit.setSize(OWN)}>{tr('My measurements', 'Mes mesures')}</button> : <a className="own" href="#measure">{tr('Use my measurements', 'Utiliser mes mesures')}</a>}
    </div>
  )
}

/* ---------- one man, nine colours ---------- */

function Hero({fit, onAdd}: {fit: Fit; onAdd: (l: NewLine) => void}) {
  const [n, setN] = useState(0)
  const [ready, setReady] = useState(false)
  const [done, flash] = useFlash()
  const look = LOOKS[n]
  const p = piece(look.id)
  /* The other colours load after the first one, so the page opens fast. */
  useEffect(() => { const t = setTimeout(() => setReady(true), 900); return () => clearTimeout(t) }, [])
  return (
    <section className="hero" id="home" style={{'--tint': look.tint} as CSSProperties}>
      <div className="model">
        {LOOKS.map((l, k) => (k === n || ready) && <img key={l.image} src={photo(l.image, 1100)} srcSet={`${photo(l.image, 700)} 700w, ${photo(l.image, 1100)} 1100w, ${photo(l.image, 1600)} 1600w`} sizes="(max-width: 900px) 110vw, 72vh" alt={k === n ? `${t2(l.what)}, ${t2(l.name)}` : ''} data-on={k === n || undefined} fetchPriority={k === 0 ? 'high' : 'low'} />)}
      </div>
      <h1>{tr('Native wear cut to your size', 'La tenue africaine, taillée pour vous')}</h1>
      <div className="pickcard">
        <h2>{t2(look.what)}, {t2(look.name).toLowerCase()}</h2>
        <p className="price">{money(p.price)} <span>{otherMoney(p.price)}</span></p>
        <SizePick fit={fit} />
        <button type="button" className="btn" onClick={() => { onAdd({id: look.id, opt: look.opt, note: noteOf(fit.size)}); flash() }}>{done ? <><Icon name="check" />{tr('Added', 'Ajouté')}</> : tr('Add to bag', 'Ajouter au panier')}</button>
      </div>
      <div className="colours" role="group" aria-label={tr('Colour', 'Couleur')}>
        {LOOKS.map((l, k) => <button key={l.image} type="button" aria-pressed={k === n} aria-label={`${t2(l.what)}, ${t2(l.name)}`} title={t2(l.name)} onClick={() => { setReady(true); setN(k) }}><i style={{background: l.hex}} /></button>)}
      </div>
    </section>
  )
}

/* ---------- shop ---------- */

function Product({id, fit, onAdd}: {id: string; fit: Fit; onAdd: (l: NewLine) => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [done, flash] = useFlash()
  return (
    <li>
      <div className="pic"><img key={n} src={photo(p.options[n].image, 720, '&h=900')} alt={`${t2(p.name)}, ${t2(p.options[n].name)}`} loading="lazy" width={720} height={900} /></div>
      <h3>{t2(p.name)}</h3>
      <p className="line2">{t2(p.line)}</p>
      {p.options.length > 1 && <div className="swatches" role="group" aria-label={tr('Colour', 'Couleur')}>{p.options.map((o, k) => <button key={k} type="button" aria-pressed={k === n} aria-label={t2(o.name)} title={t2(o.name)} onClick={() => setN(k)}><i style={{background: o.hex}} /></button>)}</div>}
      <div className="row"><strong>{money(p.price)}</strong><button type="button" className="btn mini" onClick={() => { onAdd({id, opt: n, note: noteOf(fit.size)}); flash() }}>{done ? tr('Added', 'Ajouté') : fit.size === OWN ? tr('Add', 'Ajouter') : tr(`Add ${fit.size}`, `Ajouter ${fit.size}`)}</button></div>
    </li>
  )
}

function Shop({fit, onAdd}: {fit: Fit; onAdd: (l: NewLine) => void}) {
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const [all, setAll] = useState(false)
  const few = kind === 'all' && !all
  const kinds: [Kind | 'all', string][] = [['all', tr('Everything', 'Tout')], ['senator', 'Senator'], ['kaftan', 'Kaftan'], ['agbada', 'Agbada']]
  return (
    <section className="shop" id="shop">
      <div className="head" data-reveal>
        <h2>{tr('What we sew', 'Nos tenues')}</h2>
        <div className="kinds">{kinds.map(([k, name]) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{name}</button>)}</div>
      </div>
      <div className="mysize"><p>{tr('Your size', 'Votre taille')}</p><SizePick fit={fit} /></div>
      <ul className="grid" data-few={few || undefined}>{PIECES.filter((p) => kind === 'all' || p.kind === kind).map((p) => <Product key={p.id} id={p.id} fit={fit} onAdd={onAdd} />)}</ul>
      {few && <button type="button" className="line more" onClick={() => setAll(true)}>{tr('Show everything', 'Tout afficher')}</button>}
    </section>
  )
}

/* ---------- measurements ---------- */

type M = Record<string, string>

function Measure({m, setM, onUse, using}: {m: M; setM: (m: M) => void; onUse: () => void; using: boolean}) {
  const full = MEASURES.every((x) => m[x.id])
  return (
    <section className="measure" id="measure">
      <div className="shot"><img src={photo(DETAIL, 1100)} srcSet={`${photo(DETAIL, 700)} 700w, ${photo(DETAIL, 1100)} 1100w`} sizes="(max-width: 900px) 100vw, 42vw" alt={tr('Close view of an embroidered pocket on a sky blue senator', 'Gros plan sur la poche brodée d’un senator bleu ciel')} loading="lazy" /></div>
      <form onSubmit={(e) => { e.preventDefault(); onUse() }}>
        <h2>{tr('Send us your measurements', 'Envoyez-nous vos mesures')}</h2>
        <p>{tr('Use a tape, in inches. We save them on this phone, so you only do this once.', 'Avec un mètre, en pouces. Nous les gardons sur ce téléphone, vous ne le faites qu’une fois.')}</p>
        <div className="fields">
          {MEASURES.map((x) => (
            <label key={x.id}><b>{t2(x.name)}</b><small>{t2(x.how)}</small>
              <span><input inputMode="decimal" value={m[x.id] ?? ''} placeholder={x.ph} maxLength={5} required onChange={(e) => setM({...m, [x.id]: e.target.value.replace(/[^0-9.]/g, '')})} />{tr('in', 'po')}</span>
            </label>
          ))}
        </div>
        <button type="submit" className="btn">{using && full ? <><Icon name="check" />{tr('We will use these', 'Nous utiliserons ces mesures')}</> : tr('Use these for my order', 'Utiliser pour ma commande')}</button>
      </form>
    </section>
  )
}

/* ---------- weddings ---------- */

function Weddings() {
  const [men, setMen] = useState(12)
  const each = Math.round((GROUP * (1 - off(men))) / 500) * 500
  const link = wa([tr(`Hi Broad Street, I need senator sets for ${men} men for a wedding.`, `Bonjour Broad Street, il me faut des ensembles senator pour ${men} hommes pour un mariage.`), `${tr('Price each: ', 'Prix par homme : ')}${money(each)}`, `${tr('Total: ', 'Total : ')}${money(each * men)}`, tr('The wedding date is:', 'La date du mariage est :'), '', sent()].join('\n'))
  return (
    <section className="weddings" id="weddings">
      <div className="text">
        <h2>{tr('Dress all the men at your wedding', 'Habillez tous les hommes du mariage')}</h2>
        <p>{tr('Same fabric, each man in his own size. The more men, the less each one pays.', 'Le même tissu, chacun à sa taille. Plus vous êtes nombreux, moins chacun paie.')}</p>
        <label htmlFor="men">{tr('How many men?', 'Combien d’hommes ?')} <b>{men}</b></label>
        <input id="men" type="range" min={2} max={40} value={men} onChange={(e) => setMen(+e.target.value)} style={{'--at': (men - 2) / 38} as CSSProperties} />
        <dl>
          <div><dt>{tr('Each man pays', 'Par homme')}</dt><dd>{money(each)}{off(men) > 0 && <s>{money(GROUP)}</s>}</dd></div>
          <div><dt>{tr('All together', 'Au total')}</dt><dd>{money(each * men)}</dd></div>
        </dl>
        <a className="btn" href={link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Ask for this group', 'Demander pour ce groupe')}</a>
      </div>
      <div className="shot"><img src={photo(COUPLE, 1100)} srcSet={`${photo(COUPLE, 700)} 700w, ${photo(COUPLE, 1100)} 1100w, ${photo(COUPLE, 1600)} 1600w`} sizes="(max-width: 900px) 100vw, 50vw" alt={tr('A couple in matching magenta agbada and aso ebi', 'Un couple en agbada et aso ebi magenta assortis')} loading="lazy" /></div>
    </section>
  )
}

function Delivery() {
  return (
    <section className="delivery" id="delivery">
      <h2>{tr('Sewing and delivery', 'Couture et livraison')}</h2>
      <dl>
        <div><dt>{tr('Senator and kaftan', 'Senator et kaftan')}</dt><dd>{tr('Ready in 7 days.', 'Prêt en 7 jours.')}</dd></div>
        <div><dt>Agbada</dt><dd>{tr('Ready in 12 days, because of the embroidery.', 'Prêt en 12 jours, à cause de la broderie.')}</dd></div>
        <div><dt>{tr('If it does not fit', 'Si la taille ne va pas')}</dt><dd>{tr('Send it back within 5 days and we adjust it for free.', 'Renvoyez-la sous 5 jours et nous la retouchons gratuitement.')}</dd></div>
        <div><dt>Lagos</dt><dd>{money(AREAS[0].fee!)}, {tr('next day', 'le lendemain')}</dd></div>
        <div><dt>{t2(AREAS[1].name)}</dt><dd>{money(AREAS[1].fee!)}, {tr('2 to 4 days', '2 à 4 jours')}</dd></div>
        <div><dt>Cotonou</dt><dd>{tr('We confirm the fee on WhatsApp.', 'Nous confirmons le prix sur WhatsApp.')}</dd></div>
      </dl>
    </section>
  )
}

const KEY = 'demo-measure-broad-street'
const readM = (): M => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as M } catch { return {} } }

export default function App() {
  useLang()
  useReveal()
  useKeys()
  useOpenAtTop()
  const [m, setM] = useState<M>(readM)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(m)) } catch { /* storage unavailable */ } }, [m])
  const own = MEASURES.every((x) => m[x.id])
  const [picked, setSize] = useState('L')
  const size = picked === OWN && !own ? 'L' : picked
  const fit: Fit = {size, setSize, own}
  const bag = useBag(own ? [tr('My measurements (inches):', 'Mes mesures (pouces) :'), ...MEASURES.map((x) => `${t2(x.name)}${tr(': ', '\u00a0: ')}${m[x.id]}`)] : [])
  const [open, setOpen] = useState(false)
  return (
    <>
      <Nav count={bag.count} onBag={() => setOpen(true)} />
      <main>
        <Hero fit={fit} onAdd={bag.add} />
        <Shop fit={fit} onAdd={bag.add} />
        <Measure m={m} setM={setM} onUse={() => setSize(OWN)} using={size === OWN} />
        <Weddings />
        <Delivery />
      </main>
      <Footer />
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
