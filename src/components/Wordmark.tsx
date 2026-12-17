import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { site } from '../data/site'
import { WORDMARK_LETTERS, WORDMARK_VB, type WordmarkPath } from '../data/wordmarkLetters'

function renderPaths(paths: WordmarkPath[]) {
  return paths.map((p, i) => (
    <path
      key={i}
      d={p.d}
      fill={p.fill ?? '#080807'}
      stroke={p.stroke ?? undefined}
      strokeWidth={p.strokeWidth ?? undefined}
    />
  ))
}

/**
 * Sakishiro-style wordmark:
 * - SVG is pointer-events: none
 * - Global pointermove maps X across the hero to letter columns
 * - Hovering anywhere in the hero (including the top) morphs the letter under that column
 * - Custom hover cursor while a letter is active
 */
export function Wordmark() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const solidRefs = useRef<Array<SVGGElement | null>>([])
  const morphRefs = useRef<Array<SVGGElement | null>>([])
  const activeRef = useRef<number | null>(null)
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const { w, h, scale } = WORDMARK_VB

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const coarse =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none), (pointer: coarse)').matches

    const setActive = (next: number | null) => {
      const prev = activeRef.current
      if (prev === next) return
      activeRef.current = next

      if (prev !== null) {
        const solid = solidRefs.current[prev]
        const morph = morphRefs.current[prev]
        if (solid) gsap.to(solid, { opacity: 1, duration: 0.26, ease: 'power2.out', overwrite: true })
        if (morph) gsap.to(morph, { opacity: 0, duration: 0.26, ease: 'power2.out', overwrite: true })
      }

      if (next !== null) {
        const solid = solidRefs.current[next]
        const morph = morphRefs.current[next]
        if (solid) gsap.to(solid, { opacity: 0, duration: 0.24, ease: 'power2.out', overwrite: true })
        if (morph) gsap.to(morph, { opacity: 1, duration: 0.24, ease: 'power2.out', overwrite: true })
        document.documentElement.classList.add('is-wordmark-hover')
      } else {
        document.documentElement.classList.remove('is-wordmark-hover')
      }
    }

    const hitTest = (clientX: number, clientY: number) => {
      const hero = document.getElementById('hero')
      const about = document.getElementById('about')
      if (!wrap) return

      // Pause while intro is animating
      if (wrap.closest('[data-intro-animating="true"]')) {
        setActive(null)
        return
      }

      const heroBox = (hero ?? wrap).getBoundingClientRect()
      const markBox = wrap.getBoundingClientRect()
      const bottom = about
        ? about.getBoundingClientRect().top
        : heroBox.bottom

      const inX = clientX >= heroBox.left && clientX <= heroBox.right
      const inY = clientY >= heroBox.top && clientY < bottom

      if (markBox.width <= 0 || !inX || !inY) {
        setActive(null)
        return
      }

      // Map hero-relative X into wordmark viewBox columns (sakishiro behavior)
      const viewX = ((clientX - markBox.left) / markBox.width) * WORDMARK_VB.w
      if (viewX < 0 || viewX > WORDMARK_VB.w) {
        setActive(null)
        return
      }

      const index = WORDMARK_LETTERS.findIndex(
        (letter) => viewX >= letter.colMin && viewX <= letter.colMax,
      )
      setActive(index >= 0 ? index : null)
    }

    // Touch / no-hover: gentle auto-cycle like sakishiro
    if (coarse) {
      const pick = (except: number | null) => {
        const n = WORDMARK_LETTERS.length
        if (n <= 2) return 0
        const opts: number[] = []
        for (let i = 0; i < n; i++) {
          if (i !== except && i !== ((except ?? -2) + 1) % n) opts.push(i)
        }
        return opts[Math.floor(Math.random() * opts.length)] ?? 0
      }
      const start = window.setTimeout(() => setActive(pick(null)), 400)
      const interval = window.setInterval(() => setActive(pick(activeRef.current)), 1200)
      return () => {
        window.clearTimeout(start)
        window.clearInterval(interval)
        setActive(null)
        gsap.killTweensOf(solidRefs.current)
        gsap.killTweensOf(morphRefs.current)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pointerRef.current = { x: e.clientX, y: e.clientY }
      hitTest(e.clientX, e.clientY)
    }

    const onScroll = () => {
      const p = pointerRef.current
      if (p) hitTest(p.x, p.y)
    }

    const onLeave = () => {
      pointerRef.current = null
      setActive(null)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onScroll, { passive: true })
    window.addEventListener('blur', onLeave)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onScroll)
      window.removeEventListener('blur', onLeave)
      document.removeEventListener('pointerleave', onLeave)
      setActive(null)
      gsap.killTweensOf(solidRefs.current)
      gsap.killTweensOf(morphRefs.current)
    }
  }, [])

  return (
    <div
      className="wordmark"
      ref={wrapRef}
      aria-label={site.brandFull}
      role="img"
    >
      <svg
        className="wordmark__svg"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <g transform={`scale(${scale})`}>
          <g data-layer="solid">
            {WORDMARK_LETTERS.map((letter, i) => (
              <g
                key={`solid-${letter.char}-${i}`}
                className="wordmark__solid wordmark__letter"
                ref={(el) => {
                  solidRefs.current[i] = el
                }}
                transform={`translate(${letter.x} 0)`}
                style={{ opacity: 1 }}
              >
                {renderPaths(letter.solid)}
              </g>
            ))}
          </g>

          <g data-layer="hover">
            {WORDMARK_LETTERS.map((letter, i) => (
              <g
                key={`morph-${letter.char}-${i}`}
                transform={`translate(${letter.x + letter.hoverOffsetX} 0)`}
                style={{ pointerEvents: 'none' }}
              >
                <g
                  className="wordmark__morph"
                  ref={(el) => {
                    morphRefs.current[i] = el
                  }}
                  style={{ opacity: 0 }}
                >
                  {renderPaths(letter.hover)}
                </g>
              </g>
            ))}
          </g>
        </g>
        <title>{site.brandFull}</title>
      </svg>
    </div>
  )
}
