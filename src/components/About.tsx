import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

const PROFILE_SRC = '/shariaroni_images/profile-shariar.webp'

export function About() {
  const rootRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const media = mediaRef.current
    const image = imageRef.current
    if (!root || !media || !image) return

    const ctx = gsap.context(() => {
      const bits = root.querySelectorAll('[data-reveal]')
      gsap.set(bits, { opacity: 0, y: 28 })
      gsap.to(bits, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 70%',
        },
      })

      gsap.fromTo(
        image,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: media,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about" id="about" ref={rootRef}>
      <div className="about__inner">
        <div className="about__media" ref={mediaRef} data-reveal>
          <img
            ref={imageRef}
            className="about__photo"
            src={PROFILE_SRC}
            alt={`${site.name} portrait`}
            width={562}
            height={630}
            decoding="async"
          />
        </div>

        <div className="about__copy">
          <h2 className="about__heading" data-reveal>
            About me
          </h2>

          <p className="about__intro" data-reveal>
            Hi There!
            <br />
            I&apos;m <span>{site.name}</span>
          </p>

          <ul className="about__tags" data-reveal>
            {site.aboutTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {site.aboutParagraphs.map((paragraph) => (
            <p className="about__body" data-reveal key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
