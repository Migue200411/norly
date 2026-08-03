import Header from './components/Header'
import Hero from './components/Hero'
import Situations from './components/Situations'
import Services from './components/Services'
import InsolvencyFeature from './components/InsolvencyFeature'
import About from './components/About'
import Process from './components/Process'
import Benefits from './components/Benefits'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import DraftBanner from './components/DraftBanner'

export default function App() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Situations />
        <Services />
        <InsolvencyFeature />
        <About />
        <Process />
        <Benefits />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <DraftBanner />
    </>
  )
}
