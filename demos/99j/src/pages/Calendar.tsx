import {useState} from 'react'
import {Icon} from '../icons'
import {tr} from '../i18n'
import {iso} from '../demoState'

/* Month calendar for bookings: from tomorrow up to `months` ahead. Closed days are greyed out. */
export function Calendar({value, months, locale, isClosed, onPick}: {value: Date; months: number; locale: string; isClosed: (d: Date) => boolean; onPick: (d: Date) => void}) {
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  const first = new Date(today.getFullYear(), today.getMonth(), 1, 12)
  const last = new Date(today.getFullYear(), today.getMonth() + months, today.getDate(), 12)
  const [offset, setOffset] = useState(() => (value.getFullYear() - first.getFullYear()) * 12 + value.getMonth() - first.getMonth())
  const month = new Date(first.getFullYear(), first.getMonth() + offset, 1, 12)
  const lead = (month.getDay() + 6) % 7 /* weeks start on Monday */
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = [...Array(lead).fill(null), ...Array.from({length: count}, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1, 12))]
  const weekdays = Array.from({length: 7}, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, {weekday: 'short'}))
  const maxOffset = months

  return (
    <div className="max-w-md">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" disabled={offset <= 0} onClick={() => setOffset((o) => o - 1)} aria-label={tr('Previous month', 'Mois précédent')} className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-ink disabled:opacity-30">
          <Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={1.5} />
        </button>
        <p className="font-display text-xl capitalize" aria-live="polite">{month.toLocaleDateString(locale, {month: 'long', year: 'numeric'})}</p>
        <button type="button" disabled={offset >= maxOffset} onClick={() => setOffset((o) => o + 1)} aria-label={tr('Next month', 'Mois suivant')} className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-ink disabled:opacity-30">
          <Icon name="arrow" className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {weekdays.map((w) => <span key={w} className="pb-1 text-[0.62rem] uppercase tracking-[0.1em] text-muted">{w}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />
          const past = d <= today
          const beyond = d > last
          const closed = isClosed(d)
          const off = past || beyond || closed
          const on = iso(d) === iso(value)
          return (
            <button
              key={iso(d)}
              type="button"
              disabled={off}
              aria-pressed={on}
              aria-label={d.toLocaleDateString(locale, {weekday: 'long', day: 'numeric', month: 'long'}) + (closed && !past ? ` ${tr('(closed)', '(fermé)')}` : '')}
              onClick={() => onPick(d)}
              className={`aspect-square min-h-11 text-sm tabular-nums transition ${on ? 'bg-ink text-white' : off ? `cursor-not-allowed text-muted/50 ${closed && !past && !beyond ? 'line-through' : ''}` : 'hover:bg-blush'}`}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-muted">{tr('Closed on Sundays and public holidays. Book up to three months ahead.', 'Fermé le dimanche et les jours fériés. Réservez jusqu\'à trois mois à l\'avance.')}</p>
    </div>
  )
}
