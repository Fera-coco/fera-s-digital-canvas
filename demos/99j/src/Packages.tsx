import {useEffect, useRef, useState} from 'react'
import {Icon, WhatsAppIcon} from './icons'
import {money, tr} from './i18n'

/* "See packages": what a vendor gets with each Fera's Studio package. Prices are the studio's, not the store's. */
const STUDIO_WA = '2290161067468'
const FEATURES: [string, string, boolean][] = [
  ['Your full wig and bundle shop, in your colours', 'Votre boutique complète, à vos couleurs', false],
  ['Length, lace and colour options on every product', 'Options de longueur, lace et couleur sur chaque produit', false],
  ['Bag and checkout with card, transfer and USSD', 'Panier et paiement par carte, virement et Mobile Money', false],
  ['English and French, with prices in naira or CFA', 'Anglais et français, prix en naira ou en CFA', false],
  ['An email for every order, with Paid and Out for delivery buttons', 'Un e-mail par commande, avec boutons Payé et En livraison', false],
  ['Customers track their order on the site', 'Vos clientes suivent leur commande sur le site', false],
  ['Owner dashboard with every order in one place', 'Tableau de bord avec toutes les commandes', true],
  ['Live view: visitors, carts and sales as they happen', 'En direct : visiteurs, paniers et ventes en temps réel', true],
  ['Order and booking notifications on your phone or WhatsApp', 'Notifications de commandes et rendez-vous sur téléphone ou WhatsApp', true],
  ['Add wigs and change prices yourself', 'Ajoutez des perruques et changez les prix vous-même', true],
  ['Sold out switch for each product', 'Bouton épuisé pour chaque produit', true],
  ['Lock the store before a sale, with a countdown', 'Verrouillez la boutique avant les soldes, avec compte à rebours', true],
  ['Add new wigs and change your home page words and colour', "Ajoutez des perruques, changez les textes et la couleur de l'accueil", true],
  ['Salon bookings, home service and wig drop-offs, with a calendar', 'Réservations salon, domicile et dépôts de perruque, avec calendrier', true],
  ['Sales totals for the week and month', 'Chiffre de la semaine et du mois', true],
]

export function Packages({open, onClose}: {open: boolean; onClose: () => void}) {
  const [full, setFull] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
  const msg = encodeURIComponent(tr(`Hi Fera, I saw the 99J demo. I'd like the ${full ? 'Full store' : 'Online store'} package for my business.`, `Bonjour Fera, j'ai vu la démo 99J. Je voudrais la formule ${full ? 'Boutique complète' : 'Boutique en ligne'} pour mon entreprise.`))
  const tab = (on: boolean) => `h-11 text-[0.66rem] uppercase tracking-[0.18em] transition ${on ? 'bg-ink text-white' : 'bg-white text-ink'}`

  return (
    <div className={`fixed inset-0 z-[55] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <button type="button" tabIndex={-1} aria-label={tr('Close packages', 'Fermer les formules')} onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside ref={ref} role="dialog" aria-modal="true" aria-label={tr('Website packages', 'Formules site web')} className={`absolute right-0 top-0 flex h-full w-full max-w-[30rem] flex-col overflow-y-auto bg-white px-6 py-7 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:px-9 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="caps !text-[0.58rem] text-pink">{tr("Website by Fera's Studio", "Site par Fera's Studio")}</p>
            <h2 className="mt-2 font-display text-[2rem] leading-tight">{tr('What you get with each package', 'Ce que comprend chaque formule')}</h2>
          </div>
          <button type="button" data-autofocus tabIndex={open ? 0 : -1} onClick={onClose} aria-label={tr('Close packages', 'Fermer les formules')} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line hover:bg-soft"><Icon name="close" className="h-4 w-4" /></button>
        </div>

        <div role="group" aria-label={tr('Choose a package', 'Choisissez une formule')} className="mt-6 grid grid-cols-2 border border-ink">
          <button type="button" tabIndex={open ? 0 : -1} aria-pressed={!full} onClick={() => setFull(false)} className={tab(!full)}>{tr('Online store', 'Boutique en ligne')}</button>
          <button type="button" tabIndex={open ? 0 : -1} aria-pressed={full} onClick={() => setFull(true)} className={tab(full)}>{tr('Full store', 'Boutique complète')}</button>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-3">
          <p className="whitespace-nowrap font-display text-[2.1rem] tabular-nums">{money(full ? 650000 : 450000)}</p>
          <p className="text-right text-xs text-muted">{full ? tr('This demo shows the Full store', 'Cette démo montre la Boutique complète') : tr('We add and update your products for you', 'Nous ajoutons et mettons à jour vos produits')}</p>
        </div>

        <ul className="mt-5 space-y-2.5 text-[0.9rem] leading-snug">
          {FEATURES.map(([en, fr, fullOnly]) => {
            const yes = !fullOnly || full
            return (
              <li key={en} className={`flex gap-2.5 ${yes ? '' : 'text-muted'}`}>
                {yes ? <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-pink" strokeWidth={2} /> : <Icon name="minus" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />}
                <span><span className="sr-only">{yes ? tr('Included: ', 'Inclus : ') : tr('Not included: ', 'Non inclus : ')}</span>{tr(en, fr)}</span>
              </li>
            )
          })}
        </ul>

        <div className="mt-auto space-y-3 pt-8">
          <a href="#/owner" tabIndex={open ? 0 : -1} onClick={onClose} className="flex h-12 items-center justify-center border border-ink text-[0.66rem] uppercase tracking-[0.18em]">{tr('See the owner side', 'Voir l\'espace gérante')}</a>
          <a href={`https://wa.me/${STUDIO_WA}?text=${msg}`} tabIndex={open ? 0 : -1} target="_blank" rel="noopener" className="flex h-12 items-center justify-center gap-2 bg-ink text-[0.66rem] uppercase tracking-[0.18em] text-white">
            <WhatsAppIcon className="h-4 w-4" />{tr('Ask Fera about this package', 'Demander cette formule à Fera')}
          </a>
        </div>
      </aside>
    </div>
  )
}
