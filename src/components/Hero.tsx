import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { site } from '../data/site'
import { onSiteReady } from '../lib/intro'
import { HannyaMask } from './HannyaMask'
import { HeroSideIcons } from './HeroSideIcons'
import { Wordmark } from './Wordmark'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    root.setAttribute('data-intro-animating', 'true')
    let offReady = () => {}

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll('.hero__headline-line span')
      const subtitle = root.querySelector('.hero__subtitle')
      const side = root.querySelectorAll('.hero__ink, .hero__jp')
      const wordmark = root.querySelector('.wordmark')
      const wordmarkLetters = root.querySelectorAll('.wordmark__solid')
      const mask = root.querySelector('.hero__mask')

      gsap.set([lines, subtitle, side], { opacity: 0, y: 28 })
      gsap.set(wordmarkLetters, { opacity: 0, y: 24 })
      gsap.set(mask, { opacity: 0, scale: 0.92 })
      if (wordmark) gsap.set(wordmark, { opacity: 1 })

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onComplete: () => root.removeAttribute('data-intro-animating'),
      })
      tl.to(mask, { opacity: 1, scale: 1, duration: 1.1 }, 0.15)
        .to(lines, { opacity: 1, y: 0, duration: 0.85, stagger: 0.08 }, 0.25)
        .to(subtitle, { opacity: 1, y: 0, duration: 0.8 }, 0.55)
        .to(side, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.45)
        .to(wordmarkLetters, { opacity: 1, y: 0, duration: 0.7, stagger: 0.04 }, 0.55)

      offReady = onSiteReady(() => tl.play())
    }, root)

    return () => {
      offReady()
      root.removeAttribute('data-intro-animating')
      ctx.revert()
    }
  }, [])

  return (
    <section className="hero" id="hero" ref={rootRef}>
      <div className="hero__stage">
        <div className="hero__art" aria-hidden>
          <img src="/images/ui/art-geijutsu.svg" alt="" />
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
        </div>

        <div className="hero__side">
          <HeroSideIcons />
          <p className="hero__jp">{site.japaneseName}</p>
        </div>

        <div className="hero__wordmark">
          <Wordmark />
        </div>
      </div>
    </section>
  )
}
