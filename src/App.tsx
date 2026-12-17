import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { SectionStub } from './components/SectionStub'
import { site } from './data/site'

export default function App() {
  return (
    <>
      <div id="grained-overlay" aria-hidden />
      <Header />
      <main>
        <Hero />
        <About />
        <SectionStub id="services" title="Services" body={site.servicesBody} />
        <SectionStub id="process" title="Process" body={site.processBody} />
      </main>
    </>
  )
}
