export type WorkItem = {
  id: string
  title: string
  image: string
  fgImage?: string
  url: string
  tags: readonly string[]
  summary: string
  detailTag: string
  detail: string
}

const behance = (id: string, slug: string) => `https://www.behance.net/gallery/${id}/${slug}`

export const work: readonly WorkItem[] = [
  {
    id: '249449993',
    title: 'VidSaver — Instagram video downloader app',
    image: '/images/work/249449993.jpg',
    url: behance('249449993', 'Instagram-Video-Downloader-Mobile-App-UIUX-Design'),
    tags: ['UX/UI', 'Mobile app'],
    summary:
      'A modern, intuitive mobile app that lets people save Instagram videos, reels, stories and photos in a couple of taps.',
    detailTag: 'Product design',
    detail:
      'Focused on simplicity and speed: a paste-and-go download flow, clear progress states and a premium upsell that stays out of the way.',
  },
  {
    id: '235345257',
    title: 'Task management mobile app',
    image: '/images/work/235345257.jpg',
    url: behance('235345257', 'Task-Management-Mobile-App-UIUX-Design'),
    tags: ['UX/UI', 'Mobile app', 'Productivity'],
    summary:
      'A calm, focused mobile companion for planning tasks, tracking progress and keeping teams aligned on the go.',
    detailTag: 'Interaction design',
    detail:
      'Quick-add, clear priorities and at-a-glance progress so the daily workload feels manageable instead of overwhelming.',
  },
  {
    id: '235343045',
    title: 'Task management software',
    image: '/images/work/235343045.jpg',
    url: behance('235343045', 'Task-Management-Software-Responsive-UIUX-Design'),
    tags: ['UX/UI', 'SaaS', 'Responsive'],
    summary:
      'A responsive task management platform for teams — boards, timelines and workload views that scale from desktop to mobile.',
    detailTag: 'Design system',
    detail:
      'Built on a reusable component library so every screen stays consistent across breakpoints and future features.',
  },
  {
    id: '230877289',
    title: 'Job finder mobile app',
    image: '/images/work/230877289.jpg',
    url: behance('230877289', 'Job-Finder-Mobile-App-UIUX-Design'),
    tags: ['UX/UI', 'Mobile app'],
    summary:
      'A job search app that helps candidates discover roles, save favourites and apply with a streamlined, friendly flow.',
    detailTag: 'User flows',
    detail:
      'Smart filters, clean job cards and a short application path designed to keep motivation high from search to apply.',
  },
  {
    id: '230793259',
    title: 'Employee time & shift management software',
    image: '/images/work/230793259.jpg',
    url: behance('230793259', 'Employee-Time-Shift-Management-Software-UIUX-Design'),
    tags: ['UX/UI', 'SaaS', 'Dashboard'],
    summary:
      'Shift planning, attendance and time tracking in one dashboard built for managers who juggle busy teams.',
    detailTag: 'Data design',
    detail:
      'Dense schedules made readable with a clear hierarchy, colour-coded shifts and quick actions where they are needed.',
  },
  {
    id: '230668541',
    title: 'Warehouse product scanning device',
    image: '/images/work/230668541.jpg',
    url: behance('230668541', 'Warehouse-Product-Scanning-Device-UIUX-Design'),
    tags: ['UX/UI', 'Device UI'],
    summary:
      'Interface for a handheld warehouse scanner — receiving, picking and stock checks designed for speed on the floor.',
    detailTag: 'Operational UX',
    detail:
      'Large touch targets, high-contrast states and instant feedback so workers can scan confidently all shift long.',
  },
  {
    id: '230617287',
    title: 'Mobile repair service website',
    image: '/images/work/230617287.jpg',
    url: behance('230617287', 'Mobile-Repair-Service-Websites-UIUX-Design'),
    tags: ['UX/UI', 'Web design'],
    summary:
      'A service website that makes booking a phone repair simple — clear pricing, trust signals and an easy booking flow.',
    detailTag: 'Conversion',
    detail:
      'Structured around customer questions so visitors quickly find their device, the fix and the nearest way to book.',
  },
  {
    id: '230189167',
    title: 'Mobile accessories e-commerce website',
    image: '/images/work/230189167.jpg',
    url: behance('230189167', 'Mobile-Accessories-E-Commerce-Websites-UIUX-Design'),
    tags: ['UX/UI', 'E-commerce'],
    summary:
      'An online store for mobile accessories with rich product discovery, clean listings and a frictionless checkout.',
    detailTag: 'Web design',
    detail:
      'Bold category navigation and product-first layouts that help shoppers compare and buy with confidence.',
  },
  {
    id: '216512561',
    title: 'Employee time management system',
    image: '/images/work/216512561.jpg',
    url: behance('216512561', 'Employee-Time-Management-System-UIUX-Design'),
    tags: ['UX/UI', 'SaaS'],
    summary:
      'Efficient time management is a cornerstone of productivity — this system streamlines tracking, approvals and reporting.',
    detailTag: 'Dashboard',
    detail:
      'Clear timesheets, attendance insights and reports that give managers and employees the same source of truth.',
  },
  {
    id: '216506775',
    title: 'Interactive cash register for tablet',
    image: '/images/work/216506775.jpg',
    url: behance('216506775', 'Interactive-Cash-Register-UIUX-Design-for-Tablet'),
    tags: ['UX/UI', 'POS', 'Tablet'],
    summary:
      'A tablet point-of-sale experience built for fast-paced retail, where efficiency and usability drive every checkout.',
    detailTag: 'Retail UX',
    detail:
      'Quick product lookup, split payments and clear totals so cashiers can serve queues without slowing down.',
  },
  {
    id: '216494343',
    title: 'Modern cash register prototype',
    image: '/images/work/216494343.png',
    url: behance('216494343', 'Modern-Cash-Register-UIUX-Design-Prototype'),
    tags: ['UX/UI', 'POS', 'Prototype'],
    summary:
      'A modern cash register interface tailored for retail, emphasising usability, speed and seamless transactions.',
    detailTag: 'Prototyping',
    detail:
      'Interactive prototype used to validate flows for sales, refunds and daily summaries before development.',
  },
  {
    id: '216491567',
    title: 'Retail Market e-commerce website',
    image: '/images/work/216491567.jpg',
    url: behance('216491567', 'Responsive-E-Commerce-Website-UIUX-Design'),
    tags: ['UX/UI', 'E-commerce', 'Responsive'],
    summary:
      'A responsive e-commerce concept for Retail Market, crafted for a seamless shopping experience across all devices.',
    detailTag: 'Full website',
    detail:
      'Home, catalogue, product, cart and 404 pages in light and dark themes, built as one consistent visual system.',
  },
  {
    id: '216487915',
    title: 'Melano Coffee self-ordering kiosk',
    image: '/images/work/216487915.jpg',
    url: behance('216487915', 'Melano-Coffee-Self-Ordering-Kiosk-UIUX-Design'),
    tags: ['UX/UI', 'Kiosk', 'Branding'],
    summary:
      'A self-ordering kiosk for Melano Coffee that makes customising and paying for a drink quick and enjoyable.',
    detailTag: 'Touch interface',
    detail:
      'Big visual menus, guided customisation and a short checkout designed for people standing in a busy café.',
  },
  {
    id: '216484921',
    title: 'Smart KDS — kitchen display system',
    image: '/images/work/216484921.jpg',
    url: behance('216484921', 'Smart-KDS-Kitchen-Display-System-for-Restaurants'),
    tags: ['UX/UI', 'Restaurant', 'SaaS'],
    summary:
      'A kitchen display system that streamlines order processing, tracking and communication in busy restaurants.',
    detailTag: 'Operational UX',
    detail:
      'Colour-coded timers and order states readable from across the kitchen so every ticket leaves on time.',
  },
  {
    id: '216422007',
    title: 'Melano Coffee ordering app',
    image: '/images/work/216422007.png',
    url: behance('216422007', 'Interactive-UIUX-Design-for-a-Coffee-Ordering-App'),
    tags: ['UX/UI', 'Mobile app'],
    summary:
      'A modern coffee ordering app with intuitive navigation, clean aesthetics and engaging product moments.',
    detailTag: 'Interaction design',
    detail:
      'Micro-interactions and a smooth order flow that make ordering your favourite coffee feel effortless.',
  },
  {
    id: '216111265',
    title: 'Phone Tech BD — IT company website',
    image: '/images/work/216111265.png',
    url: behance('216111265', 'UIUX-Design-for-an-IT-Software-Company-Website'),
    tags: ['UX/UI', 'Web design', 'Corporate'],
    summary:
      'A website concept for an IT and software solutions company, building a professional and trustworthy online presence.',
    detailTag: 'Brand presence',
    detail:
      'Services, case studies and clear calls to action arranged to turn visitors into qualified leads.',
  },
  {
    id: '216110469',
    title: 'User-centred coffee ordering app',
    image: '/images/work/216110469.png',
    url: behance('216110469', 'User-Centered-UIUX-Design-for-a-Coffee-Ordering-App'),
    tags: ['UX/UI', 'Mobile app', 'Research'],
    summary:
      'An innovative Melano Coffee concept that enhances ordering with user-friendly features and a modern interface.',
    detailTag: 'User-centred',
    detail:
      'Shaped by user research to reduce steps, surface favourites and make reordering a one-tap habit.',
  },
]
