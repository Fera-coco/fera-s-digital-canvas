import {getLang, tr} from '../i18n'
import {ACCENTS, setAccent, setLook, useShared} from '../demoState'

/* Owner edits the words on the home page and the brand colour. Each language keeps its own text. */
const FIELDS: [string, string, string, string, string][] = [
  ['announce', 'Top bar', 'Barre du haut', 'Same-day delivery in Lagos · Order by 12pm', 'Livraison partout au Bénin · Commandez avant 12 h'],
  ['kicker', 'Small line above the headline', 'Petite ligne au-dessus du titre', 'Raw hair, HD lace', 'Cheveux bruts, lace HD'],
  ['title', 'Headline', 'Titre', 'Luxury hair,', 'Des cheveux de luxe,'],
  ['script', 'Second line (handwritten style)', 'Deuxième ligne (style manuscrit)', 'made to be seen', 'faits pour être vus'],
  ['strip', 'Line under the big photo', 'Ligne sous la grande photo', '100% raw hair · HD lace · Ships from Lagos', '100 % cheveux bruts · Lace HD · Expédié depuis Lagos'],
]

export function Appearance() {
  const {look, accent} = useShared()
  const lang = getLang()
  const field = 'mt-2 h-12 w-full border border-line px-4 text-sm outline-none focus:border-ink'
  return (
    <div className="max-w-2xl space-y-8">
      <div><p className="caps !text-[0.6rem] text-pink">{tr('Your shop', 'Votre boutique')}</p><h1 className="disp mt-1.5 text-[1.9rem] sm:text-[2.6rem]">{tr('Appearance', 'Apparence')}</h1></div>

      <section>
        <h2 className="text-sm font-semibold">{tr('Home page text', "Textes de la page d'accueil")}</h2>
        <p className="mt-1 text-xs text-muted">{tr('You are editing the English site. Switch to FR to edit the French one.', 'Vous modifiez le site en français. Passez en EN pour modifier la version anglaise.')}</p>
        <div className="mt-4 space-y-5">
          {FIELDS.map(([k, en, fr, dEn, dFr]) => (
            <label key={k} className="block text-sm">{tr(en, fr)}
              <input className={field} value={look[`${k}.${lang}`] ?? ''} placeholder={lang === 'fr' ? dFr : dEn} onChange={(e) => setLook(`${k}.${lang}`, e.target.value)} />
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">{tr('Leave a box empty to keep the original words.', 'Laissez une case vide pour garder le texte de départ.')}</p>
      </section>

      <section>
        <h2 className="text-sm font-semibold">{tr('Brand colour', 'Couleur de la marque')}</h2>
        <p className="mt-1 text-xs text-muted">{tr('Used for buttons, tags and highlights.', 'Pour les boutons, badges et accents.')}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {ACCENTS.map(([k, en, fr, hex]) => (
            <button key={k || 'pink'} type="button" aria-pressed={accent === k} onClick={() => setAccent(k)} className={`flex h-12 items-center gap-2.5 rounded-full border pl-2 pr-4 text-sm ${accent === k ? 'border-ink ring-1 ring-ink' : 'border-line hover:border-ink'}`}>
              <span className="h-8 w-8 rounded-full" style={{background: hex}} />{tr(en, fr)}
            </button>
          ))}
        </div>
      </section>

      <a href="#/" className="inline-flex h-11 items-center bg-ink px-5 text-[0.62rem] uppercase tracking-[0.16em] text-white">{tr('See your changes', 'Voir vos changements')}</a>
    </div>
  )
}
