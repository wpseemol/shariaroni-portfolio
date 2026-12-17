import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

const PROFILE_SRC = '/shariaroni_images/profile-shariar.webp'
const KATANA_SRC = '/shariaroni_images/imgi_6_f700a.svg'

const STACK_ICONS = [
  { src: '/shariaroni_images/imgi_7_22388.svg', label: 'Adobe' },
  { src: '/shariaroni_images/imgi_8_41400.svg', label: 'Photoshop' },
  { src: '/shariaroni_images/imgi_9_7aa74.svg', label: 'Illustrator' },
  { src: '/shariaroni_images/imgi_10_7475b.svg', label: 'After Effects' },
  { src: '/shariaroni_images/imgi_11_6080a.svg', label: 'Premiere' },
  { src: '/shariaroni_images/imgi_12_c803e.svg', label: 'Figma' },
  { src: '/shariaroni_images/imgi_13_9514a.svg', label: 'Blender' },
  { src: '/shariaroni_images/imgi_14_11f57.svg', label: 'Notion' },
  { src: '/shariaroni_images/imgi_15_ef49f.svg', label: 'Framer' },
  { src: '/shariaroni_images/imgi_16_5d803.svg', label: 'Webflow' },
  { src: '/shariaroni_images/imgi_17_1e694.svg', label: 'Spline' },
  { src: '/shariaroni_images/imgi_18_30f55.svg', label: 'Midjourney' },
  { src: '/shariaroni_images/imgi_19_b0a93.svg', label: 'Cursor' },
  { src: '/shariaroni_images/imgi_20_fe046.svg', label: 'VS Code' },
  { src: '/shariaroni_images/imgi_21_502f1.svg', label: 'GitHub' },
] as const

function BioCopy() {
  return (
    <>
      {site.aboutParagraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 28)}>{paragraph}</p>
      ))}
    </>
  )
}

export function About() {
  const rootRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const litRef = useRef<HTMLDivElement>(null)
  const smartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const media = mediaRef.current
    const image = imageRef.current
    const lit = litRef.current
    const smart = smartRef.current
    if (!root || !media || !image || !lit || !smart) return

    const setMask = (progress: number) => {
      const solid = Math.min(100, progress * 105)
      const fade = Math.min(100, solid + 32)
      const mask = `linear-gradient(120deg, #000 0%, #000 ${solid}%, transparent ${fade}%)`
      lit.style.webkitMaskImage = mask
      lit.style.maskImage = mask
    }

    setMask(0)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: -14 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: media,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      ScrollTrigger.create({
        trigger: smart,
        start: 'top 78%',
        end: 'bottom 28%',
        scrub: true,
        onUpdate: (self) => setMask(self.progress),
      })

      const bits = root.querySelectorAll('[data-reveal]')
      gsap.set(bits, { opacity: 0, y: 36 })
      gsap.to(bits, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.07,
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
    <section className="about" id="about" data-header-theme="dark" ref={rootRef}>
      <img className="about__katana" src={KATANA_SRC} alt="" aria-hidden />

      <div className="about__inner">
        <div className="about__media" ref={mediaRef}>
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
          <div className="about__lead">
            <h2 className="about__heading" data-reveal>
              About me
            </h2>

            <div className="about__identity" data-reveal>
              <p className="about__intro">
                Hi There!
                <br />
                I&apos;m <span>{site.name}</span>
              </p>

              <ul className="about__tags">
                {site.aboutTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about__smart" ref={smartRef} data-reveal>
            <div className="about__smart-dim" aria-hidden>
              <BioCopy />
            </div>
            <div className="about__smart-lit" ref={litRef}>
              <BioCopy />
            </div>
          </div>

          <div className="about__stack" data-reveal>
            <p className="about__stack-label">My stack:</p>
            <ul className="about__stack-grid">
              {STACK_ICONS.map((icon) => (
                <li key={icon.src}>
                  <img src={icon.src} alt={icon.label} width={48} height={48} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
