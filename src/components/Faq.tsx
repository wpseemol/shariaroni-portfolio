import { useEffect, useId, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { faq } from '../data/faq'
import { site } from '../data/site'
import { RollText } from './RollText'

gsap.registerPlugin(ScrollTrigger)

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

export function Faq() {
  const rootRef = useRef<HTMLElement>(null)
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const openIndexRef = useRef<number | null>(0)
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    // Closed panels collapse; the first one stays open.
    panelRefs.current.forEach((panel, index) => {
      if (!panel) return
      if (index === openIndexRef.current) gsap.set(panel, { height: 'auto', opacity: 1 })
      else gsap.set(panel, { height: 0, opacity: 0 })
    })

    const mm = gsap.matchMedia(root)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.querySelectorAll('.faq__heading-line > span'), {
        yPercent: 115,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      })

      gsap.from(root.querySelectorAll('.faq__cta > *'), {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 70%' },
      })

      gsap.from(root.querySelectorAll('.faq__item'), {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 75%' },
      })
    })

    return () => mm.revert()
  }, [])

  const animatePanel = (index: number, open: boolean) => {
    const panel = panelRefs.current[index]
    if (!panel) return
    const inner = panel.querySelector<HTMLElement>('.faq__panel-inner')
    gsap.killTweensOf(panel)
    if (inner) gsap.killTweensOf(inner)

    if (open) {
      gsap.set(panel, { height: 'auto', opacity: 1 })
      const target = panel.offsetHeight
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        {
          height: target,
          opacity: 1,
          duration: 0.48,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(panel, { height: 'auto' })
          },
        },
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

    gsap.to(panel, { height: 0, opacity: 0, duration: 0.36, ease: 'power3.inOut' })
    if (inner) gsap.to(inner, { y: -8, opacity: 0, duration: 0.24, ease: 'power2.in' })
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
    <section className="faq" id="faq" data-header-theme="dark" ref={rootRef}>
      <div className="faq__aside">
        <h2 className="faq__heading">
          {faq.heading.map((line) => (
            <span className="faq__heading-line" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h2>

        <div className="faq__cta">
          <img
            className="faq__photo"
            src={faq.photo}
            alt="Shariar Oni"
            width={463}
            height={571}
            loading="lazy"
            decoding="async"
          />
          <p className="faq__cta-text">
            {faq.cta.text.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <a className="faq__btn roll-host" href={site.contactHref}>
            <span className="faq__btn-label">
              <RollText>{faq.cta.label}</RollText>
            </span>
            <span className="faq__btn-icon">
              <RollText>
                <ArrowUpRightIcon />
              </RollText>
            </span>
          </a>
        </div>
      </div>

      <div className="faq__list">
        {faq.items.map((item, index) => {
          const open = openIndex === index
          const hot = activeIndex === index
          const panelId = `${baseId}-answer-${index}`

          return (
            <div
              className={`faq__item${hot ? ' is-hot' : ''}${open ? ' is-open' : ''}`}
              key={item.question}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <button
                type="button"
                className="faq__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
              >
                <span className="faq__bg" aria-hidden />
                <span className="faq__question">{item.question}</span>
                <span className="faq__mark" aria-hidden>
                  <span />
                </span>
              </button>

              <div
                className="faq__panel"
                id={panelId}
                role="region"
                aria-hidden={!open}
                ref={(node) => {
                  panelRefs.current[index] = node
                }}
              >
                <div className="faq__panel-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
