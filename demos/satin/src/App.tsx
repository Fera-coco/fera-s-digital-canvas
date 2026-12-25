import {useEffect, useState} from 'react'
import {AREAS, FACE, MIRROR, PIECES, SKINS, SMILE, photo, piece} from './content'
import {money, otherMoney, t2, tr, useLang} from './i18n'
import {Icon} from './icons'
import {useKeys, useOpenAtTop} from './motion'
import {Credit, Fields, Lang, Layer, Qty, Send, Sums, useFlash} from './shell'
import {keyOf, show, studioLink, useBag, type Bag, type NewLine} from './store'

type Add = (l: NewLine) => void

function Pill({count, onBag}: {count: number; onBag: () => void}) {
  return (
    <header className="pill">
      <a className="logo" href="#home">satin</a>
      <nav aria-label={tr('Main menu', 'Menu principal')}><a href="#home">{tr('Home', 'Accueil')}</a><a href="#routine">Routine</a><a href="#all">{tr('Shop', 'Boutique')}</a><a href="#promise">{tr('No bleach', 'Promesse')}</a></nav>
      <Lang />
      <button type="button" onClick={onBag} aria-label={tr(`Bag, ${count} items`, `Panier, ${count} articles`)}><Icon name="bag" /><b>{count}</b></button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img src={photo(FACE, 1300, 1300)} srcSet={`${photo(FACE, 800, 800)} 800w, ${photo(FACE, 1300, 1300)} 1300w, ${photo(FACE, 1900, 1900)} 1900w`} sizes="(max-width: 900px) 110vw, 100vh" alt={tr('A woman with dark, glowing skin, eyes closed, in profile', 'Une femme à la peau foncée et lumineuse, de profil, yeux fermés')} fetchPriority="high" />
      <h1>{tr('Dark skin, soft as satin', 'Une peau foncée de satin')}</h1>
      <p>{tr('Made in Lagos, for our own sun, our own water and our own skin.', 'Fait à Lagos, pour notre soleil, notre eau et notre peau.')}</p>
    </section>
  )
}

/* ---------- the bathroom shelf ---------- */

function Routine({bag}: {bag: Bag}) {
  const [skin, setSkin] = useState(2)
  const [night, setNight] = useState(false)
  const [done, flash] = useFlash()
  const s = SKINS[skin]
  const set = (night ? s.pm : s.am).map(piece)
  const total = set.reduce((n, p) => n + p.price, 0)
  return (
    <section className="routine" id="routine" data-night={night || undefined}>
      <div className="q">
        <h2>{tr('My skin', 'Ma peau')} <span className="pick"><select aria-label={tr('How is your skin?', 'Comment est votre peau ?')} value={skin} onChange={(e) => setSkin(+e.target.value)}>{SKINS.map((x, k) => <option key={x.id} value={k}>{t2(x.name)}</option>)}</select><Icon name="down" /></span></h2>
        <button type="button" className="sky" role="switch" aria-checked={night} onClick={() => setNight(!night)}><span>{tr('Morning', 'Matin')}</span><i /><span>{tr('Night', 'Soir')}</span></button>
      </div>
      <div className="shelf" key={s.id + night}>
        {set.map((p, k) => (
          <article key={p.id} style={{animationDelay: `${k * 70}ms`}}>
            <h3>{t2(p.job)}</h3>
            <img src={photo(p.options[0].image, 640, 860)} alt={t2(p.name)} width={640} height={860} loading="lazy" />
            <div><b>{t2(p.name)}</b><p>{t2(p.how)}</p></div>
          </article>
        ))}
      </div>
      <p className="end"><span>{tr(`${set.length} products, about ${set.length} minutes`, `${set.length} produits, environ ${set.length} minutes`)}</span><button type="button" onClick={() => { set.forEach((p) => bag.add({id: p.id, opt: 0})); flash() }}>{done ? tr('All in your bag', 'Tout est dans le panier') : <>{night ? tr('Get my night shelf', 'Prendre ma routine du soir') : tr('Get my morning shelf', 'Prendre ma routine du matin')} <b>{money(total)}</b></>}</button></p>
    </section>
  )
}

/* ---------- everything, in a loose wall of pictures ---------- */

function Bubble({id, onAdd}: {id: string; onAdd: Add}) {
  const p = piece(id)
  const [done, flash] = useFlash()
  return (
    <li>
      <img src={photo(p.options[0].image, 800, 900)} alt="" loading="lazy" />
      <div><b>{t2(p.name)}</b><span>{p.size}, {money(p.price)}</span></div>
      <button type="button" data-done={done || undefined} aria-label={`${tr('Add', 'Ajouter')} ${t2(p.name)}`} onClick={() => { onAdd({id, opt: 0}); flash() }}><Icon name={done ? 'check' : 'plus'} /></button>
    </li>
  )
}

const All = ({onAdd}: {onAdd: Add}) => (
  <section className="all" id="all"><h2>{tr('Or buy just one', 'Ou un seul produit')}</h2><ul>{PIECES.map((p) => <Bubble key={p.id} id={p.id} onAdd={onAdd} />)}</ul></section>
)

function Promise_() {
  const not = [['Hydroquinone', 'Hydroquinone'], ['Mercury', 'Mercure'], ['Steroids', 'Stéroïdes']] as const
  return (
    <section className="promise" id="promise">
      <img src={photo(SMILE, 1700, 1200)} srcSet={`${photo(SMILE, 900, 1000)} 900w, ${photo(SMILE, 1900, 1300)} 1900w`} sizes="100vw" alt={tr('A woman smiling with her eyes closed, foam on her cheek', 'Une femme sourit, les yeux fermés, de la mousse sur la joue')} loading="lazy" />
      <div><h2>{tr('Your colour stays your colour', 'Votre couleur reste la vôtre')}</h2><p>{tr('We fade spots. We do not bleach. You will never find these in anything we sell:', 'Nous estompons les taches. Nous ne décolorons pas. Vous ne trouverez jamais chez nous :')}</p><ul>{not.map((x) => <li key={x[0]}><s>{t2([x[0], x[1]])}</s></li>)}</ul></div>
    </section>
  )
}

function Pocket({bag, onClose}: {bag: Bag; onClose: () => void}) {
  return (
    <div className="pocket">
      <p className="hd"><b>{bag.lines.length ? tr(`${bag.count} in your bag`, `${bag.count} dans le panier`) : tr('Your bag is empty', 'Votre panier est vide')}</b><button type="button" onClick={onClose} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button></p>
      {bag.lines.length > 0 && <>
        <ul>{bag.lines.map((l) => { const s = show(l); return <li key={keyOf(l)}><img src={photo(s.image, 160, 160)} alt="" /><div><b>{s.name}</b><span>{money(s.price * l.qty)}</span></div><Qty bag={bag} line={l} /></li> })}</ul>
        <Fields bag={bag} /><Sums bag={bag} goods={tr('Products', 'Produits')} /><Send bag={bag} />
        <p className="tiny">{otherMoney(bag.total)}. {tr('Pay by bank transfer when we confirm.', 'Virement ou Mobile Money à la confirmation.')}</p>
      </>}
    </div>
  )
}

export default function App() {
  useLang()
  useKeys()
  useOpenAtTop()
  const bag = useBag()
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(0)
  useEffect(() => { if (bag.count) setBump((x) => x + 1) }, [bag.count])
  return (
    <>
      <Pill key={bump ? 'on' : 'off'} count={bag.count} onBag={() => setOpen(true)} />
      <main><Hero /><Routine bag={bag} /><All onAdd={bag.add} /><Promise_ /></main>
      <footer>
        <img src={photo(MIRROR, 900, 700)} alt={tr('A woman checking her skin in a round mirror', 'Une femme regarde sa peau dans un miroir rond')} loading="lazy" />
        <div><p className="big">{tr('Not sure? Send us a photo of your face in daylight and we will tell you what to buy, and what to leave.', 'Un doute ? Envoyez une photo de votre visage à la lumière du jour, nous vous dirons quoi prendre et quoi laisser.')}</p>
          <p><a href={studioLink()} target="_blank" rel="noreferrer">WhatsApp +229 01 61 06 74 68</a></p>
          <p>Lagos {money(AREAS[0].fee!)}, {tr('same day before 12 noon', 'le jour même avant midi')}. {t2(AREAS[1].name)} {money(AREAS[1].fee!)}. Cotonou, {tr('ask us', 'demandez-nous')}.</p><Credit /></div>
      </footer>
      <Layer open={open} onClose={() => setOpen(false)} className="pop" label={tr('Your bag', 'Votre panier')}><Pocket bag={bag} onClose={() => setOpen(false)} /></Layer>
    </>
  )
}
