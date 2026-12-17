import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { site } from '../data/site'
import { HERO_CYCLE_EVENT } from '../data/heroCycle'
import { WORDMARK_LETTERS, WORDMARK_VB, type WordmarkPath } from '../data/wordmarkLetters'

function renderPaths(paths: WordmarkPath[]) {
  return paths.map((p, i) => (
    <path
      key={i}
      d={p.d}
      fill={p.fill ?? '#080807'}
      stroke={p.stroke ?? undefined}
      strokeWidth={p.strokeWidth ?? undefined}
      fillRule={p.fillRule ?? undefined}
    />
  ))
}

/**
 * Sakishiro-style wordmark:
 * - Desktop: pointer columns morph letters
 * - Touch / coarse: one letter morphs in sync with HeroSideIcons (no rapid infinite cycle)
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

    /**
     * Wide morphs (N → NOW) clear neighboring solids so the word can sit
     * in the vacated O–N–i span instead of stacking on top of them.
     */
    const companionsOf = (index: number | null): number[] =>
      index === 8 ? [7, 9] : []

    const fadeLetter = (index: number, showSolid: boolean) => {
      const solid = solidRefs.current[index]
      const morph = morphRefs.current[index]
      if (solid) {
        gsap.to(solid, {
          opacity: showSolid ? 1 : 0,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: true,
        })
      }
      if (morph) {
        gsap.to(morph, {
          opacity: showSolid ? 0 : 1,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: true,
        })
      }
    }

    const hideCompanion = (index: number) => {
      const solid = solidRefs.current[index]
      const morph = morphRefs.current[index]
      if (solid) gsap.to(solid, { opacity: 0, duration: 0.28, ease: 'power2.out', overwrite: true })
      if (morph) gsap.to(morph, { opacity: 0, duration: 0.2, ease: 'power2.out', overwrite: true })
    }

    const setActive = (next: number | null) => {
      const prev = activeRef.current
      if (prev === next) return
      activeRef.current = next

      if (prev !== null) {
        fadeLetter(prev, true)
        for (const i of companionsOf(prev)) fadeLetter(i, true)
      }

      if (next !== null) {
        fadeLetter(next, false)
        for (const i of companionsOf(next)) hideCompanion(i)
        document.documentElement.classList.add('is-wordmark-hover')
      } else {
        document.documentElement.classList.remove('is-wordmark-hover')
      }
    }

    const hitTest = (clientX: number, clientY: number) => {
      const hero = document.getElementById('hero')
      const about = document.getElementById('about')
      const svg = wrap.querySelector('svg')
      if (!wrap || !svg) return

      if (wrap.closest('[data-intro-animating="true"]')) {
        setActive(null)
        return
      }

      const heroBox = (hero ?? wrap).getBoundingClientRect()
      // Use the SVG content box (not the bleed wrapper) so colMin/colMax align with glyphs
      const markBox = svg.getBoundingClientRect()
      const bottom = about
        ? about.getBoundingClientRect().top
        : heroBox.bottom

      const inX = clientX >= heroBox.left && clientX <= heroBox.right
      const inY = clientY >= heroBox.top && clientY < bottom

      if (markBox.width <= 0 || !inX || !inY) {
        setActive(null)
        return
      }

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

    // Touch / no-hover: morph one letter per hero-cycle tick (same timing as side icons)
    if (coarse) {
      const onCycle = (e: Event) => {
        if (wrap.closest('[data-intro-animating="true"]')) return
        const detail = (e as CustomEvent<{ index: number }>).detail
        const n = WORDMARK_LETTERS.length
        // Map icon index → letter index so they advance together
        const letterIndex =
          typeof detail?.index === 'number'
            ? detail.index % n
            : ((activeRef.current ?? -1) + 1) % n
        setActive(letterIndex)
      }

      // First morph after intro settles
      const start = window.setTimeout(() => {
        if (!wrap.closest('[data-intro-animating="true"]')) setActive(2)
      }, 900)

      window.addEventListener(HERO_CYCLE_EVENT, onCycle)
      return () => {
        window.clearTimeout(start)
        window.removeEventListener(HERO_CYCLE_EVENT, onCycle)
        setActive(null)
        gsap.killTweensOf(solidRefs.current)
        gsap.killTweensOf(morphRefs.current)
        document.documentElement.classList.remove('is-wordmark-hover')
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
      document.documentElement.classList.remove('is-wordmark-hover')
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
