import Header from './components/Header'
import Hero from './components/Hero'
import Situations from './components/Situations'
import Services from './components/Services'
import InsolvencyFeature from './components/InsolvencyFeature'
import About from './components/About'
import Process from './components/Process'
import Benefits from './components/Benefits'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

/* Ocultos durante la presentación, sin borrar los componentes:
   - <Testimonials />  → src/components/Testimonials.jsx
     Reactivar entre <Benefits /> y <FAQ /> cuando existan testimonios autorizados.
   - <DraftBanner />   → src/components/DraftBanner.jsx
     Aviso interno de boceto. Reactivar al final del fragmento si se necesita. */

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
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
