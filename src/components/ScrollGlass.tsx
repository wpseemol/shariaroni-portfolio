import { useEffect } from 'react'

/** Bottom 17vh glass blur while scrolling; clears when scroll stops. */
export function ScrollGlass() {
  useEffect(() => {
    let idleTimer = 0

    const stop = () => {
      document.documentElement.classList.remove('is-scrolling')
    }

    const onScroll = () => {
      document.documentElement.classList.add('is-scrolling')
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(stop, 160)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('scroll', onScroll, { passive: true, capture: true })

    return () => {
      window.clearTimeout(idleTimer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('scroll', onScroll, true)
      document.documentElement.classList.remove('is-scrolling')
    }
  }, [])

  return <div className="scroll-glass" aria-hidden />
}
