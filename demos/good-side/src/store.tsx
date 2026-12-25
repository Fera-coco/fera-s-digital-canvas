import {tr} from './i18n'

/* The studio's Business WhatsApp. Change it to the client's number when this is sold. */
export const STUDIO_WA = '2290161067468'
export const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`
export const sent = () => tr("(Sent from the Good Side demo by Fera's Studio)", "(Envoyé depuis la démo Good Side de Fera's Studio)")
export const studioLink = () => wa(tr("Hi, I'm on the Good Side demo website by Fera's Studio. I'd like to ask about a haircut.", "Bonjour, je suis sur le site de démonstration Good Side de Fera's Studio. J'ai une question sur une coupe."))
