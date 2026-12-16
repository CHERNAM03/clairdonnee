import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Method from './components/Method.jsx'
import UseCases from './components/UseCases.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import { SITE } from './data.js'

export default function App() {
  return (
    <div className="w">
      <Navbar />
      <Hero />
      <main>
        <Services />
        <Method />
        <UseCases />
        <Faq />
        <Contact />
      </main>
      <footer><small>© 2026 {SITE.nom}, data intelligence pour les PME. Maquette : nom et adresse provisoires.</small></footer>
    </div>
  )
}
