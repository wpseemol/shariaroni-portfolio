import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { story } from '../data/story'
import { site } from '../data/site'
import { RollText } from './RollText'

gsap.registerPlugin(ScrollTrigger)

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/* Sizes in vw, measured from the 1024px reference frames. */
const IMG_W = [1.75, 13.4]
const IMG_H = [1.95, 16.2]
const GAP = [12.7, 0]
const REVEAL_SOFTNESS = 0.35

const maxDistance = Math.max(story.left.length, story.right.length)

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

export function Story() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const media = root.querySelector<HTMLElement>('.story__media')
    const gap = root.querySelector<HTMLElement>('.story__gap')
    const teapot = root.querySelector<HTMLElement>('.story__teapot')
    const copy = root.querySelector<HTMLElement>('.story__copy')
    const shade = root.querySelector<HTMLElement>('.story__shade')
    const title = root.querySelector<HTMLElement>('.story__title')
    const [leftPart, rightPart] = Array.from(root.querySelectorAll<HTMLElement>('.story__part'))
    const frames = Array.from(root.querySelectorAll<HTMLElement>('.story__frame'))
    const letters = Array.from(root.querySelectorAll<HTMLElement>('.story__char')).map((el) => ({
      el,
      d: Number(el.dataset.d) / maxDistance,
    }))
    if (!media || !gap || !teapot || !copy || !shade || !title || !leftPart || !rightPart) return

    let currentFrame = -1
    let lastP = 0
    // Smaller screens enlarge the centre image via the --story-img-scale CSS variable.
    let imgScale = 1
    const readScale = () => {
      imgScale = Number.parseFloat(getComputedStyle(root).getPropertyValue('--story-img-scale')) || 1
    }
    readScale()

    const render = (p: number) => {
      lastP = p
      const grow = seg(p, 0, 0.85)
      media.style.width = `${lerp(IMG_W[0], IMG_W[1], grow) * imgScale}vw`
      media.style.height = `${lerp(IMG_H[0], IMG_H[1], grow) * imgScale}vw`
      gap.style.width = `${lerp(GAP[0], GAP[1], grow)}vw`

      // Keep the gap (where letters emerge) on the image centre, easing to a centred headline as it closes.
      const shift = ((rightPart.offsetWidth - leftPart.offsetWidth) / 2) * (1 - grow)
      title.style.transform = `translate(${shift.toFixed(2)}px, -50%)`

      const frame = Math.min(frames.length - 1, Math.floor(seg(p, 0, 0.88) * frames.length))
      if (frame !== currentFrame) {
        frames[currentFrame]?.classList.remove('is-active')
        frames[frame]?.classList.add('is-active')
        currentFrame = frame
      }

      const front = lerp(-0.02, 1 + REVEAL_SOFTNESS, seg(p, 0.02, 0.82))
      for (const { el, d } of letters) {
        el.style.opacity = String(clamp01((front - d) / REVEAL_SOFTNESS))
      }

      teapot.style.opacity = String(seg(p, 0.3, 0.52))

      const c = seg(p, 0.34, 0.62)
      copy.style.opacity = String(c)
      copy.style.filter = c >= 1 ? 'none' : `blur(${((1 - c) * 8).toFixed(2)}px)`
      copy.style.transform = `translate(-50%, ${((1 - c) * 1.2).toFixed(3)}vw)`

      shade.style.opacity = String(lerp(0, 0.42, seg(p, 0, 0.7)))
    }

    const mm = gsap.matchMedia(root)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const state = { p: 0 }
      render(0)
      gsap.to(state, {
        p: 1,
        ease: 'none',
        onUpdate: () => render(state.p),
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      render(1)
    })

    const onResize = () => {
      readScale()
      render(lastP)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      mm.revert()
    }
  }, [])

  const renderChars = (text: string, side: 'left' | 'right') =>
    Array.from(text).map((ch, i) => {
      const d = side === 'left' ? text.length - i : i + 1
      const accent = side === 'right' && i >= story.accentFrom
      return (
        <span
          key={`${side}-${i}`}
          className={`story__char${accent ? ' story__char--accent' : ''}`}
          data-d={d}
          aria-hidden
        >
          {ch}
        </span>
      )
    })

  return (
    <section className="story" id="story" data-header-theme="dark" ref={rootRef}>
      <img
        className="story__bg"
        src={story.background}
        alt=""
        width={1600}
        height={879}
        loading="lazy"
        decoding="async"
      />
      <div className="story__shade" aria-hidden />

      <img
        className="story__teapot"
        src={story.teapot}
        alt=""
        width={149}
        height={200}
        loading="lazy"
        decoding="async"
      />

      <div className="story__media" aria-hidden>
        {story.frames.map((src, index) => (
          <img
            key={src}
            className={`story__frame${index === 0 ? ' is-active' : ''}`}
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ))}
      </div>

      <h2 className="story__title">
        <span className="sr-only">
          {story.left}
          {story.right}
        </span>
        <span className="story__part">{renderChars(story.left, 'left')}</span>
        <span className="story__gap" aria-hidden />
        <span className="story__part">{renderChars(story.right, 'right')}</span>
      </h2>

      <div className="story__copy">
        <p className="story__body">{story.body}</p>
        <a className="story__btn roll-host" href={site.contactHref}>
          <span className="story__btn-label">
            <RollText>{story.cta}</RollText>
          </span>
          <span className="story__btn-icon">
            <RollText>
              <ArrowUpRightIcon />
            </RollText>
          </span>
        </a>
      </div>
    </section>
  )
}
