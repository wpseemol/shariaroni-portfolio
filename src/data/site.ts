export const site = {
  brand: 'SHARIAR.',
  /** Mixed-case wordmark like the reference (lowercase i + red square dots). */
  brandFull: 'SHaRiaRONi',
  name: 'Shariar Oni',
  role: 'Senior UI/UX Designer',
  japaneseName: 'シャリアーオニ',
  tagline: {
    line1: 'Shariar Oni',
    line2: 'Senior UI/UX',
    line3: 'Designer',
  },
  subtitle:
    '7+ years of experience crafting digital products that are clear, meaningful and built to scale. I partner with teams to turn complexity into simple, intuitive experiences.',
  aboutTags: [
    'Graphic Designer',
    'Video Editor',
    'UI/UX Designer',
    'Web Developer',
  ] as const,
  aboutParagraphs: [
    "I'm a passionate and detail-oriented Graphic Designer, Video Editor, UI/UX Designer, and Web Developer with a mission to turn ideas into visually compelling experiences. Whether it's designing a logo, editing a video, creating an immersive UI, or building a dynamic website, I approach each project with creativity, precision, and purpose.",
    "With several years of experience in the digital design industry, I've had the opportunity to work on a wide variety of projects, helping clients and companies bring their visions to life.",
  ] as const,
  about:
    "I'm a passionate and detail-oriented Graphic Designer, Video Editor, UI/UX Designer, and Web Developer with a mission to turn ideas into visually compelling experiences. Whether it's designing a logo, editing a video, creating an immersive UI, or building a dynamic website, I approach each project with creativity, precision, and purpose. With several years of experience in the digital design industry, I've had the opportunity to work on a wide variety of projects, helping clients and companies bring their visions to life.",
  servicesBody:
    'Product UI, design systems, interaction design, and UX research — end-to-end craft for digital products.',
  processBody:
    'Discover, define, design, validate, ship. A focused loop that keeps complexity in check and decisions sharp.',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work', href: 'https://shariaroni.com/ui-ux/' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
  ] as ReadonlyArray<{ id: string; label: string; href?: string }>,
  contactLabel: 'Contact with me',
  contactHref: 'mailto:info@shariaroni.com',
  cvHref: 'https://shariaroni.com/resume/',
  email: 'info@shariaroni.com',
  location: 'Khulna, Bangladesh',
  socials: {
    linkedin: 'https://www.linkedin.com/in/shariaroni/',
    behance: 'https://www.behance.net/shariaroni',
    github: 'https://github.com/shariaroni',
    instagram: 'https://www.instagram.com/shariar_oni/',
  },
}
