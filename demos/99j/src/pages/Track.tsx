import {TrackOrder} from '../track'
import {tr} from '../i18n'

export function TrackPage() {
  return (
    <section className="mx-auto max-w-xl px-6 py-16 text-center sm:py-24">
      <p className="caps text-pink">{tr('Your order', 'Votre commande')}</p>
      <h1 className="disp mt-2 text-[1.9rem] sm:text-4xl">{tr('Track your order', 'Suivre ma commande')}</h1>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted">{tr('Type the order number from your receipt or WhatsApp message.', 'Entrez le numéro de commande de votre reçu ou de votre message WhatsApp.')}</p>
      <div className="mt-7">
        <TrackOrder
          prefix="99J"
          current={3}
          rider={tr('Tunde', 'Koffi')}
          eta={tr('Today, 2pm to 4pm', "Aujourd'hui, 14 h à 16 h")}
          steps={[
            {title: tr('Order received', 'Commande reçue'), note: tr('Mon, 9:14am', 'Lun, 9 h 14')},
            {title: tr('Payment confirmed', 'Paiement confirmé'), note: tr('Mon, 9:20am', 'Lun, 9 h 20')},
            {title: tr('Wig styled and packed', 'Perruque coiffée et emballée'), note: tr('Mon, 1:05pm', 'Lun, 13 h 05')},
            {title: tr('Out for delivery', 'En cours de livraison'), note: tr('With our Lagos rider', 'Avec notre livreur')},
            {title: tr('Delivered', 'Livrée'), note: tr('Signed for at your door', 'Remise en main propre')},
          ]}
          inputClass="h-12 w-full border border-line px-4 text-sm outline-none focus:border-ink"
          buttonClass="btn-line bg-ink text-white hover:!bg-white hover:!text-ink"
        />
      </div>
    </section>
  )
}
