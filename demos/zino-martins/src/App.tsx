import {useEffect, useRef, useState, type CSSProperties} from 'react'
import {CLOSED, EXTRAS, HERO_SMALL, PHOTOS, SHOOTS, SLOTS, STRIP, WIDE, photo, type Cat, type Photo} from './content'
import {getLang, longDate, money, monthName, otherMoney, setLang, t2, timeName, tr, useLang} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {useActive, useOpenAtTop, useReveal, useRing, useScrollVar, useWide} from './motion'
import {dayKey, hello, isFree, slotFree, studioLink, useBooking, type Booking} from './store'

const IMG = (n: string) => `${import.meta.env.BASE_URL}img/${n}.webp`
const url = (src: string, w: number) => `https://images.unsplash.com/photo-${src}?auto=format&fit=max&q=75&w=${w}`

function Pic({src, alt, sizes, pos, eager}: {src: string; alt: string; sizes: string; pos?: string; eager?: boolean}) {
  return (
    <img
      src={url(src, 800)}
      srcSet={[400, 640, 900, 1300, 1900].map((w) => `${url(src, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      style={{objectPosition: pos}}
    />
  )
}

/* Big words whose letters slide up one after another. */
function Letters({word, className}: {word: string; className: string}) {
  return (
    <span className={`letters ${className}`} aria-hidden="true">
      {[...word].map((c, i) => <span key={i} className="l"><span style={{'--i': i} as CSSProperties}>{c}</span></span>)}
    </span>
  )
}

export default function App() {
  useLang()
  useReveal()
  useOpenAtTop()
  const booking = useBooking()
  const [open, setOpen] = useState<{list: Photo[]; at: number} | null>(null)
  const book = (id: string) => {
    booking.setShoot(id)
    document.getElementById('book')?.scrollIntoView()
  }
  return (
    <>
      <a className="skip" href="#main">{tr('Skip to content', 'Aller au contenu')}</a>
      <Nav />
      <main id="main">
        <Hero />
        <Strip />
        <About />
        <Work show={(list, at) => setOpen({list, at})} />
        <Prices book={book} />
        <Wide />
        <Book b={booking} />
      </main>
      <Footer />
      {open && <Lightbox {...open} close={() => setOpen(null)} />}
    </>
  )
}

/* ---------- menu ---------- */

function LangSwitch() {
  const l = getLang()
  return (
    <div className="lang" role="group" aria-label={tr('Language', 'Langue')}>
      {(['en', 'fr'] as const).map((x) => (
        <button key={x} type="button" aria-pressed={l === x} onClick={() => setLang(x)} aria-label={x === 'en' ? 'English' : 'Français'}>{x.toUpperCase()}</button>
      ))}
    </div>
  )
}

function Nav() {
  const [menu, setMenu] = useState(false)
  const [solid, setSolid] = useState(false)
  const active = useActive(['home', 'about', 'work', 'prices', 'book', 'contact'])
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, {passive: true})
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!menu) return
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    const wide = window.matchMedia('(min-width: 900px)')
    const shut = () => setMenu(false)
    window.addEventListener('keydown', key)
    wide.addEventListener('change', shut)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
      wide.removeEventListener('change', shut)
    }
  }, [menu])
  const links = [
    ['home', tr('Home', 'Accueil')],
    ['about', tr('About', 'À propos')],
    ['work', tr('Work', 'Photos')],
    ['prices', tr('Prices', 'Tarifs')],
    ['contact', tr('Contact', 'Contact')],
  ]
  return (
    <header className={`nav ${solid ? 'solid' : ''} ${menu ? 'open' : ''}`}>
      <div className="bar">
        <a href="#home" className="logo" onClick={() => setMenu(false)}>Zino Martins</a>
        <nav className="links" aria-label={tr('Main menu', 'Menu principal')}>
          {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{name}</a>)}
        </nav>
        <div className="end">
          <LangSwitch />
          <a href="#book" className="btn small only-wide">{tr('Book a shoot', 'Réserver')}</a>
          <button type="button" className="burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? tr('Close menu', 'Fermer le menu') : tr('Open menu', 'Ouvrir le menu')} onClick={() => setMenu(!menu)}>
            <Icon name={menu ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      <div className="sheet" id="menu" inert={!menu}>
        {links.map(([id, name], i) => <a key={id} href={`#${id}`} style={{'--i': i} as CSSProperties} onClick={() => setMenu(false)}>{name}</a>)}
        <a href="#book" className="btn" onClick={() => setMenu(false)}>{tr('Book a shoot', 'Réserver une séance')} <Icon name="arrow" /></a>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function Hero() {
  const ref = useRef<HTMLElement>(null)
  useScrollVar(ref)
  return (
    <section className="hero" id="home" ref={ref}>
      <h1>
        <span className="sr">{tr('Zino Martins, photographer in Lagos', 'Zino Martins, photographe à Lagos')}</span>
        <Letters word="ZINO" className="z only-small" />
        <Letters word="MARTINS" className="m" />
      </h1>
      <img
        className="cut"
        src={IMG('afro')}
        srcSet={`${IMG('afro-m')} 760w, ${IMG('afro')} 1198w`}
        sizes="(max-width: 899px) 125vw, 830px"
        width={1198}
        height={1798}
        alt={tr('Woman with a big afro in a black blazer, looking straight at the camera', 'Femme avec une grande coupe afro et un blazer noir, qui regarde l’objectif')}
      />
      <div className="intro">
        <p>{tr('Portraits, birthdays and weddings in Lagos. Bold light, strong colour, and you at your best.', 'Portraits, anniversaires et mariages à Lagos. Lumière franche, couleurs fortes, et vous au mieux.')}</p>
        <div className="row">
          <a href="#work" className="btn">{tr('See my work', 'Voir mes photos')} <Icon name="arrow" /></a>
          <a href="#book" className="btn line only-small">{tr('Book', 'Réserver')}</a>
        </div>
      </div>
      <div className="minis only-wide" aria-hidden="true">
        <div><Pic src={HERO_SMALL[0]} alt="" sizes="200px" pos="50% 25%" eager /></div>
        <div><Pic src={HERO_SMALL[1]} alt="" sizes="260px" pos="35% 30%" eager /></div>
      </div>
    </section>
  )
}

/* ---------- curved strip ---------- */

function Strip() {
  const {ref, nudge} = useRing(STRIP.length)
  return (
    <section className="strip" aria-label={tr('A quick look at my photos', 'Un aperçu de mes photos')}>
      <h2 data-reveal>{tr('Birthdays. Weddings.', 'Anniversaires. Mariages.')}<br />{tr('Or just because.', 'Ou juste comme ça.')}</h2>
      <div className="ring" ref={ref}>
        {STRIP.map((id) => {
          const p = photo(id)
          return <div key={id}><Pic src={p.src} alt={t2(p.title)} sizes="(max-width: 899px) 60vw, 440px" pos={p.pos} /></div>
        })}
      </div>
      <div className="turn">
        <button type="button" onClick={() => nudge(-1)} aria-label={tr('Previous photo', 'Photo précédente')}><Icon name="left" /></button>
        <button type="button" onClick={() => nudge(1)} aria-label={tr('Next photo', 'Photo suivante')}><Icon name="right" /></button>
      </div>
    </section>
  )
}

/* ---------- about ---------- */

function About() {
  const ref = useRef<HTMLElement>(null)
  useScrollVar(ref)
  return (
    <section className="about" id="about" ref={ref}>
      <h2 data-reveal><span className="sr">{tr('About Zino', 'À propos de Zino')}</span><Letters word="ZINO" className="z" /></h2>
      <img className="me" src={IMG('zino')} width={1100} height={1596} loading="lazy" alt={tr('Zino in a navy beret and glasses, holding his camera', 'Zino avec un béret bleu marine et des lunettes, son appareil photo en main')} />
      <div className="words" data-reveal>
        <p><b>{tr("That's me.", "C'est moi.")}</b> {tr("I started with a borrowed camera at my cousin's wedding in Surulere. Now I shoot full time, from my studio in Yaba and on location.", "J'ai commencé avec un appareil emprunté, au mariage de mon cousin à Surulere. Aujourd'hui je vis de la photo, dans mon studio à Yaba et chez vous.")}</p>
        <p>{tr("Never been in front of a camera? Most people I shoot haven't. I'll tell you where to stand, what to do with your hands and when to laugh.", "Jamais posé devant un appareil ? C'est le cas de presque tous mes clients. Je vous dis où vous mettre, quoi faire de vos mains et quand rire.")}</p>
        <a href="#book" className="btn dark">{tr('Book a shoot', 'Réserver une séance')} <Icon name="arrow" /></a>
      </div>
    </section>
  )
}

/* ---------- favourites ---------- */

const CATS: ['all' | Cat, readonly [string, string]][] = [
  ['all', ['All', 'Tout']],
  ['portrait', ['Portraits', 'Portraits']],
  ['birthday', ['Birthdays', 'Anniversaires']],
  ['wedding', ['Weddings', 'Mariages']],
  ['family', ['Families', 'Familles']],
]

function Tile({p, i, sizes, open}: {p: Photo; i: number; sizes: string; open: () => void}) {
  return (
    <figure className={`tile t-${p.id}`} data-reveal style={{'--i': i % 4, '--ratio': p.ratio ?? 0.8} as CSSProperties}>
      <button type="button" onClick={open} aria-label={`${tr('Open photo', 'Ouvrir la photo')}: ${t2(p.title)}`}><Pic src={p.src} alt="" sizes={sizes} pos={p.pos} /></button>
      <figcaption>{t2(p.title)}</figcaption>
    </figure>
  )
}

function Work({show}: {show: (list: Photo[], at: number) => void}) {
  const [cat, setCat] = useState<'all' | Cat>('all')
  const [more, setMore] = useState(false)
  const wide = useWide()
  const list = cat === 'all' ? (more ? PHOTOS : PHOTOS.slice(0, 8)) : PHOTOS.filter((p) => p.cat === cat)
  const featured = wide && cat === 'all' && !more
  /* Deal photos into columns so the order still reads left to right. */
  const n = wide ? 4 : 2
  const cols: {p: Photo; i: number}[][] = Array.from({length: n}, () => [])
  const tall = Array(n).fill(0)
  list.forEach((p, i) => {
    const c = tall.indexOf(Math.min(...tall))
    cols[c].push({p, i})
    tall[c] += 1 / (p.ratio ?? 0.8) + 0.14
  })
  return (
    <section className="work" id="work">
      <div className="head">
        <h2 data-reveal>{tr('Some favourites', 'Mes préférées')}</h2>
        <div className="filters" role="group" aria-label={tr('Filter photos', 'Filtrer les photos')}>
          {CATS.map(([id, name]) => <button key={id} type="button" aria-pressed={cat === id} onClick={() => setCat(id)}>{t2(name)}</button>)}
        </div>
      </div>
      {featured ? (
        <div className="feature">
          {list.map((p, i) => <Tile key={p.id} p={p} i={i} sizes="40vw" open={() => show(list, i)} />)}
        </div>
      ) : (
        <div className="cols" key={`${cat}${more}`}>
          {cols.map((c, k) => <div key={k}>{c.map(({p, i}) => <Tile key={p.id} p={p} i={i} sizes="(max-width: 899px) 50vw, 25vw" open={() => show(list, i)} />)}</div>)}
        </div>
      )}
      {cat === 'all' && (
        <button type="button" className="btn after" onClick={() => setMore(!more)} aria-expanded={more}>
          {more ? tr('Show fewer', 'Voir moins') : tr('See all my work', 'Voir toutes mes photos')} <Icon name="down" style={{transform: more ? 'rotate(180deg)' : undefined}} />
        </button>
      )}
    </section>
  )
}

function Lightbox({list, at, close}: {list: Photo[]; at: number; close: () => void}) {
  const [i, setI] = useState(at)
  const ref = useRef<HTMLDialogElement>(null)
  const x = useRef(0)
  const go = (d: number) => setI((n) => (n + d + list.length) % list.length)
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key) }
  }, [])
  const p = list[i]
  return (
    <dialog ref={ref} className="box" onClose={close} aria-label={t2(p.title)}
      onPointerDown={(e) => { x.current = e.clientX }}
      onPointerUp={(e) => { const d = e.clientX - x.current; if (Math.abs(d) > 60) go(d < 0 ? 1 : -1) }}>
      <button type="button" className="x" onClick={() => ref.current?.close()} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button>
      <img key={p.id} src={url(p.src, 1300)} alt={t2(p.title)} draggable={false} />
      <div className="under">
        <button type="button" onClick={() => go(-1)} aria-label={tr('Previous photo', 'Photo précédente')}><Icon name="left" /></button>
        <p>{t2(p.title)}</p>
        <button type="button" onClick={() => go(1)} aria-label={tr('Next photo', 'Photo suivante')}><Icon name="right" /></button>
      </div>
    </dialog>
  )
}

/* ---------- prices ---------- */

function Prices({book}: {book: (id: string) => void}) {
  const [open, setOpen] = useState<string | null>('birthday')
  return (
    <section className="prices" id="prices">
      <h2 data-reveal>{tr('Prices', 'Tarifs')}</h2>
      <ul>
        {SHOOTS.map((s) => {
          const on = open === s.id
          return (
            <li key={s.id} className={on ? 'on' : ''}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`p-${s.id}`} onClick={() => setOpen(on ? null : s.id)}>
                  <span className="n">{t2(s.name)}</span>
                  <span className="p">{s.from && <small className="pre">{tr('From', 'Dès')} </small>}{money(s.price)} <small>{otherMoney(s.price)}</small></span>
                  <Icon name="down" className="chev" />
                </button>
              </h3>
              <div className="fold" id={`p-${s.id}`} inert={!on}>
                <div>
                  <p>{t2(s.note)}</p>
                  <button type="button" className="btn" onClick={() => book(s.id)}>{tr('Book this', 'Réserver')} <Icon name="arrow" /></button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <img className="model" data-reveal src={IMG('model')} width={838} height={1344} loading="lazy" alt={tr('Woman in a tall cream headwrap and big gold hoops', 'Femme avec un grand turban crème et de grandes créoles dorées')} />
    </section>
  )
}

/* ---------- full-width photo ---------- */

function Wide() {
  const ref = useRef<HTMLElement>(null)
  useScrollVar(ref)
  return (
    <section className="wide" ref={ref}>
      <div className="zoom"><Pic src={WIDE} alt={tr('Close-up of a man in clear-framed sunglasses against red', 'Gros plan sur un homme avec des lunettes de soleil, sur fond rouge')} sizes="100vw" /></div>
      <h2 data-reveal>{tr('Come as you are.', 'Venez comme vous êtes.')}<br />{tr("I'll do the rest.", "Je m'occupe du reste.")}</h2>
      <a href="#book" className="btn">{tr('Book a shoot', 'Réserver une séance')} <Icon name="arrow" /></a>
    </section>
  )
}

/* ---------- booking ---------- */

function Calendar({b}: {b: Booking}) {
  const [off, setOff] = useState(() => {
    const n = new Date()
    return (b.day.getFullYear() - n.getFullYear()) * 12 + b.day.getMonth() - n.getMonth()
  })
  const now = new Date()
  const first = new Date(now.getFullYear(), now.getMonth() + off, 1)
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const lead = (first.getDay() + 6) % 7
  const names = getLang() === 'fr' ? ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return (
    <div className="cal">
      <div className="mon">
        <p aria-live="polite">{monthName(first)}</p>
        <button type="button" disabled={off === 0} onClick={() => setOff(off - 1)} aria-label={tr('Previous month', 'Mois précédent')}><Icon name="left" /></button>
        <button type="button" disabled={off === 11} onClick={() => setOff(off + 1)} aria-label={tr('Next month', 'Mois suivant')}><Icon name="right" /></button>
      </div>
      <div className="days">
        {names.map((d) => <small key={d} aria-hidden="true">{d}</small>)}
        {Array.from({length: lead}, (_, i) => <i key={`e${i}`} />)}
        {Array.from({length: days}, (_, i) => {
          const d = new Date(first.getFullYear(), first.getMonth(), i + 1)
          const free = isFree(d)
          const on = dayKey(d) === dayKey(b.day)
          return (
            <button key={i} type="button" disabled={!free} aria-pressed={on} onClick={() => b.setDay(d)}
              aria-label={`${longDate(d)}${free ? '' : CLOSED.includes(d.getDay()) ? tr(', closed', ', fermé') : tr(', not available', ', indisponible')}`}>
              {i + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Book({b}: {b: Booking}) {
  const [need, setNeed] = useState(false)
  const [sent, setSent] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  const done = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (sent) done.current?.focus() }, [sent])
  return (
    <section className="book" id="book">
      <div className="left">
        <h2 data-reveal>{tr('Book your shoot', 'Réservez votre séance')}</h2>
        <p>{tr('Pick a shoot, a free day and a time, then send it to me on WhatsApp.', 'Choisissez une séance, un jour libre et une heure, puis envoyez-moi tout sur WhatsApp.')}</p>
        <fieldset>
          <legend>{tr('What are we shooting?', 'On photographie quoi ?')}</legend>
          <div className="chips">
            {SHOOTS.map((s) => (
              <label key={s.id}><input type="radio" name="shoot" checked={b.shoot.id === s.id} onChange={() => b.setShoot(s.id)} /><span>{t2(s.name)}</span></label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{tr('Add anything?', 'Envie d’un petit plus ?')}</legend>
          <div className="chips">
            {EXTRAS.map((e) => (
              <label key={e.id}><input type="checkbox" checked={b.extras.includes(e.id)} onChange={() => b.toggleExtra(e.id)} /><span>{t2(e.name)}, {money(e.price)}</span></label>
            ))}
          </div>
        </fieldset>
        <ul className="info">
          <li><Icon name="pin" /> {tr('Studio in Yaba, Lagos', 'Studio à Yaba, Lagos')}</li>
          <li><Icon name="clock" /> {tr('Tuesday to Saturday, 10am to 6pm', 'Du mardi au samedi, de 10h à 18h')}</li>
        </ul>
      </div>
      {sent ? (
        <div className="card done">
          <Icon name="check" className="tick" />
          <h3 ref={done} tabIndex={-1}>{tr('Your booking is ready in WhatsApp.', 'Votre réservation est prête dans WhatsApp.')}</h3>
          <p>{tr(`${b.name.trim()}, press send there and I'll reply with the account details for your ${money(b.deposit)} deposit. Your day is held once it lands.`, `${b.name.trim()}, appuyez sur envoyer et je vous réponds avec les coordonnées pour l'acompte de ${money(b.deposit)}. Votre jour est réservé dès réception.`)}</p>
          <p className="demo">{tr("This is a demo website by Fera's Studio, so the message goes to the studio and no shoot is booked.", "Ceci est un site de démonstration de Fera's Studio : le message arrive au studio et aucune séance n'est réservée.")}</p>
          <div className="row">
            <a className="btn red" href={studioLink()} target="_blank" rel="noopener"><WhatsAppIcon /> {tr('Get a website like this', 'Avoir un site comme celui-ci')}</a>
            <button type="button" className="btn edge" onClick={() => setSent(false)}>{tr('Change my booking', 'Modifier ma réservation')}</button>
          </div>
        </div>
      ) : (
        <div className="card">
          <Calendar b={b} />
          <div className="time">
            <p className="date">{longDate(b.day)}</p>
            {b.shoot.fullDay ? (
              <p className="full">{tr('Full day. We agree the start time together.', 'Journée entière. On fixe l’heure de début ensemble.')}</p>
            ) : (
              <div className="slots" role="group" aria-label={tr('Time', 'Heure')}>
                {SLOTS.map((h) => <button key={h} type="button" disabled={!slotFree(b.day, h)} aria-pressed={b.hour === h} onClick={() => b.setHour(h)}>{timeName(h)}</button>)}
              </div>
            )}
            <label className="name">
              {tr('Your name', 'Votre nom')}
              <input ref={field} value={b.name} autoComplete="name" maxLength={60} aria-invalid={need} aria-describedby={need ? 'need' : undefined} onChange={(e) => { b.setName(e.target.value); setNeed(false) }} />
            </label>
            {need && <p className="need" id="need" role="alert">{tr('Add your name so I know who’s coming.', 'Ajoutez votre nom pour que je sache qui vient.')}</p>}
            <p className="sum">{t2(b.shoot.name)}{b.extras.length > 0 && ` + ${b.extras.length}`}, {b.shoot.from && tr('from ', 'dès ')}<b>{money(b.total)}</b><br />{tr('Pay', 'Versez')} {money(b.deposit)} {tr('to hold your date.', 'pour bloquer la date.')}</p>
            <a className="btn red" href={b.link} target="_blank" rel="noopener"
              onClick={(e) => {
                if (!b.name.trim()) { e.preventDefault(); setNeed(true); field.current?.focus() }
                else setTimeout(() => setSent(true), 400)
              }}>
              <WhatsAppIcon /> {tr('Send on WhatsApp', 'Envoyer sur WhatsApp')}
            </a>
          </div>
        </div>
      )}
    </section>
  )
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer id="contact">
      <div className="say">
        <h2 data-reveal>{tr('Not sure yet? Ask me.', 'Pas encore sûr ? Écrivez-moi.')}</h2>
        <a className="btn" href={hello()} target="_blank" rel="noopener"><WhatsAppIcon /> {tr('Chat on WhatsApp', 'Discuter sur WhatsApp')}</a>
      </div>
      <div className="base">
        <p>{tr('Zino Martins Photography, Yaba, Lagos', 'Zino Martins Photographie, Yaba, Lagos')}</p>
        <p>{tr('Website by', 'Site par')} <a href="https://ferasstudio.vercel.app/websites">Fera's Studio</a></p>
      </div>
    </footer>
  )
}
