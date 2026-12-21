const img = (file: string) => `/images/${file.split('/').map(encodeURIComponent).join('/')}`

/** Hover list on the left + poster that swaps for each service. */
export const showcaseServices = [
  { title: 'UX/UI design', poster: img('showcase/imgi_61_hover text 1.png') },
  { title: 'Graphic design', poster: img('showcase/imgi_46_bcc79.png') },
  { title: 'Web design', poster: img('showcase/imgi_44_f294a.png') },
  { title: 'No-Code Dev', poster: img('showcase/imgi_43_d5330.png') },
] as const

export const howIWork = {
  heading: ['How', 'I work'],
  intro:
    'A flexible process that turns ideas into effective design solutions, from goals to final delivery.',
  steps: [
    {
      title: 'Discover',
      body: 'We discuss your goals, audience, and project needs to define the right direction.',
      icon: img('showcase/imgi_63_d5096.svg'),
    },
    {
      title: 'Define',
      body: 'I analyze information, explore ideas, and define the project’s structure and visual direction.',
      icon: img('showcase/imgi_64_e15b0.svg'),
    },
    {
      title: 'Design',
      body: 'I create modern designs that balance aesthetics and functionality.',
      icon: img('showcase/imgi_65_ecaa7.svg'),
    },
    {
      title: 'Deliver',
      body: 'I prepare final files, deliver assets, and support the project launch.',
      icon: img('showcase/imgi_66_24bde.svg'),
    },
  ],
} as const

export const showcaseRaven = img('showcase/imgi_62_75703.svg')
