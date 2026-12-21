import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brands } from '../data/brands'

gsap.registerPlugin(ScrollTrigger)

export function Brands() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const mm = gsap.matchMedia(root)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.querySelector('.brands__title > span'), {
        yPercent: 110,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 85%' },
      })

      gsap.from(root.querySelectorAll('.brands__logo'), {
        y: 36,
        scale: 0.9,
        opacity: 0,
        duration: 0.9,
        stagger: { each: 0.06, grid: 'auto', from: 'start' },
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 75%' },
      })

      gsap.from(root.querySelectorAll('.brands__name'), {
        y: 14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 75%' },
      })

      gsap.fromTo(root.querySelectorAll('.brands__item'), { '--line': 0 }, {
        '--line': 1,
        duration: 1.1,
        stagger: 0.05,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="brands" id="brands" ref={rootRef} aria-labelledby="brands-title">
      <h2 className="brands__title" id="brands-title">
        <span>Brands I’ve worked with</span>
      </h2>

      <ul className="brands__grid">
        {brands.map((brand) => (
          <li className="brands__item" key={brand.name}>
            <div className="brands__logo">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={brand.width}
                height={brand.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="brands__name">{brand.name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
