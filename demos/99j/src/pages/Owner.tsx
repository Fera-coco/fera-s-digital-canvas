import {useState, type ReactNode} from 'react'
import {Icon} from '../icons'
import {PRODUCTS} from '../content'
import {IMG, naira} from '../store'
import {getLang, pDetail, pName, tr} from '../i18n'
import {iso, nextDays, resetDemo, setOrderStatus, toggleDayOff, toggleSoldOut, useShared} from '../demoState'
import {AddWig, AddedList} from './AddWig'
import {Appearance} from './Appearance'
import {LangSwitch} from '../App'
import {LiveView} from './LiveView'
import {StoreStatus} from './StoreStatus'
import {Notifications} from './Notifications'

/* Owner dashboard preview. Everything here is sample data that lives in this browser only. */
type Tab = 'live' | 'orders' | 'appointments' | 'stock' | 'add' | 'look' | 'status' | 'notify'
type Order = {id: string; name: string; phone: string; item: string; amount: number; where: string; whereFr: string; img: string; status: number}

const ORDERS: Order[] = [
  {id: '99J-1048', name: 'Zainab Bello', phone: '0803 *** 1120', item: 'curtain-bang-unit', amount: 210000, where: 'Lekki, same day', whereFr: 'Lekki, le jour même', img: 'bang-bw', status: 0},
  {id: '99J-1047', name: 'Tolu Ajayi', phone: '0812 *** 4471', item: 'sleek-bob', amount: 110000, where: 'Abuja, 2 to 4 days', whereFr: 'Abuja, 2 à 4 jours', img: 'sleek-bob', status: 1},
  {id: '99J-1046', name: 'Blessing Udoh', phone: '0706 *** 9032', item: 'chocolate-body-wave', amount: 285000, where: 'Yaba, same day', whereFr: 'Yaba, le jour même', img: 'choc-bw', status: 2},
  {id: '99J-1045', name: 'Amina Yusuf', phone: '0909 *** 5567', item: 'deep-wave-bundle', amount: 174000, where: 'Ikeja, same day', whereFr: 'Ikeja, le jour même', img: 'deep-wave-bundle', status: 3},
  {id: '99J-1044', name: 'Chioma Eze', phone: '0817 *** 2210', item: 'wrap-ponytail', amount: 65000, where: 'Port Harcourt, 2 to 4 days', whereFr: 'Port Harcourt, 2 à 4 jours', img: 'pt-wrap', status: 0},
  {id: '99J-1043', name: 'Funmi Adebayo', phone: '0802 *** 7765', item: 'ruby-body-wave', amount: 240000, where: 'Ajah, same day', whereFr: 'Ajah, le jour même', img: 'ruby-bw', status: 3},
]

type Appt = {id: string; day: number; time: string; name: string; phone: string; service: [string, string]; where: [string, string]}
const APPTS: Appt[] = [
  {id: 'a1', day: 0, time: '9:00', name: 'Hauwa Musa', phone: '0810 *** 2284', service: ['Frontal install', 'Pose de frontal'], where: ['Salon, Lekki', 'Salon, Lekki']},
  {id: 'a2', day: 0, time: '13:30', name: 'Ngozi Okeke', phone: '0803 *** 3309', service: ['Colouring, honey blonde, natural hair', 'Coloration blond miel, cheveux naturels'], where: ['Salon, Lekki', 'Salon, Lekki']},
  {id: 'a3', day: 0, time: 'Drop-off', name: 'Kemi Adeyemi', phone: '0909 *** 7788', service: ['Wig revamp', 'Remise à neuf'], where: ['Dispatch rider', 'Coursier']},
  {id: 'a4', day: 1, time: '10:30', name: 'Aisha Lawal', phone: '0816 *** 4410', service: ['Knotless braids', 'Tresses sans nœuds'], where: ['Salon, Lekki', 'Salon, Lekki']},
  {id: 'a5', day: 3, time: '15:00', name: 'Grace Edet', phone: '0705 *** 6612', service: ['Closure install', 'Pose de closure'], where: ['Home, Ikoyi', 'Domicile, Ikoyi']},
  {id: 'a7', day: 2, time: 'Drop-off', name: 'Zara Ibrahim', phone: '0814 *** 3376', service: ['Colouring, ruby red wig', 'Coloration perruque rouge rubis'], where: ['At the salon', 'Au salon']},
  {id: 'a6', day: 3, time: 'Drop-off', name: 'Bisi Ogun', phone: '0813 *** 9021', service: ['Wig making from bundles', 'Confection avec mèches'], where: ['At the salon', 'Au salon']},
]

export function OwnerPage({onPackages, packages}: {onPackages: () => void; packages: ReactNode}) {
  const [tab, setTab] = useState<Tab>('live')
  const {lock} = useShared()
  const NAV: [Tab, string, string][] = [
    ['live', 'globe', tr('Live view', 'En direct')],
    ['orders', 'bag', tr('Orders', 'Commandes')],
    ['appointments', 'calendar', tr('Appointments', 'Rendez-vous')],
    ['stock', 'tag', tr('Wigs & stock', 'Perruques et stock')],
    ['add', 'plus', tr('Add a wig', 'Ajouter une perruque')],
    ['look', 'pen', tr('Appearance', 'Apparence')],
    ['status', 'shield', tr('Store status', 'Statut boutique')],
    ['notify', 'bell', tr('Notifications', 'Notifications')],
  ]
  return (
    <div className="min-h-svh bg-white">
      <p className="caps bg-ink px-4 py-2.5 text-center !text-[0.58rem] text-white">{tr('Owner view · demo · these orders and bookings are not real', 'Espace gérante · démo · ces commandes et réservations sont fictives')}</p>
      {lock.on && <button type="button" onClick={() => setTab('status')} className="block w-full bg-pink px-4 py-2.5 text-center text-xs text-white">{tr('Your store is locked. Customers see the countdown page. Manage', 'Votre boutique est verrouillée. Les clientes voient le compte à rebours. Gérer')} →</button>}
      <div className="flex flex-col lg:flex-row">
        <aside className="border-b border-line lg:min-h-[calc(100svh-2.25rem)] lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between px-5 py-4 lg:block lg:px-6 lg:py-7">
            <a href="#/" className="disp pl-[0.2em] text-[1.7rem] tracking-[0.25em]">99J</a>
            <div className="lg:mt-5"><LangSwitch /></div>
          </div>
          <nav aria-label={tr('Dashboard', 'Tableau de bord')} className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-4">
            <a href="#/" className="flex h-11 shrink-0 items-center gap-3 rounded px-3 text-sm hover:bg-soft"><Icon name="home" className="h-4 w-4" strokeWidth={1.5} />{tr('Home', 'Accueil')}</a>
            {NAV.map(([k, ic, l]) => (
              <button key={k} type="button" aria-current={tab === k ? 'page' : undefined} onClick={() => setTab(k)} className={`flex h-11 shrink-0 items-center gap-3 rounded px-3 text-left text-sm transition ${tab === k ? 'bg-blush font-medium' : 'hover:bg-soft'}`}><Icon name={ic} className="h-4 w-4" strokeWidth={1.5} />{l}</button>
            ))}
            <button type="button" onClick={onPackages} className="flex h-11 shrink-0 items-center gap-3 rounded px-3 text-left text-sm hover:bg-soft"><Icon name="layout" className="h-4 w-4" strokeWidth={1.5} />{tr('See packages', 'Voir les formules')}</button>
          </nav>
          <div className="hidden px-6 pb-8 pt-4 lg:block">
            <a href="#/" className="flex h-11 items-center justify-center bg-ink text-[0.62rem] uppercase tracking-[0.16em] text-white">{tr('See your changes', 'Voir vos changements')}</a>
            <button type="button" onClick={() => confirm(tr('Put the demo back the way it was?', 'Remettre la démo comme au départ ?')) && resetDemo()} className="mt-2 flex h-11 w-full items-center justify-center border border-line text-[0.62rem] uppercase tracking-[0.16em] hover:border-ink">{tr('Reset demo', 'Réinitialiser')}</button>
            <p className="mt-3 text-xs leading-relaxed text-muted">{tr('Try anything. Your changes only show on this device, so nobody else sees them.', "Essayez tout. Vos changements ne s'affichent que sur cet appareil, personne d'autre ne les voit.")}</p>
          </div>
        </aside>
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
          {tab === 'live' && <LiveView />}
          {tab === 'orders' && <Orders />}
          {tab === 'appointments' && <Appointments />}
          {tab === 'stock' && <Stock />}
          {tab === 'add' && <AddWig done={() => setTab('stock')} />}
          {tab === 'look' && <Appearance />}
          {tab === 'status' && <StoreStatus />}
          {tab === 'notify' && <Notifications />}
        </main>
      </div>
      <div className="sticky bottom-0 z-20 flex gap-2 border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
        <a href="#/" className="flex h-11 flex-1 items-center justify-center bg-ink text-[0.6rem] uppercase tracking-[0.14em] text-white">{tr('See your changes', 'Voir vos changements')}</a>
        <button type="button" onClick={() => confirm(tr('Put the demo back the way it was?', 'Remettre la démo comme au départ ?')) && resetDemo()} className="h-11 border border-line px-4 text-[0.6rem] uppercase tracking-[0.14em]">{tr('Reset', 'Réinitialiser')}</button>
      </div>
      {packages}
    </div>
  )
}

const STEPS: [string, string, string][] = [
  ['New', 'Nouvelle', 'bg-blush text-[#8f2457]'],
  ['Confirmed', 'Confirmée', 'bg-soft text-ink'],
  ['Sent out', 'Expédiée', 'bg-ink text-white'],
  ['Delivered', 'Livrée', 'border border-[#3d6b4a] text-[#2f5a3c]'],
]
const NEXT: [string, string][] = [['Confirm order', 'Confirmer'], ['Mark sent out', 'Marquer expédiée'], ['Mark delivered', 'Marquer livrée']]

function Head({kicker, title, children}: {kicker: string; title: string; children?: ReactNode}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="caps !text-[0.6rem] text-pink">{kicker}</p><h1 className="disp mt-1.5 text-[1.9rem] sm:text-[2.6rem]">{title}</h1></div>
      {children}
    </div>
  )
}

function Orders() {
  const {orderStatus} = useShared()
  const [show, setShow] = useState(-1)
  const orders = ORDERS.map((o) => ({...o, status: orderStatus[o.id] ?? o.status}))
  const paid = orders.filter((o) => o.status > 0).reduce((s, o) => s + o.amount, 0) + 1840000
  const stats: [string, string, boolean][] = [
    [tr('Paid this week', 'Payé cette semaine'), naira(paid), false],
    [tr('Orders this week', 'Commandes cette semaine'), String(orders.length + 9), false],
    [tr('New, to confirm', 'Nouvelles, à confirmer'), String(orders.filter((o) => o.status === 0).length), true],
    [tr('Sent out', 'Expédiées'), String(orders.filter((o) => o.status === 2).length), false],
  ]
  return (
    <div className="space-y-8">
      <Head kicker={new Date().toLocaleDateString(getLang() === 'fr' ? 'fr-FR' : 'en-GB', {weekday: 'long', day: 'numeric', month: 'long'})} title={tr('Orders', 'Commandes')} />
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([l, v, hi]) => (
          <li key={l} className={`border p-4 sm:p-5 ${hi ? 'border-[#f0c4d8] bg-blush' : 'border-line'}`}>
            <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted">{l}</p>
            <p className="mt-2 font-display text-[1.7rem] tabular-nums sm:text-3xl">{v}</p>
          </li>
        ))}
      </ul>
      <div>
        <div role="tablist" aria-label={tr('Filter orders', 'Filtrer les commandes')} className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {[[-1, tr('All', 'Toutes')] as const, ...STEPS.map((x, i) => [i, tr(x[0], x[1])] as const)].map(([n, l]) => (
            <button key={n} type="button" role="tab" aria-selected={show === n} onClick={() => setShow(n)} className={`h-10 shrink-0 rounded-full border px-4 text-xs ${show === n ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>
              {l} <span className="tabular-nums opacity-70">{n === -1 ? orders.length : orders.filter((o) => o.status === n).length}</span>
            </button>
          ))}
        </div>
        <p className="mb-3 text-sm text-muted">{tr('Move each order along as you go. The customer gets a WhatsApp update and sees it on Track order.', 'Faites avancer chaque commande. La cliente reçoit un message WhatsApp et la suit dans Suivre ma commande.')}</p>
        <ul className="divide-y divide-line border border-line">
          {orders.filter((o) => show === -1 || o.status === show).length === 0 && <li className="p-6 text-sm text-muted">{tr('No orders here right now.', 'Aucune commande ici pour le moment.')}</li>}
          {orders.filter((o) => show === -1 || o.status === show).map((o) => {
            const p = PRODUCTS.find((x) => x.id === o.item)
            if (!p) return null
            return (
              <li key={o.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
                <img src={IMG(o.img)} alt="" className="h-14 w-12 shrink-0 object-cover" />
                <div className="min-w-[9rem] flex-1">
                  <p className="text-sm font-medium">{o.name} <span className="font-normal text-muted">· #{o.id}</span></p>
                  <p className="text-[0.8rem] text-muted">{pName(p)}</p>
                </div>
                <p className="w-28 text-sm tabular-nums">{naira(o.amount)}</p>
                <p className="hidden w-44 text-[0.8rem] text-muted md:block">{tr(o.where, o.whereFr)}</p>
                <span className={`rounded-full px-3 py-1 text-xs ${STEPS[o.status][2]}`}>{tr(STEPS[o.status][0], STEPS[o.status][1])}</span>
                <div className="ml-auto">
                  {o.status < 3 ? (
                    <button type="button" onClick={() => setOrderStatus(o.id, o.status + 1)} className="h-10 border border-ink px-3.5 text-[0.62rem] uppercase tracking-[0.14em] hover:bg-ink hover:text-white">{tr(...NEXT[o.status])}</button>
                  ) : (
                    <span className="text-xs text-muted">{tr('All done', 'Terminée')}</span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function Appointments() {
  const {daysOff} = useShared()
  const [week, setWeek] = useState(0)
  const days = nextDays(6, week * 7)
  const [day, setDay] = useState(0)
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({a2: true, a4: true})
  const [reminded, setReminded] = useState<Record<string, boolean>>({})
  const locale = getLang() === 'fr' ? 'fr-FR' : 'en-GB'
  const key = iso(days[day])
  const off = daysOff.includes(key)
  const list = week === 0 ? APPTS.filter((a) => a.day === day) : []
  const count = (i: number) => (daysOff.includes(iso(days[i])) ? tr('Day off', 'Fermé') : (n => tr(`${n} booking${n === 1 ? '' : 's'}`, `${n} rendez-vous`))(week === 0 ? APPTS.filter((a) => a.day === i).length : 0))
  return (
    <div className="space-y-7">
      <Head kicker={week === 0 ? tr('This week', 'Cette semaine') : `${days[0].toLocaleDateString(locale, {day: 'numeric', month: 'short'})} ${tr('to', 'au')} ${days[5].toLocaleDateString(locale, {day: 'numeric', month: 'short'})}`} title={tr('Appointments', 'Rendez-vous')}>
        <div className="flex gap-2">
          <button type="button" disabled={week === 0} onClick={() => { setWeek(week - 1); setDay(0) }} aria-label={tr('Previous week', 'Semaine précédente')} className="grid h-11 w-11 place-items-center border border-line hover:border-ink disabled:opacity-30"><Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={1.5} /></button>
          <button type="button" disabled={week >= 12} onClick={() => { setWeek(week + 1); setDay(0) }} aria-label={tr('Next week', 'Semaine suivante')} className="grid h-11 w-11 place-items-center border border-line hover:border-ink disabled:opacity-30"><Icon name="arrow" className="h-4 w-4" strokeWidth={1.5} /></button>
        </div>
        <button type="button" onClick={() => toggleDayOff(key)} className="h-11 border border-ink px-4 text-[0.62rem] uppercase tracking-[0.14em] hover:bg-ink hover:text-white">{off ? tr('Open this day again', 'Rouvrir ce jour') : tr('Block this day off', 'Fermer ce jour')}</button>
      </Head>
      <div className="-mx-4 flex gap-2.5 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-6 sm:px-0">
        {days.map((d, i) => (
          <button key={iso(d)} type="button" aria-pressed={day === i} onClick={() => setDay(i)} className={`flex h-[4.6rem] min-w-[7rem] shrink-0 flex-col items-start justify-center border px-4 text-left transition ${day === i ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>
            <span className="text-[0.66rem] uppercase tracking-[0.12em]">{d.toLocaleDateString(locale, {weekday: 'short', day: 'numeric'})}</span>
            <span className="mt-1 text-sm">{count(i)}</span>
          </button>
        ))}
      </div>
      {off ? (
        <p className="border border-dashed border-pink bg-blush p-6 text-sm text-[#8f2457]">{tr("This day is blocked off. Customers can't book it on the site.", 'Ce jour est fermé. Les clientes ne peuvent pas le réserver sur le site.')}</p>
      ) : list.length === 0 ? (
        <p className="border border-line p-6 text-sm text-muted">{tr('No bookings yet. This day is open on the site.', 'Aucun rendez-vous. Ce jour est ouvert sur le site.')}</p>
      ) : (
        <ul className="divide-y divide-line border border-line">
          {list.map((a) => {
            const c = confirmed[a.id]
            return (
              <li key={a.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
                <p className={`w-16 tabular-nums ${a.time === 'Drop-off' ? 'text-[0.66rem] uppercase tracking-[0.12em] text-pink' : 'font-display text-2xl'}`}>{a.time === 'Drop-off' ? tr('Drop-off', 'Dépôt') : a.time}</p>
                <div className="min-w-[9rem] flex-1"><p className="text-sm font-medium">{a.name}</p><p className="text-[0.8rem] text-muted">{a.phone}</p></div>
                <p className="w-40 text-sm">{tr(...a.service)}</p>
                <p className="hidden w-32 text-[0.8rem] text-muted md:block">{tr(...a.where)}</p>
                <span className={`rounded-full px-3 py-1 text-xs ${c ? 'bg-ink text-white' : 'bg-blush text-[#8f2457]'}`}>{a.time === 'Drop-off' ? (c ? tr('Received · pay on collection', 'Reçue · paiement au retrait') : tr('Coming in · pay on collection', 'Attendue · paiement au retrait')) : c ? tr('Confirmed · deposit paid', 'Confirmé · acompte payé') : tr('New · deposit paid', 'Nouveau · acompte payé')}</span>
                <div className="ml-auto flex gap-2">
                  {!c && <button type="button" onClick={() => setConfirmed({...confirmed, [a.id]: true})} className="h-10 bg-ink px-3.5 text-[0.62rem] uppercase tracking-[0.14em] text-white">{a.time === 'Drop-off' ? tr('Mark received', 'Marquer reçue') : tr('Confirm', 'Confirmer')}</button>}
                  {(a.time !== 'Drop-off' || c) && <button type="button" onClick={() => setReminded({...reminded, [a.id]: true})} className="h-10 border border-ink px-3.5 text-[0.62rem] uppercase tracking-[0.14em] hover:bg-ink hover:text-white">{a.time === 'Drop-off' ? (reminded[a.id] ? tr('Told her it is ready', 'Cliente prévenue') : tr("Tell her it's ready", 'Prévenir : prête')) : reminded[a.id] ? tr('Reminder sent', 'Rappel envoyé') : tr('Send reminder', 'Envoyer un rappel')}</button>}
                </div>
              </li>
            )
          })}
        </ul>
      )}
      <p className="text-[0.8rem] text-muted">{tr('Salon and home bookings come with a deposit. Wig drop-offs pay on collection. Blocked days disappear from the booking page straight away.', 'Les rendez-vous au salon et à domicile sont confirmés par un acompte. Les dépôts de perruque se paient au retrait. Les jours fermés disparaissent tout de suite de la page de réservation.')}</p>
    </div>
  )
}

function Stock() {
  const {soldOut} = useShared()
  return (
    <div className="space-y-7">
      <Head kicker={tr('Your shop', 'Votre boutique')} title={tr('Wigs & stock', 'Perruques et stock')}>
        <div className="flex gap-2">
          <a href="#/shop" className="h-11 border border-ink px-4 text-[0.62rem] uppercase leading-[2.75rem] tracking-[0.14em] hover:bg-ink hover:text-white">{tr('View the shop', 'Voir la boutique')}</a>
        </div>
      </Head>
      <AddedList />
      <p className="text-sm text-muted">{tr('Switch one off and it shows Sold out on the shop straight away.', 'Désactivez un produit et il s\'affiche Épuisé dans la boutique tout de suite.')}</p>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {PRODUCTS.map((p) => {
          const out = soldOut.includes(p.id)
          return (
            <li key={p.id} className="flex items-center gap-3.5 border border-line p-3">
              <img src={IMG(p.img)} alt="" className={`h-16 w-14 shrink-0 object-cover ${out ? 'opacity-50 grayscale' : ''}`} />
              <div className="min-w-0 flex-1"><p className="truncate text-sm">{pName(p)}</p><p className="truncate text-xs text-muted">{naira(p.price)} · {pDetail(p)}</p></div>
              <button type="button" role="switch" aria-checked={!out} aria-label={`${pName(p)}: ${out ? tr('sold out', 'épuisé') : tr('in stock', 'en stock')}`} onClick={() => toggleSoldOut(p.id)} className={`h-10 min-w-[6.4rem] shrink-0 border px-3 text-[0.6rem] uppercase tracking-[0.14em] ${out ? 'border-pink text-[#8f2457]' : 'border-ink bg-ink text-white'}`}>{out ? tr('Sold out', 'Épuisé') : tr('In stock', 'En stock')}</button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
