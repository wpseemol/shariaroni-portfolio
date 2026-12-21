import { site } from './site'

const img = (file: string) => `/images/footer/${file}`

export type FooterLink = {
  label: string
  href: string
  /** Icon file inside /images/footer. Omit when `glyph` is used. */
  icon?: string
  /** Text glyph rendered instead of an icon file (e.g. "Bē"). */
  glyph?: string
  /** Built-in outlined icon rendered inline. */
  inline?: 'dribbble'
  /** The icon file already includes its own tile background. */
  tiled?: boolean
  /** Icon file is drawn dark, so it is inverted to sit on the dark tile. */
  invert?: boolean
}

export const footer = {
  nav: site.nav,
  cv: { label: 'Download CV', href: site.cvHref },
  mask: img('imgi_80_8908a.svg'),
  contact: [
    { label: 'Email', href: site.contactHref, icon: img('imgi_67_f35dd.svg') },
  ] as FooterLink[],
  socials: [
    { label: 'Telegram', href: '#', icon: img('imgi_68_74792.svg') },
    { label: 'Instagram', href: site.socials.instagram, icon: img('imgi_70_e9dd9.svg'), invert: true },
    { label: 'YouTube', href: '#', icon: img('imgi_71_159b0.svg') },
    { label: 'Facebook', href: '#', icon: img('imgi_72_4d42b.svg') },
    { label: 'LinkedIn', href: site.socials.linkedin, icon: img('imgi_73_5191b.svg') },
    { label: 'X', href: '#', icon: img('imgi_74_ada38.svg') },
    { label: 'Discord', href: '#', icon: img('imgi_75_953af.svg') },
    { label: 'Reddit', href: '#', icon: img('imgi_76_a7745.svg') },
    { label: 'VK', href: '#', icon: img('imgi_77_cc27b.svg') },
  ] as FooterLink[],
  portfolio: [
    { label: 'Behance', href: site.socials.behance, glyph: 'Bē' },
    { label: 'Dribbble', href: '#', inline: 'dribbble' },
    { label: 'Pinterest', href: '#', icon: img('imgi_78_fc71d.svg') },
    { label: 'Portfolio', href: '#', icon: img('imgi_79_50562.svg'), tiled: true },
    { label: 'Telegram', href: '#', icon: img('imgi_69_de097.svg') },
  ] as FooterLink[],
  /** Clock is shown for the studio's home city. */
  city: 'Khulna',
  timeZone: 'Asia/Dhaka',
  backToTop: 'Back to top',
  copyright: '©2026 SHARIAR ONI',
  video: {
    src: '/videos/footer-gemini.webm',
    brand: 'SHARIAR',
    quote: '“Never outgrow your ambition”',
  },
}
