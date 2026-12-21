const img = (file: string) => `/shariaroni_images/${encodeURIComponent(file)}`

export const story = {
  background: img('imgi_1_5f30f.png'),
  teapot: img('imgi_2_53a88.svg'),
  /** Text either side of the image gap; `accentFrom` = index in `right` where the red part starts. */
  left: 'EVERYTHING STA',
  right: 'RTS WITH A STORY',
  accentFrom: 9,
  body: 'Behind every idea, there’s a thought worth exploring. Behind every challenge, there’s an opportunity to create something meaningful. I’d like to hear yours.',
  cta: 'Tell me your story',
  /** Flip-book frames shown in the centre while scrolling; the last one stays at the end. */
  frames: [
    img('imgi_36_dc22a.png'),
    '/work/249449993.jpg',
    img('imgi_61_hover text 1.png'),
    '/work/235345257.jpg',
    img('imgi_45_1e976.png'),
    '/work/230877289.jpg',
    img('imgi_46_bcc79.png'),
    '/work/216487915.jpg',
    img('imgi_43_d5330.png'),
    '/work/230617287.jpg',
    img('about-profile.jpg'),
    '/work/216484921.jpg',
    img('imgi_44_f294a.png'),
    '/work/216491567.jpg',
    '/work/235343045.jpg',
    '/work/216422007.png',
    img('profile-shariar.webp'),
    img('imgi_3_favanim image 1.png'),
  ],
} as const
