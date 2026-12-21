import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { RollText } from './RollText'
import { startScroll, stopScroll } from '../lib/smoothScroll'

function LangIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  )
}

function SoundOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 10v3" />
      <path d="M6 6v11" />
      <path d="M10 3v18" />
      <path d="M14 8v7" />
      <path d="M18 5v13" />
      <path d="M22 10v3" />
      <path d="m2 2 20 20" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function CvArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [onDark, setOnDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('is-menu-open', menuOpen)
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (menuOpen) stopScroll()
    else startScroll()
    return () => {
      document.documentElement.classList.remove('is-menu-open')
      document.body.style.overflow = ''
      startScroll()
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const probeY = 51

    const readDark = () => {
      const darkSections = document.querySelectorAll<HTMLElement>('[data-header-theme="dark"]')
      let dark = false
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) dark = true
      })
      setOnDark(dark)
    }

    readDark()

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        readDark()
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.addEventListener('scroll', onScroll, { passive: true, capture: true })

    const observer = new IntersectionObserver(onScroll, {
      root: null,
      threshold: [0, 0.05, 0.2, 0.5, 1],
    })
    document.querySelectorAll('[data-header-theme="dark"]').forEach((node) => observer.observe(node))

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('scroll', onScroll, true)
      observer.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header${onDark ? ' site-header--on-dark' : ''}`}>
        <div className="site-header__inner">
          <a className="site-header__logo cursor-hover" href="#hero" aria-label="Back to top">
            <span className="logo-glitch">
              <span className="logo-glitch__base">
                SHARIAR
                <span className="site-header__logo-dot" aria-hidden />
              </span>
              <span className="logo-glitch__fx" aria-hidden>
                <span className="logo-glitch__slice logo-glitch__slice--blue">
                  SHARIAR
                  <span className="site-header__logo-dot" />
                </span>
                <span className="logo-glitch__slice logo-glitch__slice--red">
                  SHARIAR
                  <span className="site-header__logo-dot" />
                </span>
              </span>
            </span>
          </a>

          <nav className="site-header__nav" aria-label="Primary">
            {site.nav.map((item) => (
              <a
                key={item.id}
                className="site-header__nav-item"
                href={item.href ?? `#${item.id}`}
                {...(item.href ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="site-header__nav-label">{item.label}</span>
                <span className="site-header__nav-mark" aria-hidden />
              </a>
            ))}
            <a
              className="site-header__nav-item site-header__nav-cv"
              href={site.cvHref}
              target="_blank"
              rel="noreferrer"
            >
              <span className="site-header__nav-label">CV</span>
              <span className="site-header__nav-cv-icon">
                <CvArrowIcon />
              </span>
              <span className="site-header__nav-mark" aria-hidden />
            </a>
          </nav>

          <div className="site-header__actions site-header__actions--desktop">
            <button type="button" className="icon-btn" aria-label="Language selector">
              <LangIcon />
            </button>
            <button type="button" className="icon-btn" aria-label="Turn sound on">
              <SoundOffIcon />
            </button>
            <a className="contact-btn roll-host" href={site.contactHref}>
              <span className="contact-btn__label">
                <RollText>{site.contactLabel}</RollText>
              </span>
              <span className="contact-btn__icon">
                <RollText>
                  <ArrowUpRightIcon />
                </RollText>
              </span>
            </a>
          </div>

          <button
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span className="menu-btn__label">Menu</span>
            <span className="menu-btn__icon">
              <ArrowUpRightIcon />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
      >
        <div className="mobile-menu__bar">
          <a className="mobile-menu__logo" href="#hero" onClick={closeMenu}>
            <span className="logo-glitch logo-glitch--light">
              <span className="logo-glitch__base">
                SHARIAR
                <span className="site-header__logo-dot" aria-hidden />
              </span>
              <span className="logo-glitch__fx" aria-hidden>
                <span className="logo-glitch__slice logo-glitch__slice--blue">
                  SHARIAR
                  <span className="site-header__logo-dot" />
                </span>
                <span className="logo-glitch__slice logo-glitch__slice--red">
                  SHARIAR
                  <span className="site-header__logo-dot" />
                </span>
              </span>
            </span>
          </a>
          <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label="Close menu">
            <span>Close</span>
            <span className="mobile-menu__close-x">
              <CloseIcon />
            </span>
          </button>
        </div>

        <div className="mobile-menu__body">
          <button type="button" className="mobile-menu__tile">
            <span className="mobile-menu__tile-icon">
              <LangIcon />
            </span>
            <span className="mobile-menu__tile-label">English</span>
          </button>

          <button type="button" className="mobile-menu__tile">
            <span className="mobile-menu__tile-icon">
              <SoundOffIcon />
            </span>
            <span className="mobile-menu__tile-label">Sound</span>
          </button>

          <nav className="mobile-menu__nav" aria-label="Mobile">
            {site.nav.map((item) => (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                onClick={closeMenu}
                {...(item.href ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {item.label}
              </a>
            ))}
            <a href={site.cvHref} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Download CV
            </a>
          </nav>

          <a className="mobile-menu__tile mobile-menu__tile--contact" href={site.contactHref} onClick={closeMenu}>
            <span className="mobile-menu__tile-icon">
              <ArrowUpRightIcon />
            </span>
            <span className="mobile-menu__tile-label">{site.contactLabel}</span>
          </a>
        </div>

        <div className="mobile-menu__static" aria-hidden />
        <div className="mobile-menu__static mobile-menu__static--scan" aria-hidden />
        <div className="mobile-menu__art" aria-hidden>
          <img src="/images/ui/art-geijutsu.svg" alt="" />
        </div>
      </div>
    </>
  )
}
