const base = import.meta.env.BASE_URL

export const WHATSAPP = '2349033451006'
export const TIKTOK = 'https://www.tiktok.com/@osyfashionhome'

export const img = (name: string) => ({
  src: `${base}img/${name}-960.webp`,
  srcSet: `${base}img/${name}-480.webp 480w, ${base}img/${name}-960.webp 960w`,
})

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export const ADDRESS = 'Olowolayemo, Awoyaya, behind the primary school, Lagos, Nigeria'
export const AREA = 'Awoyaya, Lagos, Nigeria'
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
      <a href="https://ferasportfolio.vercel.app" className="underline underline-offset-2">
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
