import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../data/site'
import { work } from '../data/work'

gsap.registerPlugin(ScrollTrigger)

const KOI_SRC = '/shariaroni_images/imgi_37_2a461.svg'

const SOCIAL_ICONS: ReadonlyArray<{ label: string; href: string; icon: ReactNode }> = [
  {
    label: 'Behance',
    href: site.socials.behance,
    icon: <img src="/shariaroni_images/imgi_38_eb258.svg" alt="" />,
  },
  {
    label: 'LinkedIn',
    href: site.socials.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: site.socials.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-1.8c-2.92.63-3.54-1.4-3.54-1.4-.48-1.22-1.17-1.55-1.17-1.55-.95-.65.08-.64.08-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.66-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.1-.27-.47-1.34.1-2.78 0 0 .88-.28 2.89 1.07a10 10 0 0 1 5.25 0c2-1.35 2.89-1.07 2.89-1.07.57 1.44.21 2.51.1 2.78.68.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.32.72.96.72 1.94v2.88c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: site.socials.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

export function Work() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const mm = gsap.matchMedia(root)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        root.querySelectorAll('.work__heading-line > span'),
        { yPercent: 110, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          ease: 'none',
          stagger: 0.15,
          scrollTrigger: { trigger: root, start: 'top 95%', end: 'top 45%', scrub: 0.8 },
        },
      )

      const explore = root.querySelector('.work__explore')
      if (explore) {
        gsap
          .timeline({ scrollTrigger: { trigger: root, start: 'top 40%' } })
          .from(explore.children, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
          })
          .from(
            explore.querySelectorAll('.work__social'),
            {
              scale: 0.4,
              rotate: -25,
              opacity: 0,
              duration: 0.7,
              stagger: 0.07,
              ease: 'back.out(2)',
            },
            0.3,
          )
      }

      const koi = root.querySelector('.work__koi')
      if (koi) {
        gsap
          .timeline({
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          })
          .fromTo(koi, { rotate: -10, x: -12, y: -30 }, { rotate: 8, x: 14, y: 0, ease: 'sine.inOut' })
          .to(koi, { rotate: -6, x: -8, y: 30, ease: 'sine.inOut' })
      }

      root.querySelectorAll<HTMLElement>('.work__item').forEach((item) => {
        const media = item.querySelector('.work__media')
        const image = item.querySelector('.work__media img')
        const top = item.querySelectorAll('.work__copy-top > *')
        const bottom = item.querySelector('.work__copy-bottom')

        gsap
          .timeline({
            scrollTrigger: { trigger: item, start: 'top 98%', end: 'top 45%', scrub: 0.8 },
          })
          .fromTo(item, { '--line': 0 }, { '--line': 1, ease: 'none' }, 0)
          .fromTo(
            media,
            { clipPath: 'inset(16% 12% 16% 0% round 18px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'power2.out' },
            0,
          )
          .fromTo(image, { scale: 1.3 }, { scale: 1, ease: 'power2.out' }, 0)
          .fromTo(
            top,
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, ease: 'power2.out' },
            0.1,
          )

        if (bottom) {
          gsap.fromTo(
            bottom,
            { y: 90, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: { trigger: item, start: 'top 80%', end: 'top 25%', scrub: 0.8 },
            },
          )
        }

        gsap.fromTo(
          image,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="work" id="work" ref={rootRef}>
      <aside className="work__aside">
        <h2 className="work__heading">
          <span className="work__heading-line">
            <span>Selected</span>
          </span>
          <span className="work__heading-line work__heading-accent">
            <span>work</span>
          </span>
        </h2>

        <div className="work__sticky">
          <img className="work__koi" src={KOI_SRC} alt="" width={224} height={300} />

          <div className="work__explore">
            <h3 className="work__explore-title">Explore more on</h3>
            <p className="work__explore-text">
              More projects, design experiments and case studies live on my social pages.
            </p>
            <ul className="work__socials">
              {SOCIAL_ICONS.map((social) => (
                <li key={social.label}>
                  <a
                    className="work__social"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      <ol className="work__list">
        {work.map((item) => (
          <li className="work__item" key={item.id}>
            <a
              className="work__media"
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title} on Behance`}
            >
              <img src={item.image} alt={item.title} width={808} height={632} loading="lazy" />
            </a>

            <div className="work__copy">
              <div className="work__copy-top">
                <ul className="work__tags">
                  {item.tags.map((tag) => (
                    <li className="work__tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <h3 className="work__title">
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                </h3>
                <p className="work__text">{item.summary}</p>
              </div>

              <div className="work__copy-bottom">
                <span className="work__tag">{item.detailTag}</span>
                <p className="work__text">{item.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
