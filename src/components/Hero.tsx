import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { site } from '../data/site'
import { HannyaMask } from './HannyaMask'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll('.hero__headline-line span')
      const subtitle = root.querySelector('.hero__subtitle')
      const side = root.querySelectorAll('.hero__ink, .hero__jp')
      const wordmark = root.querySelector('.hero__wordmark')
      const mask = root.querySelector('.hero__mask')

      gsap.set([lines, subtitle, side, wordmark], { opacity: 0, y: 28 })
      gsap.set(mask, { opacity: 0, scale: 0.92 })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to(mask, { opacity: 1, scale: 1, duration: 1.1 }, 0.15)
        .to(lines, { opacity: 1, y: 0, duration: 0.85, stagger: 0.08 }, 0.25)
        .to(subtitle, { opacity: 1, y: 0, duration: 0.8 }, 0.55)
        .to(side, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.45)
        .to(wordmark, { opacity: 1, y: 0, duration: 1 }, 0.65)
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="hero" ref={rootRef}>
      <div className="hero__stage">
        <div className="hero__art" aria-hidden>
          <img src="/shariaroni_images/art-geijutsu.svg" alt="" />
        </div>

        <HannyaMask />

        <div className="hero__row">
          <div className="hero__copy">
            <h1 className="hero__headline">
              <p className="hero__headline-line hero__headline-line--accent">
                <span>{site.tagline.line1}</span>
              </p>
              <p className="hero__headline-line">
                <span>{site.tagline.line2}</span>
              </p>
              <p className="hero__headline-line">
                <span>{site.tagline.line3}</span>
              </p>
            </h1>
            <p className="hero__subtitle">{site.subtitle}</p>
          </div>

          <div className="hero__side">
            <div className="hero__ink">
              <img src="/shariaroni_images/ink-mask.svg" alt="" />
            </div>
            <p className="hero__jp">{site.japaneseName}</p>
          </div>
        </div>

        <div className="hero__wordmark" aria-label={site.brandFull}>
          <img src="/shariaroni_images/wordmark-sakishiro.svg" alt={site.brandFull} />
        </div>
      </div>
    </section>
  )
}
