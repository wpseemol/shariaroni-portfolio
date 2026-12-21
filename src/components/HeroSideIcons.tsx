import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { HERO_CYCLE_EVENT, HERO_CYCLE_MS } from '../data/heroCycle'

/** Authentic Japanese sumi-e / line-art motifs for the right-side hero cycle. */
const SIDE_ICONS = [
  '/images/ui/ink-mask.svg',
  '/images/ui/imgi_37_2a461.svg',
  '/images/showcase/imgi_62_75703.svg',
  '/images/about/imgi_6_f700a.svg',
  '/images/story/imgi_2_53a88.svg',
  '/images/footer/imgi_80_8908a.svg',
] as const

const FADE_MS = 0.55

export function HeroSideIcons() {
  const [active, setActive] = useState(0)
  const layerRefs = useRef<Array<HTMLImageElement | null>>([])
  const activeRef = useRef(0)

  useEffect(() => {
    SIDE_ICONS.forEach((src) => {
      const img = new Image()
      img.src = src
    })

    layerRefs.current.forEach((el, i) => {
      if (!el) return
      gsap.set(el, { opacity: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 0.92 })
    })

    const goNext = () => {
      const prev = activeRef.current
      const next = (prev + 1) % SIDE_ICONS.length
      activeRef.current = next
      setActive(next)

      const prevEl = layerRefs.current[prev]
      const nextEl = layerRefs.current[next]
      if (!prevEl || !nextEl) return

      gsap.killTweensOf([prevEl, nextEl])
      gsap.to(prevEl, {
        opacity: 0,
        scale: 0.92,
        duration: FADE_MS,
        ease: 'power2.inOut',
      })
      gsap.fromTo(
        nextEl,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: FADE_MS, ease: 'power2.inOut' },
      )

      window.dispatchEvent(
        new CustomEvent(HERO_CYCLE_EVENT, { detail: { index: next } }),
      )
    }

    const id = window.setInterval(goNext, HERO_CYCLE_MS)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="hero__ink" aria-hidden>
      {SIDE_ICONS.map((src, i) => (
        <img
          key={src}
          ref={(el) => {
            layerRefs.current[i] = el
          }}
          src={src}
          alt=""
          className="hero__ink-layer"
          draggable={false}
          data-active={i === active ? 'true' : 'false'}
        />
      ))}
    </div>
  )
}
