import {useState, type FormEvent} from 'react'
import {Icon} from '../icons'
import type {Category, Texture} from '../content'
import {IMG, naira} from '../store'
import {getLang, pName, tr} from '../i18n'
import {addProduct, removeProduct, useShared} from '../demoState'

/* Owner adds a new wig or bundle: photo, name, price, type and texture. It goes straight to the front of the shop. */
const resize = (file: File) =>
  new Promise<string>((ok, fail) => {
    const img = new Image()
    img.onload = () => {
      const w = Math.min(900, img.width)
      const h = Math.round((img.height * w) / img.width)
      const c = document.createElement('canvas')
      c.width = w
      c.height = h
      c.getContext('2d')!.drawImage(img, 0, 0, w, h)
      URL.revokeObjectURL(img.src)
      ok(c.toDataURL('image/webp', 0.8))
    }
    img.onerror = fail
    img.src = URL.createObjectURL(file)
  })

const CATS: [Category, string, string][] = [['Wigs', 'Wig', 'Perruque'], ['Extensions', 'Bundle or extension', 'Mèches ou extension'], ['Ponytails', 'Ponytail', 'Queue de cheval']]
const TEX: Record<Texture, string> = {Straight: 'Lisse', 'Body wave': 'Body wave', 'Deep wave': 'Deep wave', Curly: 'Bouclé'}

export function AddWig({done}: {done: () => void}) {
  const fr = getLang() === 'fr'
  const [photo, setPhoto] = useState('')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [cat, setCat] = useState<Category>('Wigs')
  const [tex, setTex] = useState<Texture>('Body wave')
  const [detail, setDetail] = useState('')
  const [err, setErr] = useState('')
  const field = 'mt-2 h-12 w-full border border-line px-4 text-sm outline-none focus:border-ink'

  const pick = async (f?: File) => {
    if (!f) return
    try {
      setPhoto(await resize(f))
      setErr('')
    } catch {
      setErr(tr('That photo could not be opened. Try a JPG or PNG.', "Cette photo n'a pas pu être ouverte. Essayez un JPG ou PNG."))
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    // Prices are typed in naira on EN, in FCFA on FR (0.4 FCFA per naira).
    const typed = Number(price.replace(/[^\d]/g, ''))
    if (!photo || !name.trim() || !typed) return setErr(tr('Add a photo, a name and a price.', 'Ajoutez une photo, un nom et un prix.'))
    const naira = fr ? Math.round(typed / 0.4) : typed
    const d = detail.trim() || tr('New in', 'Nouveauté')
    try {
      addProduct({
        id: `new-${Date.now()}`, name: name.trim(), nameFr: name.trim(), category: cat, texture: tex, price: naira,
        img: photo, alt: name.trim(), note: d, noteFr: d, detail: d, detailFr: d, tag: 'New',
      })
    } catch {
      return setErr(tr('This device is out of space for photos. Remove a wig you added first.', "Plus de place pour les photos sur cet appareil. Retirez d'abord une perruque ajoutée."))
    }
    done()
  }

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-7" noValidate>
      <div><p className="caps !text-[0.6rem] text-pink">{tr('Your shop', 'Votre boutique')}</p><h1 className="disp mt-1.5 text-[1.9rem] sm:text-[2.6rem]">{tr('Add a wig', 'Ajouter une perruque')}</h1></div>
      <div className="grid gap-7 sm:grid-cols-[14rem_1fr]">
        <label className="group relative flex aspect-[4/5] cursor-pointer flex-col items-center justify-center overflow-hidden border border-dashed border-ink/40 bg-soft text-center hover:border-ink">
          {photo ? <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover" /> : (
            <>
              <Icon name="image" className="h-7 w-7" strokeWidth={1.3} />
              <span className="mt-3 px-4 text-sm">{tr('Add a photo', 'Ajouter une photo')}</span>
              <span className="mt-1 px-4 text-xs text-muted">{tr('A clear photo of the wig itself', 'Une photo nette de la perruque')}</span>
            </>
          )}
          {photo && <span className="absolute bottom-2 left-2 bg-white px-2.5 py-1 text-xs">{tr('Change photo', 'Changer')}</span>}
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
        </label>
        <div className="space-y-5">
          <label className="block text-sm">{tr('Name', 'Nom')}
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder={tr('e.g. Honey blonde body wave, 24"', 'ex. Body wave blond miel, 24"')} />
          </label>
          <label className="block text-sm">{tr('Price', 'Prix')} ({fr ? 'FCFA' : '₦'})
            <input className={field} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder={fr ? '96 000' : '240,000'} />
          </label>
          <fieldset className="min-w-0">
            <legend className="text-sm">{tr('Type', 'Type')}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATS.map(([c, en, f]) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`h-10 rounded-full border px-4 text-xs ${cat === c ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>{tr(en, f)}</button>)}
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="text-sm">{tr('Texture', 'Texture')}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(TEX) as Texture[]).map((t) => <button key={t} type="button" aria-pressed={tex === t} onClick={() => setTex(t)} className={`h-10 rounded-full border px-4 text-xs ${tex === t ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>{fr ? TEX[t] : t}</button>)}
            </div>
          </fieldset>
          <label className="block text-sm">{tr('Short details (optional)', 'Détails (facultatif)')}
            <input className={field} value={detail} onChange={(e) => setDetail(e.target.value)} placeholder={tr('e.g. 24 inches · HD lace · 250% density', 'ex. 24 pouces · lace HD · densité 250 %')} />
          </label>
        </div>
      </div>
      {err && <p role="alert" className="text-sm text-[#8f2457]">{err}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button className="h-12 bg-ink px-6 text-[0.62rem] uppercase tracking-[0.16em] text-white">{tr('Add to shop', 'Ajouter à la boutique')}</button>
        <p className="text-xs text-muted">{tr('It shows first in the shop with a New tag.', 'Elle apparaît en premier dans la boutique avec le badge Nouveau.')}</p>
      </div>
    </form>
  )
}

/* Wigs the owner added, shown at the top of Wigs & stock with a remove button. */
export function AddedList() {
  const {added} = useShared()
  if (!added.length) return null
  return (
    <div>
      <p className="mb-3 text-sm font-medium">{tr('You added', 'Vous avez ajouté')}</p>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {added.map((p) => (
          <li key={p.id} className="flex items-center gap-3.5 border border-pink bg-blush p-3">
            <img src={IMG(p.img)} alt="" className="h-16 w-14 shrink-0 object-cover" />
            <div className="min-w-0 flex-1"><p className="truncate text-sm">{pName(p)}</p><p className="truncate text-xs text-muted">{naira(p.price)}</p></div>
            <a href={`#/product/${p.id}`} className="text-xs underline underline-offset-2">{tr('View', 'Voir')}</a>
            <button type="button" onClick={() => removeProduct(p.id)} className="h-10 border border-ink px-3 text-[0.6rem] uppercase tracking-[0.14em] hover:bg-ink hover:text-white">{tr('Remove', 'Retirer')}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
