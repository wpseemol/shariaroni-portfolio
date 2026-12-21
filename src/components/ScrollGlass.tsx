import { useEffect, useRef } from 'react'
import { animate, motionValue } from 'motion'
import { onScrollVelocity } from '../lib/smoothScroll'

const MAX_BLUR = 12
const IDLE_MS = 180

/** Bottom 17vh glass blur whose strength follows scroll speed and springs back to clear when scrolling stops. */
export function ScrollGlass() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const intensity = motionValue(0)
    let anim: ReturnType<typeof animate> | null = null
    let idleTimer = 0
    let target = 0

    const unsubscribe = intensity.on('change', (v) => {
      const blur = (v * MAX_BLUR).toFixed(2)
      el.style.opacity = v.toFixed(3)
      el.style.setProperty('backdrop-filter', `blur(${blur}px) saturate(${1 + v * 0.2})`)
      el.style.setProperty('-webkit-backdrop-filter', `blur(${blur}px) saturate(${1 + v * 0.2})`)
      document.documentElement.classList.toggle('is-scrolling', v > 0.02)
    })

    const goTo = (next: number, settle: boolean) => {
      if (Math.abs(next - target) < 0.04 && anim) return
      target = next
      anim?.stop()
      anim = settle
        ? animate(intensity, next, { duration: 0.6, ease: [0.22, 1, 0.36, 1] })
        : animate(intensity, next, { type: 'spring', stiffness: 170, damping: 26, mass: 0.6 })
    }

    const stopVelocity = onScrollVelocity((velocity) => {
      const speed = Math.abs(velocity)
      // Lenis keeps easing by sub-pixel amounts long after the wheel stops; treat that tail as idle.
      if (speed < 0.8) return
      goTo(Math.min(1, 0.2 + speed / 22), false)
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => goTo(0, true), IDLE_MS)
    })

    return () => {
      window.clearTimeout(idleTimer)
      stopVelocity()
      unsubscribe()
      anim?.stop()
      document.documentElement.classList.remove('is-scrolling')
    }
  }, [])

  return <div className="scroll-glass" ref={ref} aria-hidden />
}
