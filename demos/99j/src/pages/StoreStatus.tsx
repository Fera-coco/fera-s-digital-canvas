import {useMemo} from 'react'
import {Icon} from '../icons'
import {getLang, tr} from '../i18n'
import {setLock, useShared} from '../demoState'

/* Owner control: lock the store before a sale, set when it opens, and the early-access password. */
const toLocalInput = (iso: string) => {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function StoreStatus() {
  const {lock} = useShared()
  const local = useMemo(() => toLocalInput(lock.opensAt), [lock.opensAt])
  const field = 'mt-2 h-12 w-full border border-line px-4 text-sm outline-none focus:border-ink'
  const fr = getLang() === 'fr'
  return (
    <div className="max-w-2xl space-y-7">
      <div><p className="caps !text-[0.6rem] text-pink">{tr('Your shop', 'Votre boutique')}</p><h1 className="disp mt-1.5 text-[1.9rem] sm:text-[2.6rem]">{tr('Store status', 'Statut de la boutique')}</h1></div>

      <div className={`flex flex-wrap items-center justify-between gap-4 border p-5 ${lock.on ? 'border-pink bg-blush' : 'border-line'}`}>
        <div className="flex items-center gap-3">
          <span className={`grid h-11 w-11 place-items-center rounded-full ${lock.on ? 'bg-ink text-white' : 'bg-soft'}`}><Icon name={lock.on ? 'shield' : 'globe'} className="h-5 w-5" strokeWidth={1.5} /></span>
          <div>
            <p className="font-medium">{lock.on ? tr('Your store is locked', 'Votre boutique est verrouillée') : tr('Your store is open', 'Votre boutique est ouverte')}</p>
            <p className="text-sm text-muted">{lock.on ? tr('Customers see the countdown page. Only people with the password can shop.', "Les clientes voient le compte à rebours. Seules celles qui ont le mot de passe peuvent acheter.") : tr('Anyone can browse and buy.', "Tout le monde peut visiter et acheter.")}</p>
          </div>
        </div>
        <button type="button" role="switch" aria-checked={lock.on} onClick={() => setLock({on: !lock.on})} className={`h-11 px-5 text-[0.62rem] uppercase tracking-[0.16em] ${lock.on ? 'bg-ink text-white' : 'border border-ink hover:bg-ink hover:text-white'}`}>
          {lock.on ? tr('Unlock store', 'Déverrouiller') : tr('Lock store', 'Verrouiller')}
        </button>
      </div>

      <div className="space-y-5">
        <label className="block text-sm">{tr('Sale headline', 'Titre des soldes')}
          <input className={field} value={fr ? lock.headlineFr : lock.headline} onChange={(e) => setLock(fr ? {headlineFr: e.target.value} : {headline: e.target.value})} />
        </label>
        <label className="block text-sm">{tr('Store opens on', 'Ouverture le')}
          <input type="datetime-local" className={field} value={local} onChange={(e) => e.target.value && setLock({opensAt: new Date(e.target.value).toISOString()})} />
        </label>
        <label className="block text-sm">{tr('Early-access password', "Mot de passe d'accès anticipé")}
          <input className={field} value={lock.password} onChange={(e) => setLock({password: e.target.value})} />
          <span className="mt-1.5 block text-xs text-muted">{tr('Send it to your VIP customers on WhatsApp so they can shop before everyone else.', 'Envoyez-le à vos meilleures clientes sur WhatsApp pour qu\'elles achètent avant tout le monde.')}</span>
        </label>
      </div>

      <a href="#/" className="inline-flex h-11 items-center border border-ink px-5 text-[0.62rem] uppercase tracking-[0.16em] hover:bg-ink hover:text-white">{tr('See what customers see', 'Voir ce que voient les clientes')}</a>
    </div>
  )
}
