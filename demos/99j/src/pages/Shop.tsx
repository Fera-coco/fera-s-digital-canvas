import {useMemo, useState} from 'react'
import {Icon} from '../icons'
import {PRODUCTS, TEXTURES, type Product} from '../content'
import {IMG, naira, studioLink} from '../store'
import {catName, pDetail, pName, texName, tr} from '../i18n'
import {useShared} from '../demoState'
import type {StoreKit} from '../App'

export type ShopCat = 'All' | 'Wigs' | 'Extensions' | 'Ponytails'
const CATS: ShopCat[] = ['All', 'Wigs', 'Extensions', 'Ponytails']
const HREF: Record<ShopCat, string> = {All: '#/shop', Wigs: '#/shop/wigs', Extensions: '#/shop/extensions', Ponytails: '#/shop/ponytails'}
const PAGE = 12

export function ShopPage({kit, start}: {kit: StoreKit; start: ShopCat}) {
  const cat = start
  const [tex, setTex] = useState<(typeof TEXTURES)[number]>('All')
  const [all, setAll] = useState(false)
  const list = useMemo(() => PRODUCTS.filter((p) => (cat === 'All' || p.category === cat) && (tex === 'All' || p.texture === tex)), [cat, tex])
  const shown = all ? list : list.slice(0, PAGE)
  const title = cat === 'All' ? tr('The shop', 'La boutique') : catName(cat)

  return (
    <>
      <section className="relative h-[19rem] overflow-hidden bg-ink sm:h-[24rem]">
        <div className="absolute inset-0 grid grid-cols-1 sm:grid-cols-3">
          <img src={IMG('wig-wall')} alt="" className="h-full w-full object-cover object-[center_35%]" />
          <img src={IMG('bundle-rack')} alt="" className="hidden h-full w-full object-cover sm:block" />
          <img src={IMG('keratin-tips')} alt="" className="hidden h-full w-full object-cover sm:block" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60" />
        <div className="rise absolute inset-x-0 bottom-9 px-4 text-center text-white sm:bottom-12">
          <p className="caps !text-[0.6rem]">{tr('Raw hair, single donor', 'Cheveux bruts, donneuse unique')}</p>
          <h1 className="disp mt-3 text-[2.4rem] sm:text-6xl">{title}</h1>
          <p className="mt-2 text-sm text-white/85">{tr(`${list.length} products`, `${list.length} produits`)}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-8">
        <nav aria-label={tr('Categories', 'Catégories')} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {CATS.map((c) => (
            <a key={c} href={HREF[c]} aria-current={cat === c ? 'page' : undefined} className={`caps flex h-11 shrink-0 items-center rounded-full border px-5 !text-[0.6rem] transition ${cat === c ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}>{catName(c)}</a>
          ))}
        </nav>
        <div role="group" aria-label={tr('Texture', 'Texture')} className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1">
          {TEXTURES.map((t) => (
            <button key={t} type="button" aria-pressed={tex === t} onClick={() => { setTex(t); setAll(false) }} className={`h-10 border-b text-[0.82rem] tracking-wide transition ${tex === t ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'}`}>{texName(t)}</button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="py-16 text-center text-muted">{tr('Nothing in this texture yet.', 'Rien dans cette texture pour le moment.')} <button type="button" onClick={() => setTex('All')} className="underline underline-offset-4">{tr('Show all textures', 'Voir toutes les textures')}</button></p>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
            {shown.map((p) => <li key={p.id}><Tile p={p} onOpen={() => kit.open(p)} /></li>)}
          </ul>
        )}
        {list.length > PAGE && (
          <p className="mt-10 text-center"><button type="button" onClick={() => setAll((a) => !a)} className="btn-line">{all ? tr('Show less', 'Voir moins') : tr(`View all (${list.length})`, `Voir tout (${list.length})`)}</button></p>
        )}
      </section>

      <section className="mt-16 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-2">
          <img src={IMG('bundles-hand')} alt={tr('Hand holding three body wave bundles', 'Main tenant trois mèches body wave')} loading="lazy" className="h-72 w-full object-cover sm:h-full sm:max-h-[30rem]" />
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
            <p className="caps text-[#f3a9c9]">{tr('Bundle deal', 'Offre mèches')}</p>
            <h2 className="disp mt-3 text-[1.8rem] sm:text-4xl">{tr('3 bundles + a closure', '3 mèches + une closure')}</h2>
            <p className="mt-3 max-w-sm text-[0.92rem] leading-relaxed text-white/75">{tr('Pick your texture and lengths. We pack them as one set, ready for your install.', 'Choisissez votre texture et vos longueurs. Nous les assemblons en un seul lot, prêt pour votre pose.')}</p>
            <p className="mt-4 font-display text-3xl tabular-nums"><s className="mr-3 text-lg text-white/55">{naira(245000)}</s>{naira(210000)}</p>
            <a href={studioLink()} target="_blank" rel="noopener" className="btn-line on-dark mt-6 self-start">{tr('Build your deal', 'Composer mon lot')}</a>
          </div>
        </div>
      </section>
    </>
  )
}

export function Tile({p, onOpen}: {p: Product; onOpen: () => void}) {
  const {soldOut} = useShared()
  const out = soldOut.includes(p.id)
  const from = p.options && new Set(p.options.map((o) => o.price)).size > 1
  const tag = out ? tr('Sold out', 'Épuisé') : p.tag && tr(p.tag, p.tag === 'New' ? 'Nouveau' : 'Meilleure vente')
  return (
    <button type="button" onClick={out ? undefined : onOpen} aria-disabled={out} className={`group block w-full text-left ${out ? 'cursor-not-allowed' : ''}`} data-reveal>
      <div className="relative overflow-hidden bg-soft">
        <img src={IMG(p.img)} alt={p.alt} loading="lazy" className={`aspect-[4/5] w-full transition duration-700 ${out ? 'opacity-45 grayscale' : 'group-hover:scale-[1.03]'} ${p.contain ? 'bg-white object-contain p-2' : 'object-cover object-[center_20%]'}`} />
        {tag && <span className={`caps absolute left-2 top-2 px-2 py-1 !text-[0.55rem] !tracking-[0.2em] ${out ? 'bg-ink text-white' : 'bg-white'}`}>{tag}</span>}
        {!out && <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 grid h-10 w-10 place-items-center rounded-full bg-white shadow-md transition group-hover:bg-ink group-hover:text-white"><Icon name="plus" className="h-4 w-4" strokeWidth={1.6} /></span>}
      </div>
      <p className="caps mt-3 !text-[0.62rem] !tracking-[0.16em] leading-relaxed">{pName(p)}</p>
      <p className="mt-0.5 text-[0.78rem] text-muted">{pDetail(p)}</p>
      <p className="mt-0.5 font-display text-[1.1rem] tabular-nums">{from && tr('from ', 'dès ')}{naira(p.options ? Math.min(...p.options.map((o) => o.price)) : p.price)}</p>
    </button>
  )
}
