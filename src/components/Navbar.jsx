import { SITE } from '../data.js'

export default function Navbar() {
  return (
    <nav>
      <a className="logo" href="#top">{SITE.nom}<i>.</i></a>
      <a href="#services">Services</a>
      <a href="#methode">Méthode</a>
      <a href="#cas">Cas d'usage</a>
      <a href="#/articles">Ressources</a>
      <a href="#/a-propos">À propos</a>
      <a className="btn" href="#contact">Parler de mes données</a>
    </nav>
  )
}
