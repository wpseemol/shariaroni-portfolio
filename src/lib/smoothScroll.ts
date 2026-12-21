import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null
const scrollLocks = new Set<string>()
const velocityListeners = new Set<(velocity: number) => void>()

/** Subscribes to per-frame scroll velocity (px/frame); falls back to native scroll deltas. */
export function onScrollVelocity(callback: (velocity: number) => void) {
  velocityListeners.add(callback)
  let lastY = window.scrollY
  const onNative = () => {
    if (lenis) return
    const y = window.scrollY
    callback(y - lastY)
    lastY = y
  }
  window.addEventListener('scroll', onNative, { passive: true })
  return () => {
    velocityListeners.delete(callback)
    window.removeEventListener('scroll', onNative)
  }
}

const easeInOutExpo = (t: number) =>
  t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function syncScrollLock() {
  const locked = scrollLocks.size > 0
  document.documentElement.classList.toggle('is-scroll-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}

/**
 * Lenis drives the native window scroll, synced with GSAP's ticker and ScrollTrigger.
 * Matches Sakishiro's continuous lerp setup with ResizeObserver refresh so pinned
 * sections (e.g. Story) never desync scroll bounds.
 */
export function initSmoothScroll() {
  if (lenis) return () => {}

  const instance = new Lenis({
    autoRaf: false,
    lerp: prefersReducedMotion() ? 0.32 : 0.12,
    wheelMultiplier: 1,
    touchMultiplier: 1.2,
    smoothWheel: true,
    anchors: false,
    respectReducedMotion: false,
  })
  lenis = instance
  syncScrollLock()

  let lastPointer: { x: number; y: number } | null = null
  let hoverRaf = 0
  let lastHoverAt = 0

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    lastPointer = { x: e.clientX, y: e.clientY }
  }

  const dispatchHoverOnScroll = () => {
    if (!lastPointer || hoverRaf) return
    const now = performance.now()
    if (now - lastHoverAt < 48) return
    hoverRaf = requestAnimationFrame(() => {
      hoverRaf = 0
      lastHoverAt = performance.now()
      if (!lastPointer) return
      const target = document.elementFromPoint(lastPointer.x, lastPointer.y)
      if (!target) return
      target.dispatchEvent(
        new PointerEvent('pointermove', {
          bubbles: true,
          cancelable: false,
          clientX: lastPointer.x,
          clientY: lastPointer.y,
          pointerType: 'mouse',
        }),
      )
    })
  }

  instance.on('scroll', () => {
    ScrollTrigger.update()
    dispatchHoverOnScroll()
    velocityListeners.forEach((listener) => listener(instance.velocity))
  })

  const tick = (time: number) => {
    instance.raf(time * 1000)
  }
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  let refreshTimer = 0
  const scheduleRefresh = () => {
    window.clearTimeout(refreshTimer)
    refreshTimer = window.setTimeout(() => {
      instance.resize()
      ScrollTrigger.refresh()
    }, 120)
  }

  const resizeObserver = new ResizeObserver(scheduleRefresh)
  const mainEl = document.querySelector('main')
  if (mainEl) resizeObserver.observe(mainEl)
  window.addEventListener('resize', scheduleRefresh, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  return () => {
    window.clearTimeout(refreshTimer)
    if (hoverRaf) cancelAnimationFrame(hoverRaf)
    resizeObserver.disconnect()
    window.removeEventListener('resize', scheduleRefresh)
    window.removeEventListener('pointermove', onPointerMove)
    gsap.ticker.remove(tick)
    instance.destroy()
    lenis = null
  }
}

export function lockScroll(id: string) {
  scrollLocks.add(id)
  syncScrollLock()
}

export function unlockScroll(id: string) {
  scrollLocks.delete(id)
  syncScrollLock()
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
    lenis.scrollTo(el, { duration: 1.5, easing: easeInOutExpo, force: true })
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
