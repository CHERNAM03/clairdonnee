import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { SITE } from '../data.js'

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)

  return (
    <nav className={`site-nav${ouvert ? ' nav-open' : ''}`}>
      <a className="logo" href="#top" aria-label={`${SITE.nom}, accueil`}>
        <span className="logo-mark" aria-hidden="true"><span></span><span></span><span></span></span>
        <span>{SITE.nom}</span>
      </a>
      <button className="nav-toggle" type="button" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={ouvert} aria-controls="navigation-principale" onClick={() => setOuvert(!ouvert)}>
        {ouvert ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div className="nav-links" id="navigation-principale">
        <a href="#services" onClick={fermer}>Services</a>
        <a href="#formations" onClick={fermer}>Formations</a>
        <a href="#methode" onClick={fermer}>Méthode</a>
        <a href="#cas" onClick={fermer}>Cas d’usage</a>
        <a href="#/articles" onClick={fermer}>Ressources</a>
        <a href="#/a-propos" onClick={fermer}>À propos</a>
        <a className="btn" href="#contact" onClick={fermer}>Parler de mes données</a>
      </div>
    </nav>
  )
}
