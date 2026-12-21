import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { howIWork, showcaseRaven, showcaseServices } from '../data/showcase'

gsap.registerPlugin(ScrollTrigger)

export function ServicesShowcase() {
  const rootRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const mm = gsap.matchMedia(root)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.querySelectorAll('.showcase__title > span, .showcase__item-text'), {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      })

      gsap.from(root.querySelector('.showcase__poster'), {
        opacity: 0,
        scale: 0.92,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 75%' },
      })

      gsap.from(root.querySelector('.showcase__raven'), {
        opacity: 0,
        y: -20,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      })

      gsap
        .timeline({ scrollTrigger: { trigger: root.querySelector('.showcase__process'), start: 'top 82%' } })
        .from(root.querySelectorAll('.showcase__how-line > span'), {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.1,
          ease: 'expo.out',
        })
        .from(
          root.querySelector('.showcase__intro'),
          { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' },
          0.2,
        )
        .from(
          root.querySelectorAll('.showcase__step'),
          { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
          0.15,
        )
        .fromTo(
          root.querySelectorAll('.showcase__step'),
          { '--line': 0 },
          { '--line': 1, duration: 1, stagger: 0.1, ease: 'power2.inOut' },
          0.3,
        )
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="showcase" id="process" data-header-theme="dark" ref={rootRef}>
      <img
        className="showcase__raven"
        src={showcaseRaven}
        alt=""
        width={149}
        height={200}
        loading="lazy"
        decoding="async"
      />

      <div className="showcase__top">
        <h2 className="showcase__title">
          <span>Services</span>
        </h2>

        <div className="showcase__poster" style={{ '--i': active } as CSSProperties} aria-hidden>
          <div className="showcase__poster-frame">
            {showcaseServices.map((service, index) => (
              <img
                key={service.title}
                className={`showcase__poster-img${index === active ? ' is-active' : ''}`}
                src={service.poster}
                alt=""
                width={600}
                height={900}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            ))}
          </div>
        </div>

        <ul className="showcase__list">
          {showcaseServices.map((service, index) => (
            <li
              className={`showcase__item${index === active ? ' is-active' : ''}`}
              key={service.title}
              tabIndex={0}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="showcase__item-clip">
                <span className="showcase__item-text">{service.title}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="showcase__process">
        <div className="showcase__aside">
          <h2 className="showcase__how">
            {howIWork.heading.map((line, index) => (
              <span
                className={`showcase__how-line${index === 1 ? ' showcase__how-line--accent' : ''}`}
                key={line}
              >
                <span>{line}</span>
              </span>
            ))}
          </h2>
          <p className="showcase__intro">{howIWork.intro}</p>
        </div>

        <ol className="showcase__steps">
          {howIWork.steps.map((step, index) => (
            <li className="showcase__step" key={step.title}>
              <div className="showcase__step-head">
                <span className="showcase__step-num">{String(index + 1).padStart(2, '0')}</span>
                <img
                  className="showcase__step-icon"
                  src={step.icon}
                  alt=""
                  width={150}
                  height={150}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="showcase__step-title">{step.title}</h3>
              <p className="showcase__step-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
