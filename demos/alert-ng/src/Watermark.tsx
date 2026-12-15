/* Demo watermark: tiled "FERA'S STUDIO · DEMO" over every page, so screenshots and screen
   recordings carry it. Clicks pass straight through.
   Turn off for launch or clean recordings: build with VITE_NO_WATERMARK=1 (npm run build:clean). */
export const SHOW_WATERMARK = import.meta.env.VITE_NO_WATERMARK !== '1'

const svg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220"><text x="170" y="110" text-anchor="middle" dominant-baseline="middle" transform="rotate(-28 170 110)" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="rgb(140,160,200)">FERA'S STUDIO · DEMO</text></svg>`,
)

export function Watermark() {
  if (!SHOW_WATERMARK) return null
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] select-none opacity-10 print:block"
      style={{backgroundImage: `url("data:image/svg+xml,${svg}")`, backgroundRepeat: 'repeat'}}
    />
  )
}

export function DemoBanner() {
  return (
    <p className="bg-black px-4 py-2 text-center text-xs font-medium tracking-wide text-white/85 sm:text-sm">
      Demo website by{' '}
      <a href="https://ferasstudio.vercel.app/websites" className="underline decoration-volt underline-offset-2 hover:text-volt">
        Fera's Studio
      </a>
      . Launching soon on its own domain.
    </p>
  )
}
