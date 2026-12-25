import {tr} from './i18n'

/* The studio's Business WhatsApp. Change it to the client's number when this is sold. */
export const STUDIO_WA = '2290161067468'
export const wa = (text: string) => `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`
export const sent = () => tr("(Sent from the Rouge demo by Fera's Studio)", "(Envoyé depuis la démo Rouge de Fera's Studio)")
export const studioLink = () => wa(tr("Hi Fera, I saw the Rouge website you built. I'd like a website like this for my business.", "Bonjour Fera, j'ai vu le site Rouge que vous avez créé. J'aimerais un site comme celui-ci pour mon activité."))
