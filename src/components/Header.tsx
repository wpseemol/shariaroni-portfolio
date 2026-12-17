import { site } from '../data/site'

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

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo cursor-hover" href="#hero" aria-label="Back to top">
          <span className="site-header__logo-text">
            SHARIAR<span className="site-header__logo-dot" aria-hidden />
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

        <div className="site-header__actions">
          <button type="button" className="icon-btn" aria-label="Language selector">
            <LangIcon />
          </button>
          <button type="button" className="icon-btn" aria-label="Turn sound on">
            <SoundOffIcon />
          </button>
          <a className="contact-btn" href={site.contactHref}>
            <span className="contact-btn__label">{site.contactLabel}</span>
            <span className="contact-btn__icon">
              <ArrowUpRightIcon />
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}
