import {useEffect, useRef, useState, type CSSProperties, type PointerEvent} from 'react'
import {AREAS, FIRST_CM, FITS, HERO, MAX_CM, MIN_CM, PIECES, SIZES, piece, sizeFor, type AreaId, type FitId} from './content'
import {getLang, money, otherMoney, setLang, t2, tr, useLang} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useActive, useKeys, useOpenAtTop, useReveal} from './motion'
import {askSize, keyOf, show, studioLink, useBag, type Bag, type Line} from './store'

const BASE = import.meta.env.BASE_URL
const pic = (name: string) => `${BASE}img/${name}.webp`
const cmText = (n: number) => tr(n.toFixed(1), n.toFixed(1).replace('.', ','))

/* ---------- nav ---------- */

const LINKS = () => [
  ['home', tr('Home', 'Accueil')],
  ['shop', tr('Shop', 'Boutique')],
  ['measure', tr('Measure your foot', 'Mesurer votre pied')],
  ['delivery', tr('Delivery', 'Livraison')],
] as const

function Nav({count, onBag}: {count: number; onBag: () => void}) {
  const [open, setOpen] = useState(false)
  const links = LINKS()
  const active = useActive(links.map((l) => l[0]))
  return (
    <header className="nav" data-open={open || undefined}>
      <a className="brand" href="#home">Mina Cole</a>
      <nav aria-label={tr('Main menu', 'Menu principal')}>
        {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button type="button" className="lang" onClick={() => setLang(getLang() === 'en' ? 'fr' : 'en')} aria-label={tr('Passer en français', 'Switch to English')}>{tr('FR', 'EN')}</button>
      <button type="button" className="iconbtn" onClick={onBag} aria-label={tr(`Bag, ${count} pairs`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <b>{count}</b>}</button>
      <button type="button" className="iconbtn burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={tr('Menu', 'Menu')}><Icon name={open ? 'close' : 'menu'} /></button>
    </header>
  )
}

/* ---------- find your size: the shoe grows and shrinks on the ruler ---------- */

type Foot = {cm: number; setCm: (n: number) => void; fit: FitId; setFit: (f: FitId) => void; size: number}

function Hero({foot}: {foot: Foot}) {
  const {cm, setCm, fit, setFit, size} = foot
  const [n, setN] = useState(0)
  const ruler = useRef<HTMLDivElement>(null)
  const count = PIECES.filter((p) => p.sizes.includes(size)).length
  const set = (x: number) => setCm(Math.min(MAX_CM, Math.max(MIN_CM, Math.round(x * 2) / 2)))

  /* Drag the marker, and the distance on the ruler is the foot length. */
  const drag = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const r = ruler.current!.getBoundingClientRect()
    set(((e.clientX - r.left) / r.width) * 10)
  }
  return (
    <section className="hero" id="home" style={{'--cm': cm, '--bg': HERO[n].page} as CSSProperties}>
      <div className="intro">
        <h1>{tr('Find shoes that fit you', 'Trouvez votre pointure')}</h1>
        <p>{tr("Handmade women's shoes in EU 35 to 44.", 'Chaussures faites main, du 35 au 44.')}</p>
      </div>
      <div className="finder">
        <div className="length">
          <label htmlFor="cm">{tr('Your foot length', 'Longueur du pied')}</label>
          <div>
            <button type="button" onClick={() => set(cm - 0.5)} disabled={cm <= MIN_CM} aria-label={tr('Half a centimetre less', 'Un demi centimètre de moins')}><Icon name="minus" /></button>
            <b>{cmText(cm)}<small> cm</small></b>
            <button type="button" onClick={() => set(cm + 0.5)} disabled={cm >= MAX_CM} aria-label={tr('Half a centimetre more', 'Un demi centimètre de plus')}><Icon name="plus" /></button>
          </div>
          <input id="cm" type="range" min={MIN_CM} max={MAX_CM} step={0.5} value={cm} onChange={(e) => set(+e.target.value)} aria-valuetext={`${cmText(cm)} cm, EU ${size}`} style={{'--at': (cm - MIN_CM) / (MAX_CM - MIN_CM)} as CSSProperties} />
        </div>
        <div className="fits" role="group" aria-label={tr('Your foot shape', 'Forme de votre pied')}>
          {FITS.map((f) => <button key={f.id} type="button" aria-pressed={f.id === fit} onClick={() => setFit(f.id)}>{t2(f.name)}</button>)}
        </div>
        <a className="answer" href="#shop" aria-live="polite">
          <b>{size}</b>
          <span>{tr(`You wear EU ${size}.`, `Vous faites du ${size}.`)}<br /><u>{tr(`See ${count} shoes in your size`, `Voir ${count} modèles à votre taille`)}</u></span>
          <Icon name="arrow" />
        </a>
      </div>
      <div className="shoe">
        {HERO.map((h, k) => <img key={h.image} src={pic(h.image)} alt={k === n ? `${t2(piece('puffy').name)}, ${t2(h.name)}` : ''} data-on={k === n || undefined} />)}
      </div>
      <div className="dots" role="group" aria-label={tr('Shoe colour', 'Couleur de la chaussure')}>
        {HERO.map((h, k) => <button key={h.image} type="button" aria-pressed={k === n} aria-label={t2(h.name)} title={t2(h.name)} onClick={() => setN(k)}><i style={{background: h.hex}} /></button>)}
      </div>
      <button type="button" className="mark" tabIndex={-1} aria-hidden="true" onPointerDown={drag} onPointerMove={drag}><span>{cmText(cm)} cm</span></button>
      <div className="ruler" aria-hidden="true">
        <div className="ten" ref={ruler} />
        {Array.from({length: 61}, (_, k) => <i key={k} style={{'--k': k} as CSSProperties}>{k}</i>)}
      </div>
    </section>
  )
}

/* ---------- shop ---------- */

function Product({id, size, fit, onAdd}: {id: string; size: number | null; fit: FitId; onAdd: (l: Omit<Line, 'qty'>) => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [own, setOwn] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1600); return () => clearTimeout(t) }, [done])
  const wear = size ?? own ?? p.sizes[Math.floor(p.sizes.length / 2)]
  return (
    <li>
      <div className="pic"><img key={n} src={pic(`${id}-${n}`)} alt={`${t2(p.name)}, ${t2(p.colours[n].name)}`} loading="lazy" width={640} height={640} /></div>
      <h3>{t2(p.name)}</h3>
      <p className="price">{money(p.price)} <span>{otherMoney(p.price)}</span></p>
      <div className="row">
        <div className="swatches" role="group" aria-label={tr('Colour', 'Couleur')}>
          {p.colours.map((c, k) => <button key={k} type="button" aria-pressed={k === n} aria-label={t2(c.name)} title={t2(c.name)} onClick={() => setN(k)}><i style={{background: c.hex}} /></button>)}
        </div>
        {size === null && <select aria-label={tr('Size', 'Pointure')} value={wear} onChange={(e) => setOwn(+e.target.value)}>{p.sizes.map((s) => <option key={s} value={s}>EU {s}</option>)}</select>}
      </div>
      <button type="button" className="btn add" data-done={done || undefined} onClick={() => { onAdd({id, colour: n, size: wear, fit}); setDone(true) }}>{done ? <><Icon name="check" />{tr('Added', 'Ajouté')}</> : tr(`Add size ${wear}`, `Ajouter en ${wear}`)}</button>
    </li>
  )
}

function Shop({foot, onAdd}: {foot: Foot; onAdd: (l: Omit<Line, 'qty'>) => void}) {
  const [all, setAll] = useState(false)
  const {size, setCm} = foot
  const list = PIECES.filter((p) => all || p.sizes.includes(size))
  /* Tapping a size here also moves the ruler at the top, so both always agree. */
  const pick = (s: number) => { setAll(false); setCm(SIZES.find((x) => x.eu === s)!.cm) }
  return (
    <section className="shop" id="shop">
      <h2>{all ? tr('All our shoes', 'Tous nos modèles') : tr(`Ready in your size, EU ${size}`, `Disponibles en ${size}`)}</h2>
      <div className="sizes" role="group" aria-label={tr('Size', 'Pointure')}>
        {SIZES.map((s) => <button key={s.eu} type="button" aria-pressed={!all && s.eu === size} onClick={() => pick(s.eu)}>{s.eu}</button>)}
        <button type="button" className="every" aria-pressed={all} onClick={() => setAll(true)}>{tr('All sizes', 'Toutes les tailles')}</button>
      </div>
      <ul className="grid">{list.map((p) => <Product key={p.id} id={p.id} size={all ? null : size} fit={foot.fit} onAdd={onAdd} />)}</ul>
    </section>
  )
}

/* ---------- how to measure ---------- */

function Measure() {
  return (
    <section className="measure" id="measure">
      <svg viewBox="0 0 420 300" role="img" aria-label={tr('A foot on paper, measured from the heel to the longest toe', "Un pied sur une feuille, mesuré du talon à l'orteil le plus long")}>
        <rect x="20" y="24" width="380" height="216" rx="6" fill="#fff" />
        <path d="M70 134c0-31 22-44 52-42 36 2 62 12 100 6 36-6 66-20 98-14 26 5 34 30 30 52-5 27-34 42-72 44-46 3-78-6-120 0-46 6-88 0-88-46Z" fill="#ffc4d8" />
        <circle cx="352" cy="112" r="17" fill="#ffc4d8" /><circle cx="350" cy="142" r="12" fill="#ffc4d8" /><circle cx="341" cy="163" r="10.500" fill="#ffc4d8" /><circle cx="327" cy="179" r="9" fill="#ffc4d8" /><circle cx="310" cy="190" r="8" fill="#ffc4d8" />
        <path d="M70 60v170M369 60v170" stroke="#111" strokeWidth="2" strokeDasharray="6 6" /><path d="M78 218h283M88 211l-10 7 10 7M351 211l10 7-10 7" stroke="#111" strokeWidth="2" fill="none" />
        <text x="219" y="274" textAnchor="middle" fontSize="20" fill="#111">{tr('Measure this length', 'Mesurez cette longueur')}</text>
      </svg>
      <div>
        <h2>{tr('Measure your foot with a ruler and paper', 'Mesurez votre pied avec une règle et une feuille')}</h2>
        <ol>
          <li>{tr('Stand on a sheet of paper in the evening, when your feet are at their biggest.', 'Le soir, posez le pied sur une feuille. Vos pieds sont alors un peu plus grands.')}</li>
          <li>{tr('Mark the back of your heel and the tip of your longest toe.', "Marquez l'arrière du talon et le bout de l'orteil le plus long.")}</li>
          <li>{tr('Measure between the two marks. Do both feet and use the longer one.', 'Mesurez entre les deux marques. Faites les deux pieds et gardez le plus long.')}</li>
        </ol>
        <a className="btn" href="#home">{tr('Enter my foot length', 'Entrer ma longueur')}</a>
      </div>
    </section>
  )
}

/* ---------- delivery ---------- */

function Delivery() {
  return (
    <section className="delivery" id="delivery">
      <div>
        <h2>{tr("If they don't fit, we change them", 'Si elles ne vont pas, nous les échangeons')}</h2>
        <p>{tr('Tell us within 3 days of getting your shoes. Keep them clean and unworn, and we will send another size.', 'Écrivez-nous dans les 3 jours après la livraison. Gardez les chaussures propres et non portées, et nous envoyons une autre pointure.')}</p>
        <a className="btn white" href={askSize()} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Ask us about your size', 'Une question sur votre pointure')}</a>
      </div>
      <dl>
        <div><dt>{tr('Making your shoes', 'Fabrication')}</dt><dd>{tr('We make each pair by hand in Lagos in 7 days.', 'Chaque paire est faite à la main à Lagos en 7 jours.')}</dd></div>
        <div><dt>{tr('Slim or wide feet', 'Pieds fins ou larges')}</dt><dd>{tr('We make them slimmer or wider for you at no extra cost.', 'Nous les faisons plus fines ou plus larges sans supplément.')}</dd></div>
        <div><dt>Lagos</dt><dd>{money(AREAS[0].fee!)}, {tr('1 to 2 days', '1 à 2 jours')}</dd></div>
        <div><dt>{t2(AREAS[1].name)}</dt><dd>{money(AREAS[1].fee!)}, {tr('3 to 5 days', '3 à 5 jours')}</dd></div>
        <div><dt>Cotonou</dt><dd>{tr('We confirm the fee on WhatsApp.', 'Nous confirmons le prix sur WhatsApp.')}</dd></div>
      </dl>
    </section>
  )
}

/* ---------- bag ---------- */

function BagPanel({bag, open, onClose}: {bag: Bag; open: boolean; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])
  return (
    <dialog ref={ref} className="bag" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} aria-label={tr('Your bag', 'Votre panier')}>
      <div className="bagin">
        <div className="baghead"><h2>{tr('Your bag', 'Votre panier')}</h2><button type="button" className="iconbtn" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></div>
        {!bag.lines.length ? <p className="none">{tr('Your bag is empty. Find your size, then add a pair from the shop.', 'Votre panier est vide. Trouvez votre pointure, puis ajoutez une paire.')}</p> : (
          <>
            <ul className="lines">
              {bag.lines.map((l) => {
                const p = show(l)
                return (
                  <li key={keyOf(l)}>
                    <img src={pic(p.image)} alt="" />
                    <div><b>{p.name}</b><span>{p.detail}</span><span>{money(p.price * l.qty)}</span></div>
                    <div className="qty">
                      <button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => bag.change(l, -1)}><Icon name="minus" /></button>
                      <span>{l.qty}</span>
                      <button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => bag.change(l, 1)}><Icon name="plus" /></button>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="form">
              <label>{tr('Deliver to', 'Livrer à')}
                <select value={bag.area} onChange={(e) => bag.setArea(e.target.value as AreaId)}>{AREAS.map((a) => <option key={a.id} value={a.id}>{t2(a.name)}</option>)}</select>
              </label>
              <label>{tr('Your name', 'Votre nom')}<input value={bag.name} onChange={(e) => bag.setName(e.target.value)} autoComplete="name" /></label>
              <label>{tr('Address', 'Adresse')}<input value={bag.address} onChange={(e) => bag.setAddress(e.target.value)} autoComplete="street-address" /></label>
            </div>
            <dl className="sums">
              <div><dt>{tr('Shoes', 'Chaussures')}</dt><dd>{money(bag.goods)}</dd></div>
              <div><dt>{tr('Delivery', 'Livraison')}</dt><dd>{bag.delivery === null ? tr('We confirm on WhatsApp', 'Confirmé sur WhatsApp') : money(bag.delivery)}</dd></div>
              <div className="big"><dt>Total</dt><dd>{money(bag.total)}</dd></div>
            </dl>
            <a className="btn full" href={bag.link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a>
            <p className="small">{tr("You pay by bank transfer after we confirm your order. If a pair doesn't fit, we change it.", "Vous payez par virement ou Mobile Money après confirmation. Si la paire ne va pas, nous l'échangeons.")}</p>
          </>
        )}
      </div>
    </dialog>
  )
}

export default function App() {
  useLang()
  useReveal()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [open, setOpen] = useState(false)
  const [cm, setCm] = useState(FIRST_CM)
  const [fit, setFit] = useState<FitId>('normal')
  const foot: Foot = {cm, setCm, fit, setFit, size: sizeFor(cm)}
  return (
    <>
      <Nav count={bag.count} onBag={() => setOpen(true)} />
      <main>
        <Hero foot={foot} />
        <Shop foot={foot} onAdd={bag.add} />
        <Measure />
        <Delivery />
      </main>
      <footer>
        <a className="brand" href="#home">Mina Cole</a>
        <span>{tr('Made in Lagos, Nigeria', 'Fait à Lagos, Nigeria')}</span>
        <a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a>
        <a className="credit" href="https://ferasstudio.vercel.app/websites">Website by Fera's Studio</a>
      </footer>
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
