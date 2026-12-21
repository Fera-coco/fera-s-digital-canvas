import {useEffect, useState} from 'react'
import {WhatsAppIcon} from '../icons'
import {IMG, studioLink} from '../store'
import {getLang, tr} from '../i18n'
import type {Lock} from '../demoState'
import {LangSwitch} from '../App'

/* What customers see while the owner has the store locked: a countdown to the sale,
   and a WhatsApp alert button. Only the owner can get in, through her dashboard. */
export function LockedPage({lock}: {lock: Lock}) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = Math.max(0, new Date(lock.opensAt).getTime() - now)
  const parts: [number, string, string][] = [
    [Math.floor(left / 86400000), 'days', 'jours'],
    [Math.floor(left / 3600000) % 24, 'hours', 'heures'],
    [Math.floor(left / 60000) % 60, 'minutes', 'minutes'],
    [Math.floor(left / 1000) % 60, 'seconds', 'secondes'],
  ]
  const opens = new Date(lock.opensAt).toLocaleString(getLang() === 'fr' ? 'fr-FR' : 'en-GB', {weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit'})
  return (
    <div className="relative flex min-h-svh flex-col bg-[#1c120c] text-white">
      <img src={IMG('hero-brown')} alt="" className="absolute inset-0 h-full w-full object-cover object-[25%_center] opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/80" />
      <header className="relative flex items-center justify-between px-5 py-5 sm:px-10">
        <span className="disp pl-[0.3em] text-[1.7rem] tracking-[0.3em]">99J</span>
        <LangSwitch dark />
      </header>
      <main className="relative flex flex-1 flex-col items-center justify-center px-6 pb-10 text-center">
        <p className="caps !text-[0.6rem] text-[#f3a9c9]">{tr('The store is closed for now', 'La boutique est fermée pour le moment')}</p>
        <h1 className="disp mt-4 max-w-3xl text-[2.3rem] leading-tight sm:text-6xl">{tr(lock.headline, lock.headlineFr)}</h1>
        <p className="mt-3 text-sm text-white/80">{left > 0 ? tr(`Opens ${opens}`, `Ouverture ${opens}`) : tr('Opening any minute now', 'Ouverture dans un instant')}</p>
        <ul className="mt-8 flex gap-3 sm:gap-5" aria-label={tr('Time left', 'Temps restant')}>
          {parts.map(([n, en, fr]) => (
            <li key={en} className="flex w-[4.4rem] flex-col items-center border border-white/30 bg-white/5 py-3 backdrop-blur-sm sm:w-24 sm:py-4">
              <span className="font-display text-3xl tabular-nums sm:text-5xl">{String(n).padStart(2, '0')}</span>
              <span className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-white/75">{tr(en, fr)}</span>
            </li>
          ))}
        </ul>
        <a href={studioLink()} target="_blank" rel="noopener" className="mt-9 flex h-12 items-center gap-2 bg-white px-6 text-[0.66rem] uppercase tracking-[0.2em] text-ink">
          <WhatsAppIcon className="h-4 w-4" />{tr('Tell me when it opens', "Prévenez-moi à l'ouverture")}
        </a>
      </main>
      <footer className="relative pb-6 text-center text-xs text-white/60">
        <a href="#/owner" className="underline underline-offset-2">{tr('Owner login (demo)', 'Espace gérante (démo)')}</a> · {tr('Website by', 'Site par')} <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-2">Fera's Studio</a>
      </footer>
    </div>
  )
}
