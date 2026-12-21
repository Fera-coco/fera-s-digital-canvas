import {Icon, Stars} from '../icons'
import {PRODUCTS, SERVICES} from '../content'
import {IMG, naira, studioLink} from '../store'
import {sName, tr} from '../i18n'
import {Tile} from './Shop'
import type {StoreKit} from '../App'
import {lookText} from '../look'
import {useShared} from '../demoState'

export function HomePage({kit}: {kit: StoreKit}) {
  useShared()
  const best = PRODUCTS.filter((p) => p.tag).slice(0, 4)
  const paths = [
    ['#/shop/wigs', 'wig-mannequin', tr('Wigs', 'Perruques'), tr('Ready to wear, on in minutes.', 'Prêtes à porter, posées en quelques minutes.'), 'object-[center_20%]'],
    ['#/shop/extensions', 'bundle-rack', tr('Extensions & bundles', 'Extensions et mèches'), tr('Raw bundles, clip-ins and tips.', 'Mèches brutes, clip-in et kératine.'), ''],
    ['#/book', 'salon-wash', tr('Salon services', 'Services au salon'), tr('Installs, revamps and colouring.', 'Pose, remise à neuf et coloration.'), 'object-[center_30%]'],
  ] as const

  return (
    <>
      <section className="relative h-[44rem] max-h-[calc(100svh-6rem)] min-h-[36rem] overflow-hidden bg-[#2a1a12] sm:h-[44rem] lg:h-[calc(100svh-6.25rem)] lg:max-h-[52rem] lg:min-h-[36rem]">
        <picture>
          <source media="(min-width: 1024px)" srcSet={IMG('hero-brown')} />
          <img src={IMG('hero-brown-m')} alt={tr('Two models, one in a long jet black body wave wig and one in a honey blonde straight wig', 'Deux modèles, l\'une en perruque body wave noir de jais, l\'autre en perruque lisse blond miel')} className="zoom absolute inset-0 h-full w-full object-cover object-[center_20%] lg:object-[center_30%]" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/70 lg:bg-gradient-to-r lg:from-transparent lg:from-45% lg:to-[#140a05]/40" />
        <div className="rise absolute inset-x-0 bottom-20 px-4 text-center text-white sm:bottom-14 lg:inset-y-0 lg:left-auto lg:right-[3%] lg:flex lg:w-[32rem] lg:flex-col lg:items-center lg:justify-center">
          <p className="caps !text-[0.6rem]">{lookText('kicker', tr('Raw hair, HD lace', 'Cheveux bruts, lace HD'))}</p>
          <h1 className="disp mt-3 text-[2.4rem] sm:text-6xl">{lookText('title', tr('Luxury hair,', 'Des cheveux de luxe,'))}</h1>
          <p className="script -mt-2 text-[2.8rem] leading-tight sm:text-7xl">{lookText('script', tr('made to be seen', 'faits pour être vus'))}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#/shop" className="btn-line on-dark bg-white !text-ink">{tr('Shop hair', 'Voir la boutique')}</a>
            <a href="#/book" className="btn-line on-dark">{tr('Book an appointment', 'Prendre rendez-vous')}</a>
          </div>
        </div>
      </section>
      <p className="caps border-b border-line py-3 text-center !text-[0.6rem] text-muted">{lookText('strip', tr('100% raw hair · HD lace · Ships from Lagos', '100 % cheveux bruts · Lace HD · Expédié depuis Lagos'))}</p>

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-8 sm:pt-20">
        <h2 className="disp text-center text-[1.7rem] sm:text-4xl">{tr('What are you here for?', 'Que cherchez-vous ?')}</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {paths.map(([href, img, t, d, pos]) => (
            <li key={href} data-reveal>
              <a href={href} className="group block">
                <div className="overflow-hidden"><img src={IMG(img)} alt="" loading="lazy" className={`aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.03] ${pos}`} /></div>
                <p className="caps mt-4 flex items-center justify-between">{t}<Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" strokeWidth={1.3} /></p>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-8 sm:pt-20">
        <div className="text-center"><p className="caps text-pink">{tr('New in', 'Nouveautés')}</p><h2 className="disp mt-2 text-[1.7rem] sm:text-4xl">{tr('Bestsellers', 'Meilleures ventes')}</h2></div>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {best.map((p) => <li key={p.id}><Tile p={p} onOpen={() => kit.open(p)} /></li>)}
        </ul>
        <p className="mt-10 text-center"><a href="#/shop" className="btn-line">{tr('Shop everything', 'Voir toute la boutique')}</a></p>
      </section>

      <section className="mt-16 bg-blush px-6 py-14 text-center sm:mt-20 sm:py-20">
        <div className="mx-auto mb-8 grid max-w-md grid-cols-2 gap-3">
          <img src={IMG('burgundy-bob')} alt={tr('Burgundy layered bob wig on a mannequin', 'Carré dégradé bordeaux sur une tête')} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <img src={IMG('ginger-bw')} alt={tr('Model in a ginger body wave wig', 'Modèle avec une perruque body wave cuivrée')} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
        </div>
        <h2 className="disp text-[1.6rem] sm:text-4xl">{tr('Your colour,', 'Votre couleur,')}</h2>
        <p className="script -mt-1 text-[2.3rem] leading-tight text-pink sm:text-6xl">{tr('your length', 'votre longueur')}</p>
        <p className="mx-auto mt-3 max-w-sm text-[0.9rem] leading-relaxed text-muted">{tr('99J, honey, copper or ginger. Built to order and fitted with you on a video call. Ready in 5 working days.', '99J, miel, cuivre ou roux. Faite sur commande et ajustée avec vous en appel vidéo. Prête en 5 jours ouvrés.')}</p>
        <a href={studioLink()} target="_blank" rel="noopener" className="btn-line mt-6">{tr('Start a custom unit', 'Commander sur mesure')}</a>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:grid-cols-2 sm:px-8 sm:py-20">
        <img src={IMG('salon-wash-red')} alt={tr('Client relaxing while her hair is washed at the salon', 'Cliente détendue pendant le lavage au salon')} loading="lazy" className="aspect-[4/5] w-full object-cover sm:max-h-[34rem]" data-reveal />
        <div>
          <p className="caps text-pink">{tr('Salon, home service or drop-off', 'Salon, domicile ou dépôt')}</p>
          <h2 className="disp mt-2 text-[1.7rem] sm:text-4xl">{tr('Book your hair', 'Réservez vos cheveux')}</h2>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">{tr('Installs and braids at the salon or at home, with a deposit to hold your slot. Drop off your wig for a revamp, a new colour or a fresh unit made from your bundles.', 'Poses et tresses au salon ou à domicile, avec un acompte pour réserver. Déposez votre perruque pour une remise à neuf, une nouvelle couleur ou une confection avec vos mèches.')}</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {SERVICES.map((s) => (
              <li key={s.id} className="flex justify-between gap-4 py-3.5 text-sm"><span>{sName(s)}{s.mode === 'dropoff' && <span className="text-muted"> · {tr('drop-off', 'dépôt')}</span>}</span><span className="tabular-nums text-muted">{tr('from', 'dès')} {naira(s.price)}</span></li>
            ))}
          </ul>
          <a href="#/book" className="btn-line mt-7 bg-ink text-white">{tr('Book an appointment', 'Prendre rendez-vous')}</a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-8">
        <ul className="grid gap-8 border-y border-line py-10 text-center sm:grid-cols-3">
          {[
            ['shield', tr('100% raw hair', '100 % cheveux bruts'), tr('Single donor. Colour it, curl it, keep it for years.', 'Donneuse unique. Colorez-la, bouclez-la, gardez-la des années.')],
            ['sparkle', tr('HD lace', 'Lace HD'), tr('Pre-plucked, melts on every skin tone.', 'Pré-épilée, se fond sur toutes les carnations.')],
            ['truck', tr('Same day in Lagos', 'Livraison rapide'), tr('Order by 12pm. Nationwide in 2 to 4 days.', 'Commandez avant 12 h. Partout en 2 à 4 jours.')],
          ].map(([i, t, d]) => (
            <li key={i} data-reveal><Icon name={i} className="mx-auto h-6 w-6" strokeWidth={1.3} /><p className="caps mt-3">{t}</p><p className="mx-auto mt-2 max-w-[16rem] text-sm text-muted">{d}</p></li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14 text-center">
        <p className="caps text-pink">{tr('Reviews', 'Avis')}</p>
        <div className="mt-3 flex justify-center text-ink"><Stars className="h-3.5 w-3.5" /></div>
        <p className="disp mt-4 text-[1.35rem] leading-snug sm:text-3xl" style={{textTransform: 'none', letterSpacing: 0}}><i>{tr("Your customers' Google reviews show here, pulled in live from your profile.", 'Les avis Google de vos clientes s\'affichent ici, en direct depuis votre fiche.')}</i></p>
        <a href={studioLink()} target="_blank" rel="noopener" className="btn-line mt-6">{tr('Leave a review', 'Laisser un avis')}</a>
      </section>
    </>
  )
}
