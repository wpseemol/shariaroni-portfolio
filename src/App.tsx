import { useEffect } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Brands } from './components/Brands'
import { ServicesShowcase } from './components/ServicesShowcase'
import { Faq } from './components/Faq'
import { Story } from './components/Story'
import { Footer } from './components/Footer'
import { ScrollGlass } from './components/ScrollGlass'
import { Preloader } from './components/Preloader'
import { initAnchorScroll, initSmoothScroll } from './lib/smoothScroll'

export default function App() {
  useEffect(() => {
    const stopSmooth = initSmoothScroll()
    const stopAnchors = initAnchorScroll()
    return () => {
      stopAnchors()
      stopSmooth()
    }
  }, [])

  return (
    <>
      <Preloader />
      <div id="grained-overlay" aria-hidden />
      <ScrollGlass />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Brands />
        <ServicesShowcase />
        <Faq />
        <Story />
      </main>
      <Footer />
    </>
  )
}
