import { Target, Scale, ShieldCheck, ChartNoAxesCombined, Database, Rocket } from 'lucide-react'
import { SITE } from '../data.js'

const PRINCIPES = [
  {
    titre: 'Le besoin avant l’outil',
    texte: 'Nous choisissons les données, indicateurs et technologies en fonction de vos décisions, jamais l’inverse.',
  },
  {
    titre: 'La valeur avant la complexité',
    texte: 'Une première analyse fiable vaut mieux qu’un projet interminable rempli de rapports secondaires.',
  },
  {
    titre: 'La donnée avant les hypothèses',
    texte: 'Nous vérifions vos sources, documentons les règles métier et mesurons l’impact avant de généraliser.',
  },
]

const ICONES_PRINCIPES = [Target, Scale, ShieldCheck]
const ICONES_EXPERTISES = [ChartNoAxesCombined, Database, Rocket]

const EXPERTISES = [
  ['Analyser', 'Comprendre les décisions à prendre, croiser les données et identifier les écarts qui ont réellement du sens.'],
  ['Fiabiliser', 'Rassembler, nettoyer et contrôler les sources pour obtenir une vision unique, vérifiable et durable.'],
  ['Déployer', 'Créer des tableaux de bord utiles, automatiser les mises à jour et accompagner leur prise en main.'],
]

export default function About() {
  return (
    <section className="page about-page">
      <div className="about-hero">
        <span className="tag">À propos de {SITE.nom}</span>
        <h1>Transformer vos données en décisions utiles.</h1>
        <p className="mut">{SITE.nom} accompagne les PME qui veulent mieux piloter leur activité, fiabiliser leurs chiffres et exploiter des données éparpillées sans complexité inutile.</p>
      </div>

      <div className="about-intro">
        <h2>On ne commence pas par le tableau de bord. On commence par comprendre.</h2>
        <p>Chaque entreprise possède ses propres habitudes, contraintes et priorités. Notre rôle est d’abord de comprendre son fonctionnement réel, puis d’identifier les données qui permettent d’améliorer les décisions.</p>
        <p>La solution peut être un tableau de bord, une automatisation ou un entrepôt de données. La technologie vient après le problème.</p>
      </div>

      <div className="about-principles">
        <span className="tag">Ce que nous défendons</span>
        <h2>Résoudre mieux, pas produire plus.</h2>
        <div className="about-principles-grid">
          {PRINCIPES.map((principe, index) => {
            const Icone = ICONES_PRINCIPES[index]
            return (
            <article className="about-principle" key={principe.titre}>
              <span className="about-icon" aria-hidden="true"><Icone size={24} strokeWidth={1.7} /></span>
              <h3>{principe.titre}</h3>
              <p className="mut">{principe.texte}</p>
            </article>
            )
          })}
        </div>
      </div>

      <div className="about-services">
        <span className="tag">Nos expertises</span>
        <h2>Trois façons d’améliorer votre pilotage.</h2>
        <div className="about-services-grid">
          {EXPERTISES.map(([titre, texte], index) => {
            const Icone = ICONES_EXPERTISES[index]
            return (
            <article className="about-service" key={titre}>
              <span className="about-icon" aria-hidden="true"><Icone size={24} strokeWidth={1.7} /></span>
              <h3>{titre}</h3>
              <p className="mut">{texte}</p>
            </article>
            )
          })}
        </div>
      </div>

      <div className="about-cta">
        <div>
          <h2>Une décision manque de visibilité ?</h2>
          <p>Expliquez-nous comment vous travaillez aujourd’hui. Nous vous aiderons à identifier les données à fiabiliser et les indicateurs à construire.</p>
        </div>
        <a className="btn" href="#contact">Parler de mes données</a>
      </div>
    </section>
  )
}
