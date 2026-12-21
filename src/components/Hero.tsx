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
      const lines = root.querySelectorAll('.hero__headline-line > span')
      const subtitle = root.querySelector('.hero__subtitle')
      const jp = root.querySelector('.hero__jp')
      const ink = root.querySelector('.hero__ink')
      const art = root.querySelector('.hero__art')
      const mask = root.querySelector('.hero__mask')
      const wordmark = root.querySelector('.wordmark')
      const wordmarkLetters = root.querySelectorAll('.wordmark__solid')

      gsap.set(lines, { yPercent: 115 })
      gsap.set([subtitle, jp], { opacity: 0, y: 24 })
      gsap.set([art, mask, ink], { opacity: 0, filter: 'blur(14px)', scale: 0.96 })
      gsap.set(wordmarkLetters, { opacity: 0, y: 64 })
      if (wordmark) gsap.set(wordmark, { opacity: 1 })

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.set([art, mask, ink], { clearProps: 'filter,transform' })
          root.removeAttribute('data-intro-animating')
        },
      })

      tl.to([art, mask], { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1.25 }, 0.08)
        .to(ink, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1.1 }, 0.2)
        .to(lines, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: 'power4.out' }, 0.18)
        .to(subtitle, { opacity: 1, y: 0, duration: 0.8 }, 0.45)
        .to(jp, { opacity: 1, y: 0, duration: 0.8 }, 0.45)
        .to(wordmarkLetters, { opacity: 1, y: 0, duration: 0.85, stagger: 0.035, ease: 'power4.out' }, 0.32)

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
              <span className="hero__headline-line hero__headline-line--accent">
                <span>{site.tagline.line1}</span>
              </span>
              <span className="hero__headline-line">
                <span>{site.tagline.line2}</span>
              </span>
              <span className="hero__headline-line">
                <span>{site.tagline.line3}</span>
              </span>
            </h1>
            <p className="hero__subtitle">{site.subtitle}</p>
          </div>

          <div className="hero__side">
            <HeroSideIcons />
            <p className="hero__jp">{site.japaneseName}</p>
          </div>
        </div>

        <div className="hero__wordmark">
          <Wordmark />
        </div>
      </div>
    </section>
  )
}
