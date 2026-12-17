import { Header } from './components/Header'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <>
      <div id="grained-overlay" aria-hidden />
      <Header />
      <main>
        <Hero />
      </main>
    </>
  )
}
