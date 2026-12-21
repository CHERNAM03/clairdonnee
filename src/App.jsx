import { useEffect, useState } from 'react'
import Articles from './components/Articles.jsx'
import Article from './components/Article.jsx'
import About from './components/About.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Method from './components/Method.jsx'
import UseCases from './components/UseCases.jsx'
import Faq from './components/Faq.jsx'
import { MentionsLegales, Confidentialite } from './components/Legal.jsx'
import Contact from './components/Contact.jsx'
import { SITE } from './data.js'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const suivre = () => setHash(window.location.hash)
    window.addEventListener('hashchange', suivre)
    return () => window.removeEventListener('hashchange', suivre)
  }, [])

  // Après un changement de vue, se placer en haut ou sur la section demandée
  useEffect(() => {
    if (hash.startsWith('#/') || !hash) window.scrollTo({ top: 0, behavior: 'instant' })
    else document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  const [, rubrique, slug] = hash.startsWith('#/') ? hash.split('/') : []

  return (
    <div className="w">
      <Navbar />
      {rubrique === 'mentions-legales' ? (
        <main><MentionsLegales /></main>
      ) : rubrique === 'confidentialite' ? (
        <main><Confidentialite /></main>
      ) : rubrique === 'articles' ? (
        <main>{slug ? <Article key={slug} slug={slug} /> : <Articles />}</main>
      ) : rubrique === 'a-propos' ? (
        <main><About /></main>
      ) : (
        <>
          <Hero />
          <main>
            <Services />
            <Method />
            <UseCases />
            <Faq />
            <Contact />
          </main>
        </>
      )}
      <footer>
        <small>© 2026 {SITE.nom}, data intelligence pour les PME.</small>{' '}
        <small><a href="#/mentions-legales">Mentions légales</a> · <a href="#/confidentialite">Confidentialité</a></small>
      </footer>
    </div>
  )
}
