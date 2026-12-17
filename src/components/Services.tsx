import { useEffect, useId, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience, services } from '../data/services'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  )
}

export function Services() {
  const rootRef = useRef<HTMLElement>(null)
  const cvRef = useRef<HTMLAnchorElement>(null)
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const openIndexRef = useRef<number | null>(null)
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const bits = root.querySelectorAll('[data-reveal]')
      gsap.set(bits, { opacity: 0, y: 28 })
      gsap.to(bits, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 70%',
        },
      })

      panelRefs.current.forEach((panel) => {
        if (!panel) return
        gsap.set(panel, { height: 0, opacity: 0 })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const cv = cvRef.current
    if (!cv) return

    const labelCurrent = cv.querySelector<HTMLElement>('[data-cv-label="current"]')
    const labelIncoming = cv.querySelector<HTMLElement>('[data-cv-label="incoming"]')
    const iconCurrent = cv.querySelector<HTMLElement>('[data-cv-icon="current"]')
    const iconIncoming = cv.querySelector<HTMLElement>('[data-cv-icon="incoming"]')
    if (!labelCurrent || !labelIncoming || !iconCurrent || !iconIncoming) return

    const parts = [labelCurrent, labelIncoming, iconCurrent, iconIncoming]
    gsap.set([labelIncoming, iconIncoming], { yPercent: -110, opacity: 0 })
    gsap.set([labelCurrent, iconCurrent], { yPercent: 0, opacity: 1 })

    const enter = () => {
      gsap.killTweensOf(parts)
      gsap.to([labelCurrent, iconCurrent], {
        yPercent: 110,
        opacity: 0,
        duration: 0.38,
        ease: 'power3.inOut',
        stagger: 0.04,
      })
      gsap.fromTo(
        [labelIncoming, iconIncoming],
        { yPercent: -110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.38,
          ease: 'power3.inOut',
          stagger: 0.04,
        },
      )
    }

    const leave = () => {
      gsap.killTweensOf(parts)
      gsap.to([labelIncoming, iconIncoming], {
        yPercent: -110,
        opacity: 0,
        duration: 0.34,
        ease: 'power3.inOut',
        stagger: 0.03,
      })
      gsap.fromTo(
        [labelCurrent, iconCurrent],
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.34,
          ease: 'power3.inOut',
          stagger: 0.03,
        },
      )
    }

    cv.addEventListener('pointerenter', enter)
    cv.addEventListener('pointerleave', leave)
    return () => {
      cv.removeEventListener('pointerenter', enter)
      cv.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(parts)
    }
  }, [])

  const animatePanel = (index: number, open: boolean) => {
    const panel = panelRefs.current[index]
    if (!panel) return
    const inner = panel.querySelector<HTMLElement>('.experience__panel-inner')
    gsap.killTweensOf(panel)
    if (inner) gsap.killTweensOf(inner)

    if (open) {
      gsap.set(panel, { height: 'auto', opacity: 1 })
      const target = panel.offsetHeight
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: target, opacity: 1, duration: 0.48, ease: 'power3.inOut' },
      )
      if (inner) {
        gsap.fromTo(
          inner,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, delay: 0.06, ease: 'power2.out' },
        )
      }
      return
    }

    gsap.to(panel, {
      height: 0,
      opacity: 0,
      duration: 0.36,
      ease: 'power3.inOut',
    })
    if (inner) {
      gsap.to(inner, { y: -8, opacity: 0, duration: 0.24, ease: 'power2.in' })
    }
  }

  const toggleItem = (index: number) => {
    const prev = openIndexRef.current
    const next = prev === index ? null : index

    if (prev !== null && prev !== next) animatePanel(prev, false)
    if (next !== null) animatePanel(next, true)
    else if (prev === index) animatePanel(index, false)

    openIndexRef.current = next
    setOpenIndex(next)
  }

  const activeIndex = hoverIndex ?? openIndex

  return (
    <section className="services" id="services" data-header-theme="dark" ref={rootRef}>
      <div className="services__grid">
        {services.map((item) => (
          <article className="services__card" key={item.title} data-reveal>
            <img className="services__icon" src={item.icon} alt="" width={250} height={250} />
            <h3 className="services__title">{item.title}</h3>
            <p className="services__body">{item.body}</p>
          </article>
        ))}
      </div>

      <div className="experience">
        <div className="experience__aside" data-reveal>
          <h2 className="experience__heading">
            <span>Experience</span>
            <span>{experience.yearsLabel}</span>
          </h2>

          <a
            className="experience__cv"
            href={site.cvHref}
            target="_blank"
            rel="noreferrer"
            ref={cvRef}
          >
            <span className="experience__cv-label">
              <span className="experience__cv-swap">
                <span className="experience__cv-swap-item" data-cv-label="current">
                  Download CV
                </span>
                <span className="experience__cv-swap-item" data-cv-label="incoming" aria-hidden>
                  Download CV
                </span>
              </span>
            </span>
            <span className="experience__cv-icon">
              <span className="experience__cv-swap experience__cv-swap--icon">
                <span className="experience__cv-swap-item" data-cv-icon="current">
                  <DownloadIcon />
                </span>
                <span className="experience__cv-swap-item" data-cv-icon="incoming" aria-hidden>
                  <DownloadIcon />
                </span>
              </span>
            </span>
          </a>
        </div>

        <div className="experience__list" data-reveal>
          {experience.items.map((item, index) => {
            const open = openIndex === index
            const hot = activeIndex === index
            const panelId = `${baseId}-details-${index}`

            return (
              <div
                className={`experience__item${hot ? ' is-hot' : ''}${open ? ' is-open' : ''}`}
                key={`${item.role}-${item.company}`}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <button
                  type="button"
                  className="experience__trigger"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span className="experience__bg" aria-hidden />

                  <span className="experience__role">
                    <span className="experience__role-title">{item.role}</span>
                    <span className="experience__role-company">{item.company}</span>
                  </span>

                  <span className="experience__dates">{item.dates}</span>

                  <span className="experience__mark" aria-hidden>
                    <span />
                  </span>
                </button>

                <div
                  className="experience__panel"
                  id={panelId}
                  role="region"
                  aria-hidden={!open}
                  ref={(node) => {
                    panelRefs.current[index] = node
                  }}
                >
                  <div className="experience__panel-inner">
                    <p>{item.summary}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
