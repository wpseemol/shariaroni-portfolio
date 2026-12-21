import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { markPreloaderSeen, setSiteReady, showPreloader } from '../lib/intro'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'

const MIN_DURATION = 2.2
const MAX_WAIT_MS = 7000

const MASK_PATHS = [
  // horns
  'M34 70C26 50 14 30 16 6c6 20 18 38 30 52',
  'M86 70c8-20 20-40 18-64-6 20-18 38-30 52',
  // head + jaw
  'M30 66c4-14 56-14 60 0',
  'M30 66c-8 18-10 38-4 54 4 12 10 30 20 48 6 10 22 10 28 0 10-18 16-36 20-48 6-16 4-36-4-54',
  // forehead mark, brows, eyes
  'M60 66l-6 14 6 8 6-8z',
  'M34 92c10-8 18-6 24 4',
  'M86 92c-10-8-18-6-24 4',
  'M38 100c6-4 14-2 18 4-6 2-14 2-18-4z',
  'M82 100c-6-4-14-2-18 4 6 2 14 2 18-4z',
  // nose + cheeks
  'M56 108c2 8-2 12 0 16 2 2 6 2 8 0 2-4-2-8 0-16',
  'M30 114c6 8 8 14 6 20',
  'M90 114c-6 8-8 14-6 20',
  // mouth, teeth, fangs, chin
  'M34 132c10 8 42 8 52 0-4 18-14 30-26 30s-22-12-26-30z',
  'M40 140c10 6 30 6 40 0',
  'M44 138l4 12 2-10',
  'M76 138l-4 12-2-10',
  'M50 170c6 4 14 4 20 0',
]

function Counter() {
  return (
    <span className="preloader__count" aria-hidden>
      {[100, 10, 1].map((place) => (
        <span className="preloader__digit" data-place={place} key={place}>
          <span className="preloader__digit-strip">
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
      <span>%</span>
    </span>
  )
}

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(showPreloader)

  useEffect(() => {
    const root = rootRef.current
    if (!visible || !root) {
      document.documentElement.classList.remove('is-preloading')
      unlockScroll('preloader')
      setSiteReady()
      return
    }

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    lockScroll('preloader')

    const state = { p: 0 }
    const lines = root.querySelectorAll<SVGPathElement>('.preloader__mask path')
    const digits = Array.from(root.querySelectorAll<HTMLElement>('.preloader__digit'))
    const render = () => {
      const value = Math.round(state.p)
      digits.forEach((digit) => {
        const place = Number(digit.dataset.place)
        digit.hidden = place > 1 && value < place
        const strip = digit.firstElementChild as HTMLElement
        strip.style.transform = `translateY(${-(Math.floor(value / place) % 10) * 10}%)`
      })
      root.setAttribute('aria-label', `Loading ${value}%`)
      root.style.setProperty('--p', String(state.p / 100))
      lines.forEach((line) => line.style.setProperty('stroke-dashoffset', String(1 - state.p / 100)))
    }

    const crawl = gsap.to(state, { p: 86, duration: MIN_DURATION, ease: 'power2.out', onUpdate: render })

    let finished = false
    let cancelled = false
    let exitTl: gsap.core.Timeline | null = null

    const finish = () => {
      if (finished || cancelled) return
      finished = true
      crawl.kill()
      exitTl = gsap
        .timeline({
          onComplete: () => {
            markPreloaderSeen()
            document.documentElement.classList.remove('is-preloading')
            unlockScroll('preloader')
            setVisible(false)
          },
        })
        .to(state, { p: 100, duration: 0.55, ease: 'power2.inOut', onUpdate: render })
        .to(root.querySelector('.preloader__inner'), { y: -24, opacity: 0, duration: 0.5, ease: 'power3.in' }, '+=0.15')
        .add(() => setSiteReady(), '-=0.1')
        .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.95, ease: 'expo.inOut' }, '-=0.2')
    }

    const minDelay = new Promise<void>((resolve) => window.setTimeout(resolve, MIN_DURATION * 1000))
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', () => resolve(), { once: true })
    })
    const fontsLoaded = document.fonts?.ready.then(() => undefined) ?? Promise.resolve()
    const timeout = window.setTimeout(finish, MAX_WAIT_MS)

    void Promise.all([minDelay, pageLoaded, fontsLoaded]).then(finish)

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
      crawl.kill()
      exitTl?.kill()
      gsap.killTweensOf(state)
      unlockScroll('preloader')
    }
  }, [visible])

  if (!visible) return null

  return (
    <div className="preloader" ref={rootRef} role="status" aria-live="polite" aria-label="Loading 0%">
      <div className="preloader__inner">
        <svg className="preloader__mask" viewBox="8 0 104 182" fill="none" aria-hidden>
          {MASK_PATHS.map((d) => (
            <path d={d} key={d} pathLength={1} />
          ))}
        </svg>
        <span className="preloader__bar" aria-hidden>
          <span />
        </span>
        <Counter />
      </div>
    </div>
  )
}
