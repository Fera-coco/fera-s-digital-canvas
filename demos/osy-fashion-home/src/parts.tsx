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

/* Monogram with her crown, the name and the slogan. */
export function Logo({size = 'md', tone = 'dark'}: {size?: 'md' | 'lg'; tone?: 'dark' | 'light'}) {
  const lg = size === 'lg'
  const light = tone === 'light'
  return (
    <span className={`inline-flex items-center ${lg ? 'flex-col gap-3 text-center' : 'gap-3'}`}>
      <span className={`relative grid shrink-0 place-items-center rounded-full font-chunky font-bold tracking-[0.04em] ${light ? 'bg-gold text-ink' : 'bg-ink text-gold-soft'} ${lg ? 'h-20 w-20 text-2xl' : 'h-12 w-12 text-[15px]'}`}>
        <img src={`${base}brand/crown.svg`} alt="" className={`absolute left-1/2 -translate-x-1/2 ${lg ? '-top-4 h-6' : '-top-2.5 h-4'}`} />
        OSY
      </span>
      <span className="leading-none">
        <span className={`block font-chunky font-bold tracking-[-0.01em] ${light ? 'text-cream' : 'text-ink'} ${lg ? 'text-4xl' : 'text-[19px]'}`}>O.S.Y Fashion Home</span>
        <span className={`mt-1 block font-serif font-semibold italic text-gold ${lg ? 'text-2xl' : 'text-[17px]'}`}>Elegance Redefined</span>
      </span>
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
