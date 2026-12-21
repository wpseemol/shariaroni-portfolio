const img = (file: string) => `/images/${file.split('/').map(encodeURIComponent).join('/')}`

export const story = {
  background: img('story/imgi_1_5f30f.png'),
  teapot: img('story/imgi_2_53a88.svg'),
  /** Text either side of the image gap; `accentFrom` = index in `right` where the red part starts. */
  left: 'EVERYTHING STA',
  right: 'RTS WITH A STORY',
  accentFrom: 9,
  body: 'Behind every idea, there’s a thought worth exploring. Behind every challenge, there’s an opportunity to create something meaningful. I’d like to hear yours.',
  cta: 'Tell me your story',
  /** Flip-book frames shown in the centre while scrolling; the last one stays at the end. */
  frames: [
    img('ui/imgi_36_dc22a.png'),
    '/images/work/249449993.jpg',
    img('showcase/imgi_61_hover text 1.png'),
    '/images/work/235345257.jpg',
    img('story/imgi_45_1e976.png'),
    '/images/work/230877289.jpg',
    img('showcase/imgi_46_bcc79.png'),
    '/images/work/216487915.jpg',
    img('showcase/imgi_43_d5330.png'),
    '/images/work/230617287.jpg',
    img('story/about-profile.jpg'),
    '/images/work/216484921.jpg',
    img('showcase/imgi_44_f294a.png'),
    '/images/work/216491567.jpg',
    '/images/work/235343045.jpg',
    '/images/work/216422007.png',
    img('about/profile-shariar.webp'),
    img('story/imgi_3_favanim image 1.png'),
  ],
} as const
