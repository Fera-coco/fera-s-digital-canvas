import {useEffect, useState, type FormEvent} from 'react'
import {Icon} from './icons'
import {studioLink} from './store'
import {tr} from './i18n'

/* Highlights the menu link for the section that is on screen. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join(',')
  useEffect(() => {
    const list = key.split(',')
    const onScroll = () => {
      const line = Math.min(window.innerHeight * 0.35, 170)
      let current = list[0]
      let best = -Infinity
      for (const id of list) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= line && top > best) { best = top; current = id }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        let low = -Infinity
        for (const id of list) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top > low) { low = el.getBoundingClientRect().top; current = id }
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [key])
  return active
}

type Step = {title: string; note: string}

/* Track order with a live demo result, so visitors can see how tracking works. */
export function TrackOrder({prefix, steps, current, rider = 'Tunde', eta = 'Today, 2pm to 4pm', inputClass = '', buttonClass = ''}: {
  prefix: string
  steps: Step[]
  current: number
  rider?: string
  eta?: string
  inputClass?: string
  buttonClass?: string
}) {
  const sample = `${prefix}-4021`
  const [value, setValue] = useState('')
  const [order, setOrder] = useState<string | null>(null)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setOrder((value.trim() || sample).toUpperCase())
  }
  return (
    <div>
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={submit}>
        <label className="flex-1">
          <span className="sr-only">{tr('Order number', 'Numéro de commande')}</span>
          <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={tr(`Order number, e.g. ${sample}`, `Numéro de commande, ex. ${sample}`)} className={inputClass} />
        </label>
        <button className={buttonClass}>{tr('Track', 'Suivre')}</button>
      </form>
      {!order && (
        <button type="button" onClick={() => { setValue(sample); setOrder(sample) }} className="mt-3 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">
          {tr('No order yet? See a sample order', 'Pas encore de commande ? Voir un exemple')}
        </button>
      )}
      {order && (
        <div className="mt-5 rounded-2xl border border-line bg-bg p-5 text-left sm:p-6" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm text-muted">{tr('Order', 'Commande')} <b className="text-ink">{order}</b></p>
            <p className="text-sm font-bold text-ink">{steps[current].title}</p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{width: `${(current / (steps.length - 1)) * 100}%`}} />
          </div>
          <ol className="mt-5 space-y-4">
            {steps.map((s, i) => {
              const done = i < current
              const now = i === current
              return (
                <li key={s.title} className="flex gap-3">
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${done ? 'border-accent bg-accent text-accent-ink' : now ? 'border-accent text-accent' : 'border-line text-transparent'}`}>
                    {done ? <Icon name="check" className="h-3.5 w-3.5" /> : <span className={`h-2 w-2 rounded-full ${now ? 'bg-accent' : ''}`} />}
                  </span>
                  <span className={i > current ? 'text-muted' : ''}>
                    <b className="block text-sm">{s.title}</b>
                    <span className="text-[0.8rem] text-muted">{now ? `${s.note} · ${tr('Rider', 'Livreur')}: ${rider} · ${eta}` : s.note}</span>
                  </span>
                </li>
              )
            })}
          </ol>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-xs text-muted">{tr('Sample tracking. Real orders update here and on WhatsApp.', 'Suivi d\'exemple. Les vraies commandes se mettent à jour ici et sur WhatsApp.')}</p>
            <a href={studioLink()} target="_blank" rel="noopener" className="text-sm font-bold text-ink underline underline-offset-4">{tr('Ask about this order', 'Poser une question')}</a>
          </div>
        </div>
      )}
    </div>
  )
}
