import { useEffect, useState } from 'react'
import Articles from './components/Articles.jsx'
import Article from './components/Article.jsx'
import About from './components/About.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Training from './components/Training.jsx'
import ProofBand from './components/ProofBand.jsx'
import Method from './components/Method.jsx'
import UseCases from './components/UseCases.jsx'
import DataTrust from './components/DataTrust.jsx'
import SocialProof from './components/SocialProof.jsx'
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
    if (hash.startsWith('#/') || !hash || hash === '#top') window.scrollTo({ top: 0, behavior: 'instant' })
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
          <ProofBand />
          <main>
            <Services />
            <Training />
            <Method />
            <UseCases />
            <SocialProof />
            <DataTrust />
            <Faq />
            <Contact />
          </main>
        </>
      )}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="logo" href="#top" aria-label={`${SITE.nom}, accueil`}>
              <span className="logo-mark" aria-hidden="true"><span></span><span></span><span></span></span>
              <span>{SITE.nom}</span>
            </a>
            <p>Data intelligence pour les PME : des données fiables, des indicateurs lisibles et des décisions mieux préparées.</p>
          </div>
          <div className="footer-column">
            <h2>Explorer</h2>
            <a href="#services">Services</a>
            <a href="#formations">Formations</a>
            <a href="#methode">Méthode</a>
            <a href="#cas">Cas d’usage</a>
            <a href="#/a-propos">À propos</a>
          </div>
          <div className="footer-column">
            <h2>Ressources</h2>
            <a href="#/articles">Tous les articles</a>
            <a href="#/articles">Data analyst</a>
            <a href="#/articles">Data scientist</a>
            <a href="#/articles">Veille technologique</a>
          </div>
          <div className="footer-column">
            <h2>Nous écrire</h2>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href="#contact">Décrire votre besoin</a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© 2026 {SITE.nom}. Tous droits réservés.</small>
          <div className="footer-legal">
            <a href="#/mentions-legales">Mentions légales</a>
            <a href="#/confidentialite">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
