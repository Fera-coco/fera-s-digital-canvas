import {useEffect, useState} from 'react'
import {Icon} from '../icons'
import {IMG, naira} from '../store'
import {tr} from '../i18n'

/* Notification settings (demo): what the owner gets told about, and where.
   The test button shows a real phone/browser notification where the device allows it. */
type Prefs = Record<string, boolean>
const KEY = 'demo-notify-99j'
const EVENTS: [string, string, string, string][] = [
  ['order', 'New order', 'Nouvelle commande', 'Order #99J-1049 · {m}, 1 item from the online store'],
  ['paid', 'Payment confirmed', 'Paiement confirmé', 'Zainab Bello paid {m} for order #99J-1048'],
  ['booking', 'New booking', 'Nouveau rendez-vous', 'Frontal install booked for Saturday at 10:30, deposit paid'],
  ['soldout', 'Running low or sold out', 'Stock bas ou épuisé', 'Ruby red body wave has 1 left'],
  ['summary', 'Daily sales summary at 9pm', 'Résumé des ventes à 21 h', 'Today: 4 orders, {m} in sales'],
]
const CHANNELS: [string, string, string][] = [
  ['push', 'Phone notification', 'Notification sur le téléphone'],
  ['whatsapp', 'WhatsApp message', 'Message WhatsApp'],
  ['email', 'Email', 'E-mail'],
]
const defaults: Prefs = {order: true, paid: true, booking: true, soldout: true, summary: false, push: true, whatsapp: true, email: false}

export function Notifications() {
  const [prefs, setPrefs] = useState<Prefs>(() => {
    try {
      return {...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}')}
    } catch {
      return defaults
    }
  })
  const [preview, setPreview] = useState(false)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs))
    } catch {
      /* storage unavailable */
    }
  }, [prefs])
  const flip = (k: string) => setPrefs({...prefs, [k]: !prefs[k]})
  const body = EVENTS[0][3].replace('{m}', naira(210000))

  const test = async () => {
    setPreview(true)
    setTimeout(() => setPreview(false), 6000)
    try {
      if ('Notification' in window) {
        const ok = Notification.permission === 'granted' || (await Notification.requestPermission()) === 'granted'
        if (ok) new Notification('99J · ' + tr('New order', 'Nouvelle commande'), {body, icon: IMG('hero-brown-m')})
      }
    } catch {
      /* not supported on this device: the on-page preview still shows */
    }
  }

  const row = 'flex items-center justify-between gap-4 py-3.5'
  const sw = (on: boolean) => `relative h-7 w-12 shrink-0 rounded-full transition ${on ? 'bg-ink' : 'bg-line'}`
  const knob = (on: boolean) => `absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-6' : 'left-1'}`

  return (
    <div className="max-w-2xl space-y-8">
      <div><p className="caps !text-[0.6rem] text-pink">{tr('Settings', 'Réglages')}</p><h1 className="disp mt-1.5 text-[1.9rem] sm:text-[2.6rem]">{tr('Notifications', 'Notifications')}</h1></div>

      <section>
        <h2 className="text-sm font-semibold">{tr('Tell me about', 'Me prévenir pour')}</h2>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {EVENTS.map(([k, en, fr, ex]) => (
            <li key={k} className={row}>
              <div><p className="text-sm">{tr(en, fr)}</p><p className="mt-0.5 text-xs text-muted">{ex.replace('{m}', naira(k === 'summary' ? 690000 : 210000))}</p></div>
              <button type="button" role="switch" aria-checked={!!prefs[k]} aria-label={tr(en, fr)} onClick={() => flip(k)} className={sw(!!prefs[k])}><span className={knob(!!prefs[k])} /></button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-sm font-semibold">{tr('Send them to', 'Les envoyer par')}</h2>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {CHANNELS.map(([k, en, fr]) => (
            <li key={k} className={row}>
              <p className="text-sm">{tr(en, fr)}</p>
              <button type="button" role="switch" aria-checked={!!prefs[k]} aria-label={tr(en, fr)} onClick={() => flip(k)} className={sw(!!prefs[k])}><span className={knob(!!prefs[k])} /></button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-muted">{tr('Phone notifications work once you add the store to your home screen. WhatsApp messages go to the number on your account.', "Les notifications sur le téléphone fonctionnent après avoir ajouté la boutique à l'écran d'accueil. Les messages WhatsApp vont au numéro du compte.")}</p>
      </section>

      <button type="button" onClick={test} className="inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.62rem] uppercase tracking-[0.16em] text-white"><Icon name="bell" className="h-4 w-4" strokeWidth={1.6} />{tr('Send me a test notification', "M'envoyer une notification test")}</button>

      <div aria-live="polite">
        {preview && (
          <div className="fixed left-1/2 top-4 z-[60] flex w-[min(92vw,26rem)] -translate-x-1/2 items-start gap-3 rounded-2xl bg-white/95 p-3.5 shadow-2xl ring-1 ring-black/5 backdrop-blur">
            <img src={IMG('hero-brown-m')} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="flex justify-between text-sm font-semibold"><span>99J · {tr('New order', 'Nouvelle commande')}</span><span className="text-xs font-normal text-muted">{tr('now', 'maintenant')}</span></p>
              <p className="mt-0.5 text-sm text-muted">{body}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
