import {useEffect, useRef} from 'react'
import {NG_DOTS_FINE, NG_H, NG_PINS, NG_W} from './nigeria'

/* Nigeria as a field of dots. Signals ripple out from a point and light up the dots they
   pass, red near the source, fading to blue. Purely illustrative of "location-relevant
   alerts": no real data, no real incidents. Pointer moves / taps send a ripple too. */

type Pulse = {x: number; y: number; t0: number}
const CYCLE = ['Lagos', 'Abuja', 'Kano', 'Port Harcourt', 'Enugu', 'Ibadan', 'Kaduna', 'Maiduguri']

type Palette = {base: string; hot: [number, number, number]; cool: [number, number, number]; glow: string; square?: boolean}
const INK: Palette = {base: 'rgba(40,38,36,0.28)', hot: [217, 65, 43], cool: [40, 38, 36], glow: '217,65,43'}

export type {Palette}
export function LiveMap({className = '', onPulse, interactive = true, palette = INK}: {className?: string; onPulse?: (city: string) => void; interactive?: boolean; palette?: Palette}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const pulses = useRef<Pulse[]>([])
  const view = useRef({s: 1, ox: 0, oy: 0})
  const cb = useRef(onPulse)
  cb.current = onPulse

  useEffect(() => {
    const c = canvas.current!
    const ctx = c.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = true
    let last = 0
    let cityI = 0

    const fit = () => {
      const r = c.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      c.width = r.width * dpr
      c.height = r.height * dpr
      const s = Math.min(r.width / NG_W, r.height / NG_H)
      view.current = {s: s * dpr, ox: ((r.width - NG_W * s) / 2) * dpr, oy: ((r.height - NG_H * s) / 2) * dpr}
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(c)

    const fire = (now: number) => {
      const name = CYCLE[cityI++ % CYCLE.length]
      const p = NG_PINS.find((q) => q.name === name)!
      pulses.current.push({x: p.x, y: p.y, t0: now})
      cb.current?.(name)
    }

    const draw = (now: number) => {
      const {s, ox, oy} = view.current
      ctx.clearRect(0, 0, c.width, c.height)
      pulses.current = pulses.current.filter((p) => now - p.t0 < 3200)
      const r = 2.1 * (s > 1.6 ? s / 1.6 : 1)
      for (const [x, y] of NG_DOTS_FINE) {
        let hot = 0
        let hue = 0
        for (const p of pulses.current) {
          const age = (now - p.t0) / 1000
          const radius = age * 95
          const d = Math.hypot(x - p.x, y - p.y)
          const band = Math.max(0, 1 - Math.abs(d - radius) / 26) * Math.max(0, 1 - age / 3.2)
          if (band > hot) {
            hot = band
            hue = Math.min(1, d / 160)
          }
        }
        const a = 0.3 + hot * 0.7
        const [h1, h2, h3] = palette.hot
        const [c1, c2, c3] = palette.cool
        const rr = Math.round(h1 * (1 - hue) + c1 * hue)
        const gg = Math.round(h2 * (1 - hue) + c2 * hue)
        const bb = Math.round(h3 * (1 - hue) + c3 * hue)
        ctx.fillStyle = hot > 0.02 ? `rgba(${rr},${gg},${bb},${a})` : palette.base
        if (palette.square) {
          const q = r * 2.6 * (1 + hot * 0.25)
          ctx.fillRect(ox + x * s - q / 2, oy + y * s - q / 2, q, q)
        } else {
          ctx.beginPath()
          ctx.arc(ox + x * s, oy + y * s, r * (1 + hot * 0.7), 0, Math.PI * 2)
          ctx.fill()
        }
      }
      for (const p of pulses.current) {
        const age = (now - p.t0) / 1000
        const k = Math.max(0, 1 - age / 1.6)
        const g = ctx.createRadialGradient(ox + p.x * s, oy + p.y * s, 0, ox + p.x * s, oy + p.y * s, 30 * s)
        g.addColorStop(0, `rgba(${palette.glow},${0.35 * k})`)
        g.addColorStop(1, `rgba(${palette.glow},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(ox + p.x * s, oy + p.y * s, 30 * s, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      if (visible) {
        if (now - last > 2600) {
          last = now
          fire(now)
        }
        draw(now)
      }
      raf = requestAnimationFrame(loop)
    }
    if (reduce) {
      const now = performance.now()
      fire(now)
      draw(now + 600)
    } else raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(c)

    let lastPointer = 0
    const toMap = (ev: PointerEvent) => {
      const rect = c.getBoundingClientRect()
      const dpr = c.width / rect.width
      const {s, ox, oy} = view.current
      return {x: ((ev.clientX - rect.left) * dpr - ox) / s, y: ((ev.clientY - rect.top) * dpr - oy) / s}
    }
    const onMove = (ev: PointerEvent) => {
      if (!interactive || reduce || ev.pointerType !== 'mouse') return
      const now = performance.now()
      if (now - lastPointer < 450) return
      lastPointer = now
      const m = toMap(ev)
      if (m.x < 0 || m.y < 0 || m.x > NG_W || m.y > NG_H) return
      pulses.current.push({...m, t0: now})
    }
    const onDown = (ev: PointerEvent) => {
      if (!interactive || reduce) return
      const m = toMap(ev)
      pulses.current.push({...m, t0: performance.now()})
    }
    c.addEventListener('pointermove', onMove)
    c.addEventListener('pointerdown', onDown)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      c.removeEventListener('pointermove', onMove)
      c.removeEventListener('pointerdown', onDown)
    }
  }, [interactive, palette])

  return <canvas ref={canvas} className={className} aria-hidden="true" />
}
