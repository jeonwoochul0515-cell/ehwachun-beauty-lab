import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Team from './components/Team'
import Location from './components/Location'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Pricing />
        <Gallery />
        <Reviews />
        <Team />
        <Location />
      </main>
      <Footer />
    </div>
  )
}
