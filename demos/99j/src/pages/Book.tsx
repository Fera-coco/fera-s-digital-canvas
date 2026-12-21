import {useState} from 'react'
import {Icon} from '../icons'
import {DEPOSIT, HOME_SERVICE_FEE, SERVICES} from '../content'
import {IMG, naira} from '../store'
import {getLang, sName, sTime, tr} from '../i18n'
import {iso, nextDays, useShared} from '../demoState'

const TIMES = ['9:00', '10:30', '12:00', '13:30', '15:00', '16:30']
/* A few slots already taken, so the calendar looks like a real week. */
const TAKEN = [[0, 3], [1], [], [4, 5], [2], [0, 1, 2]]

export function BookPage() {
  const {daysOff} = useShared()
  const days = nextDays(6)
  const [svc, setSvc] = useState(0)
  const [home, setHome] = useState(false)
  const [day, setDay] = useState(() => Math.max(0, days.findIndex((d) => !daysOff.includes(iso(d)))))
  const [slot, setSlot] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const s = SERVICES[svc]
  const locale = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const dayOff = daysOff.includes(iso(days[day]))
  const taken = (i: number) => dayOff || TAKEN[day].includes(i)
  const total = s.price + (home ? HOME_SERVICE_FEE : 0)
  const when = days[day].toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'}) + (slot !== null ? `, ${TIMES[slot]}` : '')
  const ready = slot !== null && !taken(slot)
  const chip = (on: boolean) => (on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink')

  if (done)
    return (
      <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-blush text-pink"><Icon name="check" className="h-7 w-7" strokeWidth={1.8} /></span>
        <h1 className="disp mt-6 text-[2rem] sm:text-5xl">{tr("You're booked", 'Rendez-vous confirmé')}</h1>
        <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{sName(s)}, {when}. {tr("We've sent the details to your WhatsApp and we'll remind you the day before.", 'Les détails sont envoyés sur votre WhatsApp, et nous vous rappelons la veille.')}</p>
        <p className="mt-3 text-xs text-muted">{tr('Demo booking. Nothing was charged.', 'Réservation de démonstration. Rien n\'a été débité.')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => { setDone(false); setSlot(null) }} className="btn-line">{tr('Book another', 'Réserver un autre')}</button>
          <a href="#/shop" className="btn-line bg-ink text-white">{tr('Shop hair', 'Voir la boutique')}</a>
        </div>
      </section>
    )

  return (
    <>
      <section className="border-b border-line px-4 py-12 text-center sm:py-16">
        <p className="caps text-pink">{tr('At the salon or home service', 'Au salon ou à domicile')}</p>
        <h1 className="disp mt-2 text-[2rem] sm:text-5xl">{tr('Book an appointment', 'Prendre rendez-vous')}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">{tr('A deposit holds your slot. You pay the rest on the day.', 'Un acompte confirme votre place. Le reste se paie le jour même.')}</p>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[1fr_22rem] lg:py-14">
        <div className="min-w-0 space-y-10">
          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">1 · {tr('Choose a service', 'Choisissez un service')}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SERVICES.map((x, i) => (
                <label key={x.id} className={`group cursor-pointer overflow-hidden border transition ${svc === i ? 'border-ink ring-1 ring-ink' : 'border-line hover:border-ink'}`}>
                  <input type="radio" name="service" className="sr-only" checked={svc === i} onChange={() => setSvc(i)} />
                  <img src={IMG(x.img)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <span className="block p-3">
                    <span className="block text-[0.9rem] leading-snug">{sName(x)}</span>
                    <span className="mt-1 block text-xs text-muted">{tr('from', 'dès')} {naira(x.price)} · {sTime(x)}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">2 · {tr('Where', 'Où')}</legend>
            <div className="flex flex-wrap gap-3">
              <button type="button" aria-pressed={!home} onClick={() => setHome(false)} className={`h-12 border px-5 text-sm transition ${chip(!home)}`}>{tr('At the salon, Lekki', 'Au salon, Lekki')}</button>
              <button type="button" aria-pressed={home} onClick={() => setHome(true)} className={`h-12 border px-5 text-sm transition ${chip(home)}`}>{tr('Home service', 'À domicile')} + {naira(HOME_SERVICE_FEE)}</button>
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">3 · {tr('Pick a day', 'Choisissez un jour')}</legend>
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

          <fieldset className="min-w-0">
            <legend className="caps mb-4 text-muted">4 · {tr('Pick a time', 'Choisissez une heure')}</legend>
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
        </div>

        <aside aria-label={tr('Your booking', 'Votre réservation')} className="h-fit bg-blush p-6 lg:sticky lg:top-24">
          <h2 className="disp text-2xl">{tr('Your booking', 'Votre réservation')}</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted">{tr('Service', 'Service')}</dt><dd className="text-right">{sName(s)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">{tr('Where', 'Où')}</dt><dd>{home ? tr('Home service', 'À domicile') : tr('Salon, Lekki', 'Salon, Lekki')}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">{tr('When', 'Quand')}</dt><dd className="text-right">{slot !== null ? when : tr('Pick a time', 'Choisissez une heure')}</dd></div>
            <div className="flex justify-between gap-4 border-t border-[#ecc6d8] pt-3"><dt className="text-muted">{tr('Total', 'Total')}</dt><dd className="tabular-nums">{naira(total)}</dd></div>
            <div className="flex justify-between gap-4 font-semibold"><dt>{tr('Deposit to pay now', 'Acompte à payer')}</dt><dd className="tabular-nums">{naira(DEPOSIT)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">{tr('Pay on the day', 'À payer le jour même')}</dt><dd className="tabular-nums">{naira(total - DEPOSIT)}</dd></div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">{tr("Bring your own bundles for an install, or buy them in our shop and we'll have them ready.", 'Apportez vos mèches pour la pose, ou achetez-les dans notre boutique et nous les préparons.')}</p>
          <button type="button" disabled={!ready} onClick={() => setDone(true)} className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-40">
            {tr('Pay', 'Payer')} {naira(DEPOSIT)} {tr('deposit', "d'acompte")}
          </button>
          {!ready && <p className="mt-2 text-center text-xs text-muted">{tr('Pick a time to continue.', 'Choisissez une heure pour continuer.')}</p>}
        </aside>
      </div>
    </>
  )
}
