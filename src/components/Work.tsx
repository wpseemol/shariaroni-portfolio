import { useCallback, useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../data/site'
import { work, type WorkItem } from '../data/work'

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

function WorkMedia({ item }: { item: WorkItem }) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLDivElement>(null)
  const frontRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const rimRef = useRef<HTMLDivElement>(null)
  const blurTlRef = useRef<gsap.core.Timeline | null>(null)

  const pulseBlur = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    if (blurTlRef.current) {
      blurTlRef.current.kill()
      blurTlRef.current = null
    }
    gsap.killTweensOf(stage, 'filter')
    const tl = gsap.timeline({
      onComplete: () => {
        stage.style.removeProperty('filter')
        gsap.set(stage, { clearProps: 'filter' })
        blurTlRef.current = null
      },
    })
    blurTlRef.current = tl
    tl.to(stage, { filter: 'blur(6px)', duration: 0.08, ease: 'power2.out' }).to(stage, {
      filter: 'blur(0px)',
      duration: 0.16,
      ease: 'power2.inOut',
    })
  }, [])

  useEffect(() => {
    const card = cardRef.current
    const stage = stageRef.current
    const back = backRef.current
    const front = frontRef.current
    const glow = glowRef.current
    const rim = rimRef.current

    return () => {
      blurTlRef.current?.kill()
      gsap.killTweensOf([card, stage, back, front, glow, rim])
    }
  }, [])

  const handleEnter = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    pulseBlur()
    if (stageRef.current) {
      gsap.to(stageRef.current, {
        scale: 1.07,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 0.38,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
    if (rimRef.current) {
      gsap.to(rimRef.current, {
        opacity: 1,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }, [pulseBlur])

  const handleMove = useCallback((e: ReactPointerEvent<HTMLAnchorElement>) => {
    const card = cardRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (!blurTlRef.current && stageRef.current?.style.filter) {
      stageRef.current.style.removeProperty('filter')
      gsap.set(stageRef.current, { clearProps: 'filter' })
    }

    const rect = card.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const rx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
    const ry = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100

    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(circle 280px at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 70%)`
    }

    gsap.to(card, {
      x: rx * 9,
      y: ry * 7,
      duration: 0.36,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    if (backRef.current) {
      gsap.to(backRef.current, {
        x: -rx * 7,
        y: -ry * 5,
        rotateY: rx * 3.5,
        rotateX: -ry * 3,
        z: -16,
        opacity: 0.72,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    if (frontRef.current) {
      const sx = (rx * 12).toFixed(1)
      const sy = (ry * 10 + 14).toFixed(1)
      const sb = (20 + Math.abs(rx) * 4).toFixed(1)
      gsap.to(frontRef.current, {
        x: -rx * 24,
        y: -ry * 18,
        rotateY: rx * 8.5,
        rotateX: -ry * 7.5,
        z: 36,
        boxShadow: `${sx}px ${sy}px ${sb}px rgba(0, 0, 0, 0.48)`,
        duration: 0.38,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }, [])

  const handleLeave = useCallback(() => {
    if (blurTlRef.current) {
      blurTlRef.current.kill()
      blurTlRef.current = null
    }
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }
    if (stageRef.current) {
      gsap.killTweensOf(stageRef.current, 'filter')
      stageRef.current.style.removeProperty('filter')
      gsap.set(stageRef.current, { clearProps: 'filter' })
      gsap.to(stageRef.current, {
        scale: 1.04,
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }
    if (backRef.current) {
      gsap.to(backRef.current, {
        x: 0,
        y: 0,
        z: 0,
        rotateX: 0,
        rotateY: 0,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }
    if (frontRef.current) {
      gsap.to(frontRef.current, {
        x: 0,
        y: 0,
        z: 0,
        rotateX: 0,
        rotateY: 0,
        boxShadow: '0px 0px 0px rgba(0, 0, 0, 0)',
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
        onComplete: () => {
          if (!frontRef.current) return
          frontRef.current.style.removeProperty('box-shadow')
          gsap.set(frontRef.current, { clearProps: 'boxShadow' })
        },
      })
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
    if (rimRef.current) {
      gsap.to(rimRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  }, [])

  return (
    <div className="work__media-scroll">
      <a
        ref={cardRef}
        className="work__media"
        href={item.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${item.title} on Behance`}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div ref={stageRef} className="work__media-stage">
          <div ref={backRef} className="work__media-back" aria-hidden>
            <img src={item.image} alt="" width={808} height={632} loading="lazy" decoding="async" />
          </div>
          <div ref={frontRef} className="work__media-front">
            <img
              src={item.fgImage ?? item.image}
              alt={item.title}
              width={808}
              height={632}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div ref={glowRef} className="work__media-glow" aria-hidden />
          <div ref={rimRef} className="work__media-rim" aria-hidden />
        </div>
      </a>
    </div>
  )
}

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
          .timeline({ scrollTrigger: { trigger: root, start: 'top 60%' } })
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
          .fromTo(koi, { rotate: -10, x: -12, y: -24 }, { rotate: 8, x: 14, y: 0, ease: 'sine.inOut' })
          .to(koi, { rotate: -6, x: -8, y: 24, ease: 'sine.inOut' })
      }

      root.querySelectorAll<HTMLElement>('.work__item').forEach((item) => {
        const mediaScroll = item.querySelector('.work__media-scroll')
        const top = item.querySelectorAll('.work__copy-top > *')
        const bottom = item.querySelector('.work__copy-bottom')

        gsap
          .timeline({
            scrollTrigger: { trigger: item, start: 'top 96%', end: 'top 48%', scrub: 0.7 },
          })
          .fromTo(item, { '--line': 0 }, { '--line': 1, ease: 'none' }, 0)
          .fromTo(
            mediaScroll,
            { y: 44, scale: 0.95, opacity: 0.25 },
            { y: 0, scale: 1, opacity: 1, ease: 'power2.out' },
            0,
          )
          .fromTo(
            top,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, ease: 'power2.out' },
            0.08,
          )

        if (bottom) {
          gsap.fromTo(
            bottom,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: { trigger: item, start: 'top 82%', end: 'top 28%', scrub: 0.7 },
            },
          )
        }
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="work" id="work" ref={rootRef}>
      <aside className="work__aside">
        <div className="work__sticky">
          <h2 className="work__heading">
            <span className="work__heading-line">
              <span>Selected</span>
            </span>
            <span className="work__heading-line work__heading-accent">
              <span>work</span>
            </span>
          </h2>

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
            <WorkMedia item={item} />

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
