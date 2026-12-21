import {useState} from 'react'
import {Icon} from '../icons'
import {COLOURS, DEPOSIT, HOME_SERVICE_FEE, SERVICES, WIG_COLOUR_PRICE} from '../content'
import {IMG, naira} from '../store'
import {getLang, sName, sTime, tr} from '../i18n'
import {isOpen, iso, nextDays, useShared} from '../demoState'

const TIMES = ['9:00', '10:30', '12:00', '13:30', '15:00', '16:30']
/* A few slots already taken, so the calendar looks like a real week. */
const TAKEN = [[0, 3], [1], [], [4, 5], [2], [0, 1, 2]]

type Place = 'salon' | 'home' | 'drop' | 'rider'

export function BookPage() {
  const {daysOff} = useShared()
  const days = nextDays(6)
  const [svc, setSvc] = useState(0)
  const [onWig, setOnWig] = useState(true)
  const [colour, setColour] = useState(0)
  const [place, setPlace] = useState<Place>('salon')
  const [day, setDay] = useState(() => Math.max(0, days.findIndex((d) => !daysOff.includes(iso(d)))))
  const [slot, setSlot] = useState<number | null>(null)
  const [done, setDone] = useState(false)

  const s = SERVICES[svc]
  const isColour = s.mode === 'colour'
  /* Revamps, wig making and colouring a wig are drop-offs: no time slot, no home service. */
  const drop = s.mode === 'dropoff' || (isColour && onWig)
  const canHome = s.mode === 'visit' && !!s.home
  const price = isColour && onWig ? WIG_COLOUR_PRICE : s.price
  const total = price + (place === 'home' ? HOME_SERVICE_FEE : 0)
  const locale = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const dayOff = daysOff.includes(iso(days[day]))
  const taken = (i: number) => dayOff || TAKEN[day].includes(i)
  const dayLabel = (d: Date) => d.toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'})
  const readyDate = (() => {
    const r = new Date(days[day])
    let n = s.readyDays ?? 2
    while (n > 0) {
      r.setDate(r.getDate() + 1)
      if (isOpen(r)) n--
    }
    return r
  })()
  const when = dayLabel(days[day]) + (!drop && slot !== null ? `, ${TIMES[slot]}` : '')
  const ready = !dayOff && (drop || (slot !== null && !taken(slot)))
  const chip = (on: boolean) => (on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink')
  const title = isColour ? `${tr('Colouring', 'Coloration')}, ${tr(...COLOURS[colour])} ${onWig ? tr('on a wig', 'sur perruque') : tr('on natural hair', 'sur cheveux naturels')}` : sName(s)
  const placeName: Record<Place, string> = {
    salon: tr('At the salon, Lekki', 'Au salon, Lekki'),
    home: tr('Home service', 'À domicile'),
    drop: tr('Drop off at the salon', 'Dépôt au salon'),
    rider: tr('Send it with a dispatch rider', 'Envoi par coursier'),
  }

  const pickService = (i: number) => {
    setSvc(i)
    setSlot(null)
    const next = SERVICES[i]
    const nextDrop = next.mode === 'dropoff' || (next.mode === 'colour' && onWig)
    setPlace(nextDrop ? 'drop' : 'salon')
  }
  const pickTarget = (wig: boolean) => {
    setOnWig(wig)
    setSlot(null)
    setPlace(wig ? 'drop' : 'salon')
  }

  if (done)
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-blush text-pink"><Icon name="check" className="h-7 w-7" strokeWidth={1.8} /></span>
        <h1 className="disp mt-6 text-[2rem] sm:text-5xl">{drop ? tr('Drop-off booked', 'Dépôt réservé') : tr("You're booked", 'Rendez-vous confirmé')}</h1>
        <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
          {drop
            ? tr(
                `${title}. ${place === 'rider' ? 'Send the wig with your rider' : 'Drop the wig at the salon'} on ${dayLabel(days[day])}, any time from 9am to 5pm. It will be ready on ${dayLabel(readyDate)} and you pay when you collect.`,
                `${title}. ${place === 'rider' ? 'Envoyez la perruque par coursier' : 'Déposez la perruque au salon'} le ${dayLabel(days[day])}, entre 9 h et 17 h. Elle sera prête le ${dayLabel(readyDate)} et vous payez au retrait.`,
              )
            : tr(`${title}, ${when}. We've sent the details to your WhatsApp and we'll remind you the day before.`, `${title}, ${when}. Les détails sont envoyés sur votre WhatsApp, et nous vous rappelons la veille.`)}
        </p>
        <p className="mt-3 text-xs text-muted">{tr('Demo booking. Nothing was charged.', "Réservation de démonstration. Rien n'a été débité.")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => { setDone(false); setSlot(null) }} className="btn-line">{tr('Book another', 'Réserver un autre')}</button>
          <a href="#/shop" className="btn-line bg-ink text-white">{tr('Shop hair', 'Voir la boutique')}</a>
        </div>
      </section>
    )

  let step = 1
  return (
    <>
      <section className="border-b border-line px-4 py-12 text-center sm:py-16">
        <p className="caps text-pink">{tr('Salon, home service or drop-off', 'Salon, domicile ou dépôt')}</p>
        <h1 className="disp mt-2 text-[2rem] sm:text-5xl">{tr('Book an appointment', 'Prendre rendez-vous')}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">{tr('Installs and braids at the salon or at home. Wig revamps, wig making and wig colouring are drop-offs.', 'Poses et tresses au salon ou à domicile. Remise à neuf, confection et coloration de perruque se font par dépôt.')}</p>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[1fr_22rem] lg:py-14">
        <div className="min-w-0 space-y-10">
          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">{step++} · {tr('Choose a service', 'Choisissez un service')}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SERVICES.map((x, i) => (
                <label key={x.id} className={`group cursor-pointer overflow-hidden border transition ${svc === i ? 'border-ink ring-1 ring-ink' : 'border-line hover:border-ink'}`}>
                  <input type="radio" name="service" className="sr-only" checked={svc === i} onChange={() => pickService(i)} />
                  <img src={IMG(x.img)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <span className="block p-3">
                    <span className="block text-[0.9rem] leading-snug">{sName(x)}</span>
                    <span className="mt-1 block text-xs text-muted">{tr('from', 'dès')} {naira(x.price)} · {x.mode === 'colour' ? tr('salon or drop-off', 'salon ou dépôt') : sTime(x)}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{tr(s.about, s.aboutFr)}</p>
          </fieldset>

          {isColour && (
            <fieldset className="min-w-0">
              <legend className="caps mb-4 text-muted">{step++} · {tr('What are we colouring?', 'Que colorons-nous ?')}</legend>
              <div className="flex flex-wrap gap-3">
                <button type="button" aria-pressed={onWig} onClick={() => pickTarget(true)} className={`h-12 border px-5 text-sm transition ${chip(onWig)}`}>{tr('A wig', 'Une perruque')} · {naira(WIG_COLOUR_PRICE)}</button>
                <button type="button" aria-pressed={!onWig} onClick={() => pickTarget(false)} className={`h-12 border px-5 text-sm transition ${chip(!onWig)}`}>{tr('My natural hair', 'Mes cheveux naturels')} · {naira(s.price)}</button>
              </div>
              <p className="mb-3 mt-6 text-sm">{tr('Which colour?', 'Quelle couleur ?')}</p>
              <div className="flex flex-wrap gap-2">
                {COLOURS.map((c, i) => (
                  <button key={c[0]} type="button" aria-pressed={colour === i} onClick={() => setColour(i)} className={`h-10 rounded-full border px-4 text-[0.82rem] transition ${chip(colour === i)}`}>{tr(...c)}</button>
                ))}
              </div>
              {colour === COLOURS.length - 1 && <p className="mt-3 text-xs text-muted">{tr('Tell us the colour on WhatsApp after you book, with a picture if you have one.', 'Envoyez-nous la couleur sur WhatsApp après la réservation, avec une photo si vous en avez une.')}</p>}
            </fieldset>
          )}

          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">{step++} · {drop ? tr('How it gets to us', 'Comment nous la recevons') : tr('Where', 'Où')}</legend>
            <div className="flex flex-wrap gap-3">
              {(drop ? (['drop', 'rider'] as Place[]) : canHome ? (['salon', 'home'] as Place[]) : (['salon'] as Place[])).map((p) => (
                <button key={p} type="button" aria-pressed={place === p} onClick={() => setPlace(p)} className={`h-12 border px-5 text-sm transition ${chip(place === p)}`}>
                  {placeName[p]}{p === 'home' && ` + ${naira(HOME_SERVICE_FEE)}`}
                </button>
              ))}
            </div>
            {!drop && !canHome && <p className="mt-3 text-xs text-muted">{tr('Colouring natural hair is done at the salon only.', 'La coloration des cheveux naturels se fait au salon uniquement.')}</p>}
            {place === 'rider' && <p className="mt-3 text-xs text-muted">{tr('Pack the wig in a bag with your name and number. We send it back the same way when it is ready.', 'Emballez la perruque avec votre nom et votre numéro. Nous la renvoyons de la même façon quand elle est prête.')}</p>}
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">{step++} · {drop ? tr('Drop-off day', 'Jour de dépôt') : tr('Pick a day', 'Choisissez un jour')}</legend>
            <div className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
              {days.map((d, i) => {
                const off = daysOff.includes(iso(d))
                return (
                  <button key={iso(d)} type="button" disabled={off} aria-pressed={day === i} onClick={() => { setDay(i); setSlot(null) }} className={`flex h-[4.5rem] w-[4.6rem] shrink-0 flex-col items-center justify-center border transition ${off ? 'cursor-not-allowed border-line bg-soft text-muted line-through' : chip(day === i)}`}>
                    <span className="text-[0.62rem] uppercase tracking-[0.16em]">{d.toLocaleDateString(locale, {weekday: 'short'})}</span>
                    <span className="font-display text-2xl">{d.getDate()}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {drop ? (
            <p className="border-l-2 border-pink bg-blush px-4 py-3 text-sm leading-relaxed">
              {tr(`Bring it any time from 9am to 5pm. Ready on ${dayLabel(readyDate)}.`, `Entre 9 h et 17 h. Prête le ${dayLabel(readyDate)}.`)}
            </p>
          ) : (
            <fieldset className="min-w-0">
              <legend className="caps mb-4 text-muted">{step++} · {tr('Pick a time', 'Choisissez une heure')}</legend>
              {dayOff ? (
                <p className="text-sm text-muted">{tr('The salon is closed this day. Pick another day.', 'Le salon est fermé ce jour-là. Choisissez un autre jour.')}</p>
              ) : (
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {TIMES.map((t, i) => (
                    <button key={t} type="button" disabled={taken(i)} aria-pressed={slot === i} onClick={() => setSlot(i)} className={`h-12 border text-sm tabular-nums transition ${taken(i) ? 'cursor-not-allowed border-soft bg-soft text-muted line-through' : chip(slot === i)}`}>{t}</button>
                  ))}
                </div>
              )}
            </fieldset>
          )}
        </div>

        <aside aria-label={tr('Your booking', 'Votre réservation')} className="h-fit bg-blush p-6 lg:sticky lg:top-24">
          <h2 className="disp text-2xl">{tr('Your booking', 'Votre réservation')}</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted">{tr('Service', 'Service')}</dt><dd className="text-right">{title}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">{drop ? tr('Drop-off', 'Dépôt') : tr('Where', 'Où')}</dt><dd className="text-right">{placeName[place]}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">{drop ? tr('Drop-off day', 'Jour de dépôt') : tr('When', 'Quand')}</dt><dd className="text-right">{drop || slot !== null ? when : tr('Pick a time', 'Choisissez une heure')}</dd></div>
            {drop && <div className="flex justify-between gap-4"><dt className="text-muted">{tr('Ready', 'Prête le')}</dt><dd className="text-right">{dayLabel(readyDate)}</dd></div>}
            <div className="flex justify-between gap-4 border-t border-[#ecc6d8] pt-3"><dt className="text-muted">{tr('Total', 'Total')}</dt><dd className="tabular-nums">{tr('from', 'dès')} {naira(total)}</dd></div>
            {drop ? (
              <div className="flex justify-between gap-4 font-semibold"><dt>{tr('Pay', 'Paiement')}</dt><dd>{tr('When you collect', 'Au retrait')}</dd></div>
            ) : (
              <>
                <div className="flex justify-between gap-4 font-semibold"><dt>{tr('Deposit to pay now', 'Acompte à payer')}</dt><dd className="tabular-nums">{naira(DEPOSIT)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-muted">{tr('Pay on the day', 'À payer le jour même')}</dt><dd className="tabular-nums">{naira(total - DEPOSIT)}</dd></div>
              </>
            )}
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {s.id === 'frontal' || s.id === 'closure'
              ? tr("Bring your own unit, or buy one in our shop and we'll have it ready.", 'Apportez votre perruque, ou achetez-la dans notre boutique et nous la préparons.')
              : s.id === 'making'
                ? tr('Bring your bundles and closure or frontal, or buy them in our shop.', 'Apportez vos mèches et votre closure ou frontal, ou achetez-les dans notre boutique.')
                : tr('Final price depends on length and how much hair there is. We confirm it before we start.', 'Le prix final dépend de la longueur et du volume. Nous le confirmons avant de commencer.')}
          </p>
          <button type="button" disabled={!ready} onClick={() => setDone(true)} className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-40">
            {drop ? tr('Book drop-off', 'Réserver le dépôt') : `${tr('Pay', 'Payer')} ${naira(DEPOSIT)} ${tr('deposit', "d'acompte")}`}
          </button>
          {!ready && <p className="mt-2 text-center text-xs text-muted">{dayOff ? tr('Pick an open day to continue.', 'Choisissez un jour ouvert pour continuer.') : tr('Pick a time to continue.', 'Choisissez une heure pour continuer.')}</p>}
        </aside>
      </div>
    </>
  )
}
