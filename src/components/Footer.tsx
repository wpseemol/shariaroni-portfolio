import { useEffect, useRef, useState } from 'react'
import { footer, type FooterLink } from '../data/footer'
import { RollText } from './RollText'
import { scrollToTarget } from '../lib/smoothScroll'

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden>
      <path d="M12 3v13" />
      <path d="m6 11 6 6 6-6" />
      <path d="M4 21h16" />
    </svg>
  )
}

function DribbbleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.5" />
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
      <path d="M8.56 2.25c5.78 6.55 7.21 11.64 7.94 19.5" />
    </svg>
  )
}

function useClock(timeZone: string) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const time = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now)

  const date = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(now)

  const offset =
    new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' })
      .formatToParts(now)
      .find((part) => part.type === 'timeZoneName')
      ?.value.replace('GMT', 'GMT ')
      .replace(/:00$/, '') ?? ''

  return { time, date: `${date} (${offset})` }
}

function SocialTile({ link }: { link: FooterLink }) {
  const external = link.href.startsWith('http')
  return (
    <li>
      <a
        className={`footer__tile${link.tiled ? ' footer__tile--own' : ''}${link.invert ? ' footer__tile--invert' : ''}`}
        href={link.href}
        aria-label={link.label}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {link.icon && <img src={link.icon} alt="" loading="lazy" decoding="async" />}
        {link.glyph && <span className="footer__glyph">{link.glyph}</span>}
        {link.inline === 'dribbble' && <DribbbleIcon />}
      </a>
    </li>
  )
}

function SocialGroup({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="footer__group">
      <h3 className="footer__label">{title}</h3>
      <ul className="footer__tiles">
        {links.map((link) => (
          <SocialTile link={link} key={`${link.label}-${link.href}`} />
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { time, date } = useClock(footer.timeZone)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) {
      video.pause()
      return
    }

    // Only play while the strip is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.1 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="footer" id="footer">
      <div className="footer__top" data-header-theme="dark">
        <nav className="footer__nav" aria-label="Footer">
          {footer.nav.map((item) => (
            <a className="footer__link" href={item.href ?? `#${item.id}`} key={item.id}>
              <span className="footer__link-label">{item.label}</span>
            </a>
          ))}
          <a
            className="footer__link footer__link--cv roll-host"
            href={footer.cv.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="footer__link-label">{footer.cv.label}</span>
            <span className="footer__link-icon">
              <RollText>
                <DownloadIcon />
              </RollText>
            </span>
          </a>
        </nav>

        <div className="footer__side">
          <SocialGroup title="Email" links={footer.contact} />
          <SocialGroup title="Socials" links={footer.socials} />
          <SocialGroup title="Portfolio" links={footer.portfolio} />
        </div>

        <img className="footer__mask" src={footer.mask} alt="" loading="lazy" decoding="async" />

        <div className="footer__meta">
          <p className="footer__clock">
            <span>
              {footer.city} City {time}
            </span>
            <span>{date}</span>
          </p>
          <button
            type="button"
            className="footer__top-btn"
            onClick={() => scrollToTarget(0)}
          >
            {footer.backToTop} <span aria-hidden>↑</span>
          </button>
          <p className="footer__copy">{footer.copyright}</p>
        </div>
      </div>

      <div className="footer__video">
        <video
          ref={videoRef}
          className="footer__video-media"
          src={footer.video.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
        <span className="footer__brand">
          <span className="footer__brand-mark">
            <span className="footer__brand-text">{footer.video.brand}</span>
            <span className="site-header__logo-dot" aria-hidden />
          </span>
        </span>
        <span className="footer__quote">{footer.video.quote}</span>
      </div>
    </footer>
  )
}
