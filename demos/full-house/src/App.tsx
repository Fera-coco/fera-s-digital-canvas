import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react'
import {CREW, EVENTS, GALLERY, GUESTS, SERVICES, TEAM, ticketsFor, type EventId, type Photo, type Slim} from './content'
import {getLang, longDate, money, monthName, otherMoney, setLang, shortDate, t2, tinyDate, tr, useLang, weekday} from './i18n'
import {Icon, WhatsAppIcon} from './icons'
import {calm, useActive, useHash, useKeys, useReveal} from './motion'
import {dayKey, firstDay, guestText, hello, isFree, studioLink, useBooking, type Booking} from './store'

const url = (src: string, w: number) => `https://images.unsplash.com/photo-${src}?auto=format&fit=max&q=75&w=${w}`

function Pic({photo, alt, sizes, eager, className}: {photo: Photo; alt: string; sizes: string; eager?: boolean; className?: string}) {
  return (
    <img
      className={className}
      src={url(photo.src, 900)}
      srcSet={[400, 640, 900, 1300, 1900, 2600].map((w) => `${url(photo.src, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      style={{'--pos': photo.pos ?? '50% 50%', '--phone': photo.phonePos ?? photo.pos ?? '50% 50%', '--dim': photo.dim} as CSSProperties}
    />
  )
}

const go = (id: string) => document.getElementById(id)?.scrollIntoView()

export default function App() {
  useLang()
  useReveal()
  useHash()
  useKeys()
  const b = useBooking()
  const [cal, setCal] = useState(false)
  return (
    <>
      <a className="skip" href="#main">{tr('Skip to content', 'Aller au contenu')}</a>
      <Nav />
      <main id="main">
        <Hero b={b} openCal={() => setCal(true)} />
        <Events b={b} />
        <Services b={b} />
        <Team />
        <Tickets b={b} />
        <Book b={b} openCal={() => setCal(true)} />
      </main>
      <Footer />
      <Calendar b={b} open={cal} close={() => setCal(false)} />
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
  const active = useActive(['home', 'events', 'team', 'tickets', 'book', 'contact'])
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.75)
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
    ['events', tr('Events', 'Événements')],
    ['team', tr('The team', "L'équipe")],
    ['tickets', tr('Packages', 'Formules')],
    ['contact', tr('Contact', 'Contact')],
  ]
  return (
    <header className={`nav ${solid ? 'solid' : ''} ${menu ? 'open' : ''}`}>
      <div className="bar">
        <a href="#home" className="logo" onClick={() => setMenu(false)}>Full House Events</a>
        <nav className="links" aria-label={tr('Main menu', 'Menu principal')}>
          {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{name}</a>)}
        </nav>
        <LangSwitch />
        <a href="#book" className="btn small">{tr('Check a date', 'Vérifier une date')}</a>
        <button type="button" className="burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? tr('Close menu', 'Fermer le menu') : tr('Open menu', 'Ouvrir le menu')} onClick={() => setMenu(!menu)}>
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
      </div>
      <div className="sheet" id="menu" inert={!menu}>
        {links.map(([id, name], i) => <a key={id} href={`#${id}`} style={{'--i': i} as CSSProperties} onClick={() => setMenu(false)}>{name}</a>)}
        <a href="#book" className="btn" onClick={() => setMenu(false)}>{tr('Check a date', 'Vérifier une date')} <Icon name="arrow" /></a>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

/* The last word dances: each letter hops in, then keeps swaying. */
function Dance({word}: {word: string}) {
  return (
    <span className="dance">
      <span className="sr">{word}</span>
      <span aria-hidden="true">{[...word].map((c, i) => <i key={i} style={{'--i': i} as CSSProperties}>{c}</i>)}</span>
    </span>
  )
}

function Hero({b, openCal}: {b: Booking; openCal: () => void}) {
  const src = EVENTS.find((e) => e.id === b.event)!.hero.src
  /* Other photos only load once someone picks that kind of event. */
  const [shown, setShown] = useState([src])
  if (!shown.includes(src)) setShown([...shown, src])
  return (
    <section className="hero" id="home">
      <div className="shots" aria-hidden="true">
        {shown.map((x) => (
          <Pic key={x} className={x === src ? 'on' : ''} photo={EVENTS.find((e) => e.hero.src === x)!.hero} alt="" sizes="(max-width: 899px) 230vw, 110vw" eager />
        ))}
      </div>
      <h1>
        <span>{tr('We plan it.', 'On organise.')}</span> <span>{tr('You just', 'Vous')} <Dance word={tr('dance.', 'dansez.')} /></span>
      </h1>
      <form className="quick" onSubmit={(e) => { e.preventDefault(); go('tickets') }}>
        <label className="cell">
          <small>{tr("We're celebrating", 'Événement')}</small>
          <select value={b.event} onChange={(e) => b.setEvent(e.target.value as EventId)}>
            {EVENTS.map((e) => <option key={e.id} value={e.id}>{t2(e.we)}</option>)}
          </select>
          <Icon name="down" />
        </label>
        <button type="button" className="cell" onClick={openCal} aria-haspopup="dialog">
          <small>{tr('On', 'Le')}</small>
          <b><span className="year">{shortDate(b.day)} {b.day.getFullYear()}</span><span className="tiny">{tinyDate(b.day)}</span></b>
          <Icon name="calendar" />
        </button>
        <label className="cell guests">
          <small>{tr('With', 'Avec')}</small>
          <select value={b.guests} onChange={(e) => b.setGuests(Number(e.target.value))}>
            {GUESTS.map((n) => <option key={n} value={n}>{guestText(n)} {tr('guests', 'invités')}</option>)}
          </select>
          <Icon name="down" />
        </label>
        <button className="btn coral">{tr('Pick your ticket', 'Choisir ma formule')} <Icon name="arrow" /></button>
      </form>
    </section>
  )
}

/* ---------- events: slim photos that open wide ---------- */

function Events({b}: {b: Booking}) {
  const [on, setOn] = useState(2)
  const [open, setOpen] = useState<Slim | null>(null)
  return (
    <section className="events" id="events">
      <h2 data-reveal>{tr("Some of the events we've planned", 'Quelques événements que nous avons organisés')}</h2>
      <div className="slims">
        {GALLERY.map((g, i) => (
          <button key={g.photo.src} type="button" className={`${i === on ? 'on' : ''} ${g.wide ? 'only-wide' : ''}`} aria-label={i === on ? `${t2(g.name)}, ${tr(`see ${g.samples.length} photos`, `voir ${g.samples.length} photos`)}` : t2(g.name)} aria-haspopup={i === on ? 'dialog' : undefined} onClick={() => (i === on ? setOpen(g) : setOn(i))}>
            <Pic photo={g.photo} alt="" sizes="(max-width: 899px) 90vw, 60vw" />
            <span className="cap"><span className="what"><strong>{t2(g.name)}</strong><span>{t2(g.note)}</span></span><span className="see">{tr(`See ${g.samples.length} photos`, `Voir ${g.samples.length} photos`)} <Icon name="arrow" /></span></span>
          </button>
        ))}
      </div>
      <Samples set={open} close={() => setOpen(null)} check={(e) => { b.setEvent(e); setOpen(null); requestAnimationFrame(() => go('book')) }} />
    </section>
  )
}

/* The sample photos for one kind of event. */
function Samples({set, close, check}: {set: Slim | null; close: () => void; check: (e: EventId) => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (set && !d.open) {
      d.showModal()
      d.scrollTop = 0
      document.body.style.overflow = 'hidden'
    } else if (!set && d.open) d.close()
    return () => { document.body.style.overflow = '' }
  }, [set])
  return (
    <dialog ref={ref} className="samples" aria-label={set ? t2(set.name) : undefined} onClose={close}>
      {set && (
        <>
          <div className="head">
            <h2>{t2(set.name)}</h2>
            <button type="button" onClick={close} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button>
          </div>
          <div className="wall">
            {set.samples.map((p, i) => (
              <div key={p.src} className={p.tall ? 'tall' : ''} style={{'--i': i} as CSSProperties}>
                <Pic photo={{src: p.src}} alt={`${t2(set.name)}, photo ${i + 1}`} sizes="(max-width: 699px) 94vw, (max-width: 1199px) 47vw, 32vw" />
              </div>
            ))}
          </div>
          <div className="foot">
            <p>{tr('Like what you see?', 'Ça vous plaît ?')}</p>
            <button type="button" className="btn coral" onClick={() => check(set.event)}>{tr('Check a date', 'Vérifier une date')} <Icon name="arrow" /></button>
          </div>
        </>
      )}
    </dialog>
  )
}

/* ---------- services ---------- */

function Services({b}: {b: Booking}) {
  const [on, setOn] = useState(0)
  const [seen, setSeen] = useState([0])
  const open = (i: number) => {
    setOn(i)
    setSeen((s) => (s.includes(i) ? s : [...s, i]))
  }
  return (
    <section className="services">
      <div>
        <h2 data-reveal>{tr('What we take off your hands', 'Ce dont vous n’avez plus à vous soucier')}</h2>
        {SERVICES.map((s, i) => (
          <div key={s.name[0]} className={`service ${on === i ? 'on' : ''}`}>
            <h3>
              <button type="button" aria-expanded={on === i} aria-controls={`s${i}`} onClick={() => open(i)}>
                {t2(s.name)}<span className="dot"><Icon name="arrow" /></span>
              </button>
            </h3>
            <div className="fold" id={`s${i}`} inert={on !== i}>
              <div>
                <p>{t2(s.text)}</p>
                <button type="button" className="text" onClick={() => { b.setEvent(s.event); go('book') }}>
                  {tr('Check a date', 'Vérifier une date')} <Icon name="arrow" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="arch" aria-hidden="true">
        {SERVICES.map((s, i) => (seen.includes(i) ? <Pic key={i} className={on === i ? 'on' : ''} photo={s.photo} alt="" sizes="(max-width: 899px) 1px, 42vw" /> : null))}
      </div>
    </section>
  )
}

/* ---------- team ---------- */

function Team() {
  return (
    <section className="team" id="team">
      <div className="top">
        <h2 data-reveal>{tr('Calm is part of the service.', 'Le calme fait partie du service.')}</h2>
        <p>{tr('It takes a whole team to plan an event. This is ours.', "Il faut toute une équipe pour organiser un événement. Voici la nôtre.")}</p>
      </div>
      <div className="crew" data-reveal>
        <Pic photo={CREW} alt={tr('The Full House Events team laughing together in matching black shirts', "L'équipe de Full House Events qui rit, en tenue noire")} sizes="94vw" />
      </div>
      <ul>
        {TEAM.map((p) => (
          <li key={p.photo.src} data-reveal>
            <Pic photo={p.photo} alt={t2(p.alt)} sizes="(max-width: 899px) 60vw, 34vw" />
            <h3>{t2(p.name)}</h3>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- tickets ---------- */

function Tickets({b}: {b: Booking}) {
  const row = useRef<HTMLUListElement>(null)
  const list = ticketsFor(b.event)
  const at = list.findIndex((t) => t.id === b.ticket.id)
  /* On phones the row swipes sideways, so bring the chosen ticket into view. */
  useEffect(() => {
    const el = row.current
    const card = el?.children[at] as HTMLElement | undefined
    if (!el || !card || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: calm() ? 'instant' : 'smooth'})
  }, [at, b.event])
  return (
    <section className="tickets" id="tickets">
      <div className="top">
        <h2 data-reveal>{tr('Pick your ticket', 'Choisissez votre formule')}</h2>
        <p>{tr('These are our planning fees. Vendors are paid separately, and you see every quote.', "Ce sont nos frais d'organisation. Les prestataires sont payés à part et vous voyez chaque devis.")}</p>
      </div>
      <ul ref={row}>
        {list.map((t, i) => {
          const on = i === at
          return (
            <li key={t.id} className={`ticket ${['white', 'plum', 'coral'][i]} ${on ? 'on' : ''}`} data-reveal style={{'--i': i} as CSSProperties}>
              <h3>{t2(t.name)}</h3>
              <p>{t2(t.text)}</p>
              <div className="stub">
                <strong>{t.from && tr('From ', 'Dès ')}{money(t.price)}</strong>
                <span>{otherMoney(t.price)}</span>
                <button type="button" className="cover" aria-pressed={on} onClick={() => { if (on) go('book'); else b.pick(t) }}>
                  {on ? tr('Picked. Check my date', 'Choisie. Vérifier ma date') : tr('Pick this', 'Choisir')}
                  <Icon name={on ? 'check' : 'arrow'} />
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ---------- booking ---------- */

function Book({b, openCal}: {b: Booking; openCal: () => void}) {
  const [sent, setSent] = useState(false)
  const done = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (sent) done.current?.focus() }, [sent])
  const at = GUESTS.indexOf(b.guests)
  const last = GUESTS.length - 1
  return (
    <section className="book" id="book">
      <h2 data-reveal>{tr('Is your date free?', 'Votre date est libre ?')}</h2>
      <div className="cols">
        <div className="ask">
          <fieldset>
            <legend>{tr("What's the event?", 'Quel événement ?')}</legend>
            <div className="chips">
              {EVENTS.map((e) => (
                <label key={e.id}><input type="radio" name="event" checked={b.event === e.id} onChange={() => b.setEvent(e.id)} /><span>{t2(e.name)}</span></label>
              ))}
            </div>
          </fieldset>
          <div>
            <label className="q" htmlFor="guests"><span>{tr('How many guests?', "Combien d'invités ?")}</span><output htmlFor="guests">{guestText(b.guests)}</output></label>
            <input id="guests" type="range" min={0} max={last} step={1} value={at} aria-valuetext={guestText(b.guests)} style={{'--fill': `${(at / last) * 100}%`} as CSSProperties} onChange={(e) => b.setGuests(GUESTS[Number(e.target.value)])} />
          </div>
          <div>
            <p className="q" id="which">{tr('Which day?', 'Quel jour ?')}</p>
            <button type="button" className="date" aria-haspopup="dialog" aria-describedby="which" onClick={openCal}><span>{longDate(b.day)}</span> <Icon name="calendar" /></button>
          </div>
        </div>

        <div className="ticket plum mine">
          {sent ? (
            <>
              <h3 ref={done} tabIndex={-1}>{tr('Your ticket is in WhatsApp', 'Votre formule est dans WhatsApp')}</h3>
              <p>{tr(`Press send there and we'll reply with the account details for your ${money(b.deposit)} deposit.`, `Appuyez sur envoyer et on vous répond avec les coordonnées pour l'acompte de ${money(b.deposit)}.`)}</p>
              <p className="demo">{tr("This is a demo website by Fera's Studio, so no date is really held.", "Ceci est un site de démonstration de Fera's Studio : aucune date n'est vraiment réservée.")}</p>
              <div className="stub">
                <a className="btn coral" href={studioLink()} target="_blank" rel="noopener"><WhatsAppIcon /> {tr('Get a website like this', 'Avoir un site comme ça')}</a>
                <button type="button" className="text" onClick={() => setSent(false)}>{tr('Change my ticket', 'Modifier ma formule')}</button>
              </div>
            </>
          ) : (
            <>
              <h3>{t2(b.ticket.name)}</h3>
              <div aria-live="polite">
                <p>{longDate(b.day)}<br />{guestText(b.guests)} {tr('guests', 'invités')}</p>
                <p className="yes">{tr(`Yes, that ${weekday(b.day)} is free.`, `Oui, ce ${weekday(b.day)} est libre.`)}</p>
              </div>
              <div className="stub">
                <strong>{b.ticket.from && tr('From ', 'Dès ')}{money(b.ticket.price)}</strong>
                <span>{tr(`${money(b.deposit)} deposit holds the date`, `Acompte de ${money(b.deposit)} pour réserver`)}</span>
                <a className="btn coral" href={b.link} target="_blank" rel="noopener" onClick={() => setTimeout(() => setSent(true), 400)}><WhatsAppIcon /> {tr('Hold it on WhatsApp', 'Réserver sur WhatsApp')}</a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- calendar ---------- */

function Calendar({b, open, close}: {b: Booking; open: boolean; close: () => void}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [month, setMonth] = useState(() => new Date(b.day.getFullYear(), b.day.getMonth(), 1))
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) {
      setMonth(new Date(b.day.getFullYear(), b.day.getMonth(), 1))
      d.showModal()
      document.body.style.overflow = 'hidden'
    } else if (!open && d.open) d.close()
    return () => { document.body.style.overflow = '' }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  const first = firstDay()
  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1))
  const atStart = month <= first
  const atEnd = month >= new Date(first.getFullYear() + 1, first.getMonth() + 6, 1)
  const lead = (month.getDay() + 6) % 7
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells: ReactNode[] = []
  for (let i = 0; i < lead; i++) cells.push(<span key={`x${i}`} />)
  for (let n = 1; n <= days; n++) {
    const d = new Date(month.getFullYear(), month.getMonth(), n)
    const free = isFree(d)
    const on = dayKey(d) === dayKey(b.day)
    cells.push(
      <button key={n} type="button" disabled={!free} aria-pressed={on} aria-label={`${longDate(d)}${free ? '' : tr(', taken', ', pris')}`} onClick={() => { b.setDay(d); close() }}>{n}</button>,
    )
  }
  return (
    <dialog ref={ref} className="cal" aria-label={tr('Choose a day', 'Choisir un jour')} onClose={close} onClick={(e) => e.target === ref.current && close()}>
      <div className="in">
        <div className="head">
          <p aria-live="polite">{monthName(month)}</p>
          <button type="button" disabled={atStart} onClick={() => shift(-1)} aria-label={tr('Previous month', 'Mois précédent')}><Icon name="left" /></button>
          <button type="button" disabled={atEnd} onClick={() => shift(1)} aria-label={tr('Next month', 'Mois suivant')}><Icon name="right" /></button>
          <button type="button" onClick={close} aria-label={tr('Close', 'Fermer')}><Icon name="close" /></button>
        </div>
        <div className="grid">
          {(tr('M T W T F S S', 'L M M J V S D')).split(' ').map((d, i) => <span key={i} className="wd" aria-hidden="true">{d}</span>)}
          {cells}
        </div>
        <p className="note">{tr('Crossed-out days are taken.', 'Les jours barrés sont déjà pris.')}</p>
      </div>
    </dialog>
  )
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer id="contact">
      <p>{tr('Full House Events, Abuja, Lagos and Cotonou', 'Full House Events, Abuja, Lagos et Cotonou')}</p>
      <a className="chat" href={hello()} target="_blank" rel="noopener"><WhatsAppIcon /> {tr('Ask us on WhatsApp', 'Écrivez-nous sur WhatsApp')}</a>
      <p>{tr('Website by', 'Site par')} <a href="https://ferasstudio.vercel.app/websites">Fera's Studio</a></p>
    </footer>
  )
}
