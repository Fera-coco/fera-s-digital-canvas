import {useEffect, useRef, useState, type CSSProperties} from 'react'
import {AREAS, ARRIVE, FIRST_LOOK, PIECES, ROOM, WARM_LOOK, piece, type AreaId, type Kind, type Look, type RoomId} from './content'
import {getLang, money, otherMoney, setLang, t2, tr, useLang} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {calm, useActive, useCount, useKeys, useOpenAtTop, useReveal} from './motion'
import {SPOTS} from './spots'
import {roomPicture, studioLink, useBag, type Bag} from './store'

const BASE = import.meta.env.BASE_URL
const inRoom = (id: string, n: number) => `${BASE}img/room-${id}-${n}.webp`
const cutout = (id: string, n: number) => `${BASE}img/${id}-${n}.webp`
const pct = (n: number) => `${(n * 100).toFixed(3)}%`
/* Where a piece sits in the room picture. */
const spot = (id: RoomId): CSSProperties => {
  const [x, y, w, h] = SPOTS[id]
  return {left: pct(x), top: pct(y), width: pct(w), height: pct(h)}
}

function Swatches({id, value, onPick}: {id: string; value: number; onPick: (n: number) => void}) {
  return (
    <div className="swatches" role="group" aria-label={tr('Colour', 'Couleur')}>
      {piece(id).colours.map((c, n) => (
        <button key={c.hex} type="button" aria-pressed={n === value} aria-label={t2(c.name)} title={t2(c.name)} onClick={() => onPick(n)}>
          <i style={{background: c.hex}} />
        </button>
      ))}
    </div>
  )
}

/* ---------- nav ---------- */

const LINKS = () => [
  ['home', tr('Home', 'Accueil')],
  ['looks', tr('Looks', 'Ambiances')],
  ['shop', tr('Shop', 'Boutique')],
  ['delivery', tr('Delivery', 'Livraison')],
] as const

function Nav({count, onBag}: {count: number; onBag: () => void}) {
  const [open, setOpen] = useState(false)
  const links = LINKS()
  const active = useActive(links.map((l) => l[0]))
  return (
    <header className="nav" data-open={open || undefined}>
      <a className="brand" href="#home">Roomful</a>
      <nav aria-label={tr('Main menu', 'Menu principal')}>
        {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <button type="button" className="lang" onClick={() => setLang(getLang() === 'en' ? 'fr' : 'en')} aria-label={tr('Passer en français', 'Switch to English')}>{tr('FR', 'EN')}</button>
      <button type="button" className="iconbtn" onClick={onBag} aria-label={tr(`Bag, ${count} pieces`, `Panier, ${count} articles`)}><Icon name="bag" />{count > 0 && <b>{count}</b>}</button>
      <button type="button" className="iconbtn burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={tr('Menu', 'Menu')}><Icon name={open ? 'close' : 'menu'} /></button>
    </header>
  )
}

/* ---------- the room ---------- */

function Room({look, setLook, onOrder}: {look: Look; setLook: (l: Look) => void; onOrder: (r: {id: string; colour: number}[]) => void}) {
  const [inside, setInside] = useState<RoomId[]>(() => (calm() ? [...ARRIVE] : []))
  const [picked, setPicked] = useState<RoomId | null>(null)
  const timers = useRef<number[]>([])
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = [] }

  const fill = (wait: number) => {
    stop()
    if (calm()) return setInside([...ARRIVE])
    ARRIVE.forEach((id, n) => timers.current.push(window.setTimeout(() => setInside((x) => (x.includes(id) ? x : [...x, id])), wait + n * 260)))
  }
  /* The room opens empty, then the pieces arrive one by one once their pictures are ready. */
  useEffect(() => {
    let on = true
    const ready = Promise.all(ARRIVE.map((id) => { const i = new Image(); i.src = inRoom(id, look[id]); return i.decode().catch(() => undefined) }))
    void Promise.race([ready, new Promise((r) => setTimeout(r, 5000))]).then(() => { if (on) fill(700) })
    return () => { on = false; stop() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const take = (id: RoomId) => { stop(); setPicked(null); setInside((x) => x.filter((y) => y !== id)) }
  const put = (id: RoomId) => { stop(); setInside((x) => (x.includes(id) ? x : [...x, id])); setPicked(id) }
  const total = inside.reduce((n, id) => n + piece(id).price, 0)
  const shown = useCount(total)
  const p = picked && piece(picked)

  return (
    <section className="hero" id="home">
      <div className="stage" onClick={() => setPicked(null)}>
        <div className="empty" aria-hidden="true" />
        <div className="intro">
          <h1>{tr('Build your living room here', 'Créez votre salon ici')}</h1>
          <p>{tr('Tap a piece to change its colour or take it out.', 'Touchez une pièce pour changer sa couleur ou la retirer.')}</p>
        </div>
        <div className="frame">
          {ROOM.map((id) => (
            <div key={id} className={`piece is-${id}`} style={spot(id)} data-in={inside.includes(id) || undefined} data-low={(id === 'vase' && !inside.includes('cloud')) || undefined}>
              <img key={look[id]} src={inRoom(id, look[id])} alt="" />
              <button type="button" className="tap" tabIndex={inside.includes(id) ? 0 : -1} aria-label={`${t2(piece(id).name)}, ${money(piece(id).price)}`} aria-expanded={picked === id} onClick={(e) => { e.stopPropagation(); setPicked(picked === id ? null : id) }}><i /></button>
            </div>
          ))}
        </div>
        {p && picked && (
          <div className="card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="shut" aria-label={tr('Close', 'Fermer')} onClick={() => setPicked(null)}><Icon name="close" /></button>
            <h2>{t2(p.name)}</h2>
            <p>{money(p.price)} <span>{p.size}</span></p>
            <Swatches id={picked} value={look[picked]} onPick={(n) => setLook({...look, [picked]: n})} />
            <button type="button" className="line" onClick={() => take(picked)}>{tr('Take it out', 'Retirer')}</button>
          </div>
        )}
      </div>
      <div className="tray">
        <div className="tiles">
          {ARRIVE.map((id) => {
            const on = inside.includes(id)
            return (
              <button key={id} type="button" aria-pressed={on} aria-label={`${t2(piece(id).name)}, ${money(piece(id).price)}`} title={t2(piece(id).name)} onClick={() => (on ? take(id) : put(id))}>
                <img src={cutout(id, look[id])} alt="" />
                <i>{on ? <Icon name="check" /> : <Icon name="plus" />}</i>
              </button>
            )
          })}
        </div>
        <button type="button" className="clear" onClick={() => { if (inside.length) { stop(); setPicked(null); setInside([]) } else fill(0) }}>
          {inside.length ? tr('Empty the room', 'Vider le salon') : tr('Fill the room', 'Remplir le salon')}
        </button>
        <p className="sum"><span>{tr('Your room', 'Votre salon')}</span><strong>{money(shown)}</strong></p>
        <button type="button" className="btn" disabled={!inside.length} onClick={() => onOrder(ARRIVE.filter((id) => inside.includes(id)).map((id) => ({id, colour: look[id]})))}>{tr('Order this room', 'Commander ce salon')}</button>
      </div>
    </section>
  )
}

/* ---------- move over the empty room to see it furnished ---------- */

function Looks({onUse}: {onUse: () => void}) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current!
    let x = 50, y = 62, tx = 50, ty = 62, id = 0, held = 0, seen = false
    const draw = (t: number) => {
      if (t > held && !calm()) { tx = 50 + 30 * Math.sin(t / 1900); ty = 62 + 10 * Math.sin(t / 1300) }
      x += (tx - x) * 0.09
      y += (ty - y) * 0.09
      el.style.setProperty('--x', `${x}%`)
      el.style.setProperty('--y', `${y}%`)
      if (seen) id = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      cancelAnimationFrame(id)
      if (seen) id = requestAnimationFrame(draw)
    })
    io.observe(el)
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width) * 100
      ty = ((e.clientY - r.top) / r.height) * 100
      held = performance.now() + 2200
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', move)
    return () => { io.disconnect(); cancelAnimationFrame(id); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', move) }
  }, [])
  return (
    <section className="looks" id="looks">
      <div className="lookhead">
        <h2>{tr('See the same room in pink and red', 'Voyez le même salon en rose et rouge')}</h2>
        <button type="button" className="btn dark" onClick={onUse}>{tr('Use these colours', 'Utiliser ces couleurs')}</button>
      </div>
      <div className="stage reveal" ref={box}>
        <div className="empty" />
        <div className="lit">
          <div className="empty" />
          <div className="frame">
            {ROOM.map((id) => <div key={id} className={`piece is-${id}`} style={spot(id)} data-in=""><img src={inRoom(id, WARM_LOOK[id])} alt="" loading="lazy" /></div>)}
          </div>
        </div>
        <p className="hint"><span className="mouse">{tr('Move your mouse over the empty room', 'Passez la souris sur le salon vide')}</span><span className="touch">{tr('Slide your finger over the empty room', 'Glissez le doigt sur le salon vide')}</span></p>
      </div>
    </section>
  )
}

/* ---------- shop ---------- */

function Product({id, onAdd}: {id: string; onAdd: (id: string, colour: number) => void}) {
  const p = piece(id)
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1600); return () => clearTimeout(t) }, [done])
  return (
    <li>
      <div className="pic"><img key={n} src={cutout(id, n)} alt={`${t2(p.name)}, ${t2(p.colours[n].name)}`} loading="lazy" width={600} height={600} /></div>
      <h3>{t2(p.name)}</h3>
      <p className="price">{money(p.price)} <span>{otherMoney(p.price)}</span></p>
      <div className="row">
        <Swatches id={id} value={n} onPick={setN} />
        <button type="button" className="add" data-done={done || undefined} aria-label={tr(`Add ${p.name[0]} to bag`, `Ajouter au panier : ${p.name[1]}`)} onClick={() => { onAdd(id, n); setDone(true) }}><Icon name={done ? 'check' : 'plus'} /></button>
      </div>
    </li>
  )
}

function Shop({onAdd}: {onAdd: (id: string, colour: number) => void}) {
  const [kind, setKind] = useState<Kind | 'all'>('all')
  const [all, setAll] = useState(false)
  const kinds: [Kind | 'all', string][] = [['all', tr('Everything', 'Tout')], ['seats', tr('Seats', 'Assises')], ['lamps', tr('Lamps', 'Lampes')], ['decor', tr('Decor', 'Décoration')]]
  const list = PIECES.filter((p) => kind === 'all' || p.kind === kind)
  const few = kind === 'all' && !all
  return (
    <section className="shop" id="shop">
      <div className="shophead" data-reveal>
        <h2>{tr('Buy one piece at a time', 'Achetez pièce par pièce')}</h2>
        <div className="kinds">{kinds.map(([k, name]) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{name}</button>)}</div>
      </div>
      <ul className="grid" data-few={few || undefined}>{list.map((p) => <Product key={p.id} id={p.id} onAdd={onAdd} />)}</ul>
      {few && <button type="button" className="line more" onClick={() => setAll(true)}>{tr('Show all 12 pieces', 'Voir les 12 pièces')}</button>}
    </section>
  )
}

/* ---------- delivery ---------- */

function Delivery() {
  return (
    <section className="delivery" id="delivery">
      <div data-reveal>
        <h2>{tr('Delivery and payment', 'Livraison et paiement')}</h2>
        <dl>
          {AREAS.map((a) => (
            <div key={a.id}>
              <dt>{t2(a.name)}</dt>
              <dd>{t2(a.time)}{a.small ? tr(`, from ${money(a.small)}`, `, à partir de ${money(a.small)}`) : tr(', we confirm the fee on WhatsApp', ', prix confirmé sur WhatsApp')}</dd>
            </div>
          ))}
          <div>
            <dt>{tr('Sofas and armchairs', 'Canapés et fauteuils')}</dt>
            <dd>{tr('Made for you in 2 to 3 weeks. Pay half to start and half before delivery.', 'Fabriqués pour vous en 2 à 3 semaines. Payez la moitié au départ et le reste avant la livraison.')}</dd>
          </div>
        </dl>
      </div>
      <div className="ask" data-reveal>
        <h2>{tr('Not sure what will fit in your room?', 'Vous ne savez pas ce qui ira dans votre salon ?')}</h2>
        <p>{tr('Send us a picture of the room. We will tell you which pieces fit and what they cost.', 'Envoyez-nous une photo de la pièce. Nous vous dirons quels meubles conviennent et leur prix.')}</p>
        <a className="btn white" href={roomPicture()} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Send a picture', 'Envoyer une photo')}</a>
      </div>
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
        {!bag.lines.length ? <p className="none">{tr('Your bag is empty. Order the room or add a piece from the shop.', 'Votre panier est vide. Commandez le salon ou ajoutez une pièce de la boutique.')}</p> : (
          <>
            <ul className="lines">
              {bag.lines.map((l) => {
                const p = piece(l.id)
                return (
                  <li key={`${l.id}-${l.colour}`}>
                    <img src={cutout(l.id, l.colour)} alt="" />
                    <div><b>{t2(p.name)}</b><span>{t2(p.colours[l.colour].name)}</span><span>{money(p.price * l.qty)}</span></div>
                    <div className="qty">
                      <button type="button" aria-label={tr('One less', 'Un de moins')} onClick={() => bag.change(l.id, l.colour, -1)}><Icon name="minus" /></button>
                      <span>{l.qty}</span>
                      <button type="button" aria-label={tr('One more', 'Un de plus')} onClick={() => bag.change(l.id, l.colour, 1)}><Icon name="plus" /></button>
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
              <div><dt>{tr('Pieces', 'Articles')}</dt><dd>{money(bag.goods)}</dd></div>
              <div><dt>{tr('Delivery', 'Livraison')}</dt><dd>{bag.delivery === null ? tr('We confirm on WhatsApp', 'Confirmé sur WhatsApp') : money(bag.delivery)}</dd></div>
              <div className="big"><dt>Total</dt><dd>{money(bag.total)}</dd></div>
              {bag.later > 0 && <div><dt>{tr('Pay now', 'À payer maintenant')}</dt><dd>{money(bag.now)}</dd></div>}
              {bag.later > 0 && <div><dt>{tr('Pay before delivery', 'À payer avant la livraison')}</dt><dd>{money(bag.later)}</dd></div>}
            </dl>
            <a className="btn full" href={bag.link} target="_blank" rel="noreferrer"><WhatsAppIcon />{tr('Order on WhatsApp', 'Commander sur WhatsApp')}</a>
            <p className="small">{tr('You pay by bank transfer after we confirm your order.', 'Vous payez par virement ou Mobile Money après confirmation de la commande.')}</p>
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
  const [look, setLook] = useState<Look>(FIRST_LOOK)
  return (
    <>
      <Nav count={bag.count} onBag={() => setOpen(true)} />
      <main>
        <Room look={look} setLook={setLook} onOrder={(r) => { bag.addRoom(r); setOpen(true) }} />
        <Looks onUse={() => { setLook(WARM_LOOK); window.scrollTo({top: 0, behavior: calm() ? 'auto' : 'smooth'}) }} />
        <Shop onAdd={bag.add} />
        <Delivery />
      </main>
      <footer>
        <a className="brand" href="#home">Roomful</a>
        <span>{tr('Showroom in Lekki, Lagos', 'Showroom à Lekki, Lagos')}</span>
        <a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a>
        <a className="credit" href="https://ferasstudio.vercel.app/websites">Website by Fera's Studio</a>
      </footer>
      <BagPanel bag={bag} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
