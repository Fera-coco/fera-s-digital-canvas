import {useEffect, useRef, useState, type RefObject} from 'react'

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Adds .in to anything marked data-reveal the first time it comes on screen. */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      {rootMargin: '0px 0px -12% 0px'},
    )
    const scan = () => document.querySelectorAll('[data-reveal]:not([data-seen])').forEach((el) => { el.setAttribute('data-seen', ''); io.observe(el) })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, {childList: true, subtree: true})
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

/* Writes --p on an element: 0 as it enters at the bottom, 1 as it leaves at the top. */
export function useScrollVar(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || calm()) return
    let raf = 0
    const run = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      if (r.bottom < -50 || r.top > vh + 50) return
      el.style.setProperty('--p', Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))).toFixed(4))
      el.style.setProperty('--y', `${Math.max(0, -r.top).toFixed(1)}px`)
    }
    const on = () => { raf ||= requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', on, {passive: true})
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [ref])
}

/* The curved strip: turns slowly by itself, and follows a drag or swipe. */
export function useRing(count: number) {
  const ref = useRef<HTMLDivElement>(null)
  const nudge = useRef<(dir: number) => void>(() => {})
  useEffect(() => {
    const box = ref.current
    if (!box) return
    const cards = [...box.children] as HTMLElement[]
    const step = 20
    const span = count * step
    const still = calm()
    let angle = 0
    let speed = 0
    let target: number | null = null
    let dragging = false
    let lastX = 0
    let raf = 0
    let seen = false
    let then = 0

    const draw = () => {
      const k = window.innerWidth < 900 ? 0.62 : Math.max(1, window.innerWidth / 1440)
      cards.forEach((c, i) => {
        let a = (((i * step + angle) % span) + span) % span
        if (a > span / 2) a -= span
        const off = Math.abs(a) > 64
        c.style.visibility = off ? 'hidden' : 'visible'
        if (!off) c.style.transform = `translateZ(${560 * k}px) rotateY(${-a}deg) translateZ(${-900 * k}px)`
      })
    }
    const tick = (now: number) => {
      const dt = Math.min(50, now - then || 16)
      then = now
      if (target !== null) {
        angle += (target - angle) * Math.min(1, dt * 0.009)
        if (Math.abs(target - angle) < 0.05) target = null
      } else if (!dragging) {
        speed *= Math.pow(0.94, dt / 16)
        angle += speed * (dt / 16) - (still ? 0 : dt * 0.0042)
      }
      draw()
      raf = seen ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen && !raf) { then = 0; raf = requestAnimationFrame(tick) }
    })
    io.observe(box)
    draw()

    const down = (e: PointerEvent) => { dragging = true; target = null; lastX = e.clientX; speed = 0 }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const d = ((e.clientX - lastX) / window.innerWidth) * (window.innerWidth < 900 ? 55 : 80)
      lastX = e.clientX
      angle += d
      speed = d
    }
    const up = () => { dragging = false }
    box.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('resize', draw)
    nudge.current = (dir) => { target = Math.round(angle / step) * step - dir * step }
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      box.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('resize', draw)
    }
  }, [count])
  return {ref, nudge: (d: number) => nudge.current(d)}
}

export function useWide(q = '(min-width: 900px)') {
  const [on, set] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const f = () => set(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [q])
  return on
}

/* A shared link always opens at the top, even if it was copied with a section on the end (like #prices). */
export function useOpenAtTop() {
  useEffect(() => {
    if (!window.location.hash) return
    history.replaceState(null, '', window.location.pathname + window.location.search)
    window.scrollTo({top: 0, behavior: 'instant'})
  }, [])
}

/* Which section is on screen, for the menu. */
export function useActive(ids: string[]) {
  const [id, set] = useState(ids[0])
  const key = ids.join()
  useEffect(() => {
    const on = () => {
      let now = key.split(',')[0]
      for (const x of key.split(',')) {
        const el = document.getElementById(x)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) now = x
      }
      set(now)
    }
    on()
    window.addEventListener('scroll', on, {passive: true})
    return () => window.removeEventListener('scroll', on)
  }, [key])
  return id
}
