import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Brands } from './components/Brands'
import { SectionStub } from './components/SectionStub'
import { ScrollGlass } from './components/ScrollGlass'
import { site } from './data/site'

export default function App() {
  return (
    <>
      <div id="grained-overlay" aria-hidden />
      <ScrollGlass />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Brands />
        <SectionStub id="process" title="Process" body={site.processBody} />
      </main>
    </>
  )
}
