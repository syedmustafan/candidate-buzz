import { About } from './components/sections/About'
import { CTASection } from './components/sections/CTASection'
import { FeaturedCandidates } from './components/sections/FeaturedCandidates'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { HowItWorks } from './components/sections/HowItWorks'
import { Navbar } from './components/sections/Navbar'
import { Services } from './components/sections/Services'
import { Testimonials } from './components/sections/Testimonials'

function App() {
  return (
    <div className="min-h-svh bg-buzz-bg text-buzz-cream antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HowItWorks />
        <FeaturedCandidates />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default App
