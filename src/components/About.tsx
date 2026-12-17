import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../data/site'
import { UiDesignObject } from './UiDesignObject'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const bits = root.querySelectorAll('[data-reveal]')
      gsap.set(bits, { opacity: 0, y: 32 })
      gsap.to(bits, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about" id="about" ref={rootRef}>
      <div className="about__inner">
        <div className="about__copy">
          <p className="about__eyebrow" data-reveal>
            About
          </p>
          <h2 className="about__title" data-reveal>
            Design that
            <br />
            <span>feels inevitable</span>
          </h2>
          <p className="about__body" data-reveal>
            {site.about}
          </p>
          <ul className="about__meta" data-reveal>
            <li>
              <span>Role</span>
              <strong>{site.role}</strong>
            </li>
            <li>
              <span>Experience</span>
              <strong>7+ years</strong>
            </li>
            <li>
              <span>Based</span>
              <strong>{site.location}</strong>
            </li>
          </ul>
        </div>

        <div className="about__stage" data-reveal>
          <UiDesignObject />
          <p className="about__hint">Move your cursor — layers respond</p>
        </div>
      </div>
    </section>
  )
}
