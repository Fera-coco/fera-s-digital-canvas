import {useEffect, useRef, useState} from 'react'

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Adds data-in to anything marked data-reveal the first time it comes on screen. */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target) } }),
      {rootMargin: '0px 0px -12% 0px'},
    )
    const scan = () => document.querySelectorAll('[data-reveal]:not([data-seen])').forEach((el) => { el.setAttribute('data-seen', ''); io.observe(el) })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, {childList: true, subtree: true})
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

/* Browsers outline a dropdown even after a mouse click. This marks real keyboard use, so only that gets the outline. */
export function useKeys() {
  useEffect(() => {
    const el = document.documentElement
    const key = (e: KeyboardEvent) => e.key === 'Tab' && el.setAttribute('data-keys', '')
    const point = () => el.removeAttribute('data-keys')
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', point)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', point) }
  }, [])
}

/* A shared link always opens at the top, even one that ends in #shop. */
export function useOpenAtTop() {
  useEffect(() => {
    if (!window.location.hash) return
    history.replaceState(null, '', window.location.pathname + window.location.search)
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])
}

/* Counts smoothly from the last number to the new one. */
export function useCount(to: number) {
  const [n, set] = useState(to)
  const now = useRef(to)
  useEffect(() => {
    if (calm()) { now.current = to; set(to); return }
    const from = now.current
    const t0 = performance.now()
    let id = 0
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 420)
      now.current = Math.round((from + (to - from) * (1 - (1 - k) ** 3)) / 1000) * 1000
      if (k === 1) now.current = to
      set(now.current)
      if (k < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [to])
  return n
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
