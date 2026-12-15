const base = import.meta.env.BASE_URL

export const WHATSAPP = '2349033451006'
export const HANDLE = 'osyfashionhome'
export const TIKTOK = `https://www.tiktok.com/@${HANDLE}`
export const INSTAGRAM = `https://www.instagram.com/${HANDLE}`
export const FACEBOOK = `https://www.facebook.com/${HANDLE}`

export const img = (name: string) => ({
  src: `${base}img/${name}-960.webp`,
  srcSet: `${base}img/${name}-480.webp 480w, ${base}img/${name}-960.webp 960w`,
})

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export const ADDRESS = 'Olowolayemo, Awoyaya, behind the primary school, Lagos, Nigeria'
export const HOURS = '9:00am – 6:00pm'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Olowolayemo, Awoyaya, Lagos, Nigeria')

/* Logo: a sewn-in garment label with gold stitching and her crown. */
export function Logo({size = 'md', tone = 'dark'}: {size?: 'md' | 'lg'; tone?: 'dark' | 'light'}) {
  const lg = size === 'lg'
  const light = tone === 'light'
  return (
    <span className={`label-logo ${lg ? 'label-lg' : ''} ${light ? 'label-gold' : ''}`}>
      <svg viewBox="0 0 40 22" className="label-crown" aria-hidden="true">
        <path d="M3 19 1.5 6.5l8 6L20 2l10.5 10.5 8-6L37 19z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <span className="label-name">O.S.Y</span>
      <span className="label-sub">Fashion Home</span>
    </span>
  )
}

/* Demo watermark: tiled "FERA'S STUDIO · DEMO". Off with VITE_NO_WATERMARK=1. */
export const SHOW_WATERMARK = import.meta.env.VITE_NO_WATERMARK !== '1'
const wm = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220"><text x="170" y="110" text-anchor="middle" dominant-baseline="middle" transform="rotate(-28 170 110)" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="rgb(26,21,18)">FERA'S STUDIO · DEMO</text></svg>`,
)
export function Watermark() {
  if (!SHOW_WATERMARK) return null
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] select-none opacity-[0.09]"
      style={{backgroundImage: `url("data:image/svg+xml,${wm}")`, backgroundRepeat: 'repeat'}}
    />
  )
}
export function DemoBanner() {
  if (!SHOW_WATERMARK) return null
  return (
    <p className="bg-ink px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
      Demo website by{' '}
      <a href="https://ferasstudio.vercel.app/websites" className="underline underline-offset-2">
        Fera's Studio
      </a>
      . Launching soon on its own domain.
    </p>
  )
}

export function WhatsAppIcon({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}

/* Social links: same handle on Instagram, TikTok and Facebook. */
export function Socials({className = '', size = 'h-5 w-5'}: {className?: string; size?: string}) {
  const items = [
    {href: INSTAGRAM, label: 'Instagram', d: 'M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.9-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.8-.1-4-1.4-4.1-4.1-.1-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.1-.1ZM12 2c-2.7 0-3.1 0-4.2.1C4.2 2.2 2.2 4.2 2.1 7.8 2 8.9 2 9.3 2 12s0 3.1.1 4.2c.2 3.6 2.1 5.6 5.7 5.7 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c3.6-.2 5.6-2.1 5.7-5.7.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.2-3.6-2.1-5.6-5.7-5.7C15.1 2 14.7 2 12 2Z'},
    {href: TIKTOK, label: 'TikTok', d: 'M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z'},
    {href: FACEBOOK, label: 'Facebook', d: 'M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z'},
  ]
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      {items.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={`O.S.Y Fashion Home on ${s.label}`} className="grid h-10 w-10 place-items-center rounded-full border border-current/20 transition hover:bg-gold hover:text-ink">
          <svg viewBox="0 0 24 24" fill="currentColor" className={size} aria-hidden="true"><path d={s.d} /></svg>
        </a>
      ))}
    </span>
  )
}
