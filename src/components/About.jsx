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

const EXPERTISES = [
  ['Clarifier', 'Comprendre les décisions à prendre, les risques à suivre et les indicateurs qui ont réellement du sens.'],
  ['Fiabiliser', 'Rassembler, nettoyer et contrôler les sources pour obtenir une vision unique et vérifiable.'],
  ['Analyser', 'Croiser les données, trouver les écarts et transformer les tendances en recommandations concrètes.'],
  ['Déployer', 'Créer des tableaux de bord utiles, automatiser les mises à jour et accompagner la prise en main.'],
]

export default function About() {
  return (
    <section className="page about-page">
      <div className="about-hero">
        <span className="tag">À propos de {SITE.nom}</span>
        <h1>Transformer vos données en décisions utiles.</h1>
        <p className="mut">{SITE.nom} accompagne les PME qui veulent mieux piloter leur activité, fiabiliser leurs chiffres et exploiter des données éparpillées sans complexité inutile.</p>
      </div>

      <div>
        <h2>On ne commence pas par le tableau de bord. On commence par comprendre.</h2>
        <p>Chaque entreprise possède ses propres habitudes, contraintes et priorités. Notre rôle est d’abord de comprendre son fonctionnement réel, puis d’identifier les données qui permettent d’améliorer les décisions.</p>
      </div>

      <div>
        <h2>Résoudre mieux, pas produire plus.</h2>
        <div className="grid">
          {PRINCIPES.map((principe) => (
            <article className="card" key={principe.titre}>
              <h3>{principe.titre}</h3>
              <p className="mut">{principe.texte}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h2>De vos données à votre pilotage.</h2>
        <div className="grid">
          {EXPERTISES.map(([titre, texte]) => (
            <article className="card" key={titre}>
              <h3>{titre}</h3>
              <p className="mut">{texte}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="about-cta">
        <h2>Une décision manque de visibilité ?</h2>
        <p>Expliquez-nous comment vous travaillez aujourd’hui. Nous vous aiderons à identifier les données à fiabiliser et les indicateurs à construire.</p>
        <a className="btn" href="#contact">Parler de mes données</a>
      </div>
    </section>
  )
}
