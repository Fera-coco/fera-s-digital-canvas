/* Demo watermark: tiled "FERA'S STUDIO · CONCEPT" over every page, so screenshots and screen
   recordings carry it. Clicks pass straight through.
   Turn off for clean recordings: build with VITE_NO_WATERMARK=1 (npm run build:clean). */
export const SHOW_WATERMARK = import.meta.env.VITE_NO_WATERMARK !== '1'

export function Watermark({color = '#000'}: {color?: string}) {
  if (!SHOW_WATERMARK) return null
  const svg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220"><text x="170" y="110" text-anchor="middle" dominant-baseline="middle" transform="rotate(-28 170 110)" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="${color}">FERA'S STUDIO · CONCEPT</text></svg>`,
  )
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] select-none opacity-[0.07]"
      style={{backgroundImage: `url("data:image/svg+xml,${svg}")`, backgroundRepeat: 'repeat'}}
    />
  )
}
