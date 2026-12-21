import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

const easeInOutExpo = (t: number) =>
  t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Lenis drives the native window scroll, so ScrollTrigger and scroll listeners keep working. */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {}

  const instance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4,
  })
  lenis = instance
  if (document.documentElement.classList.contains('is-scroll-locked')) instance.stop()

  instance.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => instance.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    instance.destroy()
    lenis = null
  }
}

export function stopScroll() {
  lenis?.stop()
  document.documentElement.classList.add('is-scroll-locked')
}

export function startScroll() {
  lenis?.start()
  document.documentElement.classList.remove('is-scroll-locked')
}

/** Animated scroll to a `#id`, element or pixel offset. */
export function scrollToTarget(target: string | HTMLElement | number) {
  const el =
    typeof target === 'string'
      ? target === '#' || target === '#top'
        ? 0
        : document.querySelector<HTMLElement>(target)
      : target
  if (el === null) return

  if (lenis) {
    lenis.scrollTo(el, { duration: 1.6, easing: easeInOutExpo, force: true })
    return
  }

  const top = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/** Routes every same-page `#hash` link through the animated scroll. */
export function initAnchorScroll() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
    if (!link) return
    const hash = link.getAttribute('href') ?? ''
    if (hash.length > 1 && !document.querySelector(hash)) return

    event.preventDefault()
    // Let menus close (and unlock scrolling) before measuring the target.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToTarget(hash === '#hero' ? 0 : hash)
        if (hash.length > 1) history.replaceState(null, '', hash)
      })
    })
  }

  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}
