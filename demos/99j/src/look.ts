import {getLang} from './i18n'
import {getLook} from './demoState'

/* Text the owner changed in Appearance, per language, or the original. */
export const lookText = (key: string, fallback: string) => getLook()[`${key}.${getLang()}`]?.trim() || fallback
