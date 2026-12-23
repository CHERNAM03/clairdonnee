import { ChartNoAxesCombined, Code2, Cloud } from 'lucide-react'

const PARCOURS = [
  {
    titre: 'BI et visualisation',
    description: 'Construire des rapports lisibles, des indicateurs robustes et des tableaux de bord adaptés aux décisions métier.',
    outils: ['Power BI', 'DAX', 'Power Query', 'Looker', 'Excel'],
    icone: ChartNoAxesCombined,
  },
  {
    titre: 'Requêtes et préparation',
    description: 'Interroger, nettoyer et transformer les données pour rendre les analyses plus fiables et reproductibles.',
    outils: ['SQL', 'Python', 'Power Query', 'Excel'],
    icone: Code2,
  },
  {
    titre: 'Modélisation et cloud',
    description: 'Structurer les modèles de données et comprendre les principes d’architecture et de services cloud utiles à vos projets.',
    outils: ['Modélisation', 'Cloud', 'Modèle sémantique', 'Qualité des données'],
    icone: Cloud,
  },
]

export default function Training() {
  return (
    <section id="formations" className="training-section">
      <div className="training-heading">
        <span className="tag">Formation et accompagnement</span>
        <h2>Faites évoluer vos compétences data, sur vos cas réels.</h2>
        <p className="mut">Des ateliers adaptés à votre niveau, vos outils et vos objectifs : apprendre une pratique, débloquer un projet ou gagner en autonomie.</p>
      </div>
      <div className="training-grid">
        {PARCOURS.map(({ titre, description, outils, icone: Icone }) => (
          <article className="training-card" key={titre}>
            <Icone className="training-icon" size={26} strokeWidth={1.7} aria-hidden="true" />
            <h3>{titre}</h3>
            <p className="mut">{description}</p>
            <div className="training-tools" aria-label={`Outils et thèmes : ${outils.join(', ')}`}>
              {outils.map((outil) => <span key={outil}>{outil}</span>)}
            </div>
          </article>
        ))}
      </div>
      <div className="training-cta">
        <p>Un objectif ou un outil précis en tête ? Décrivons ensemble le parcours adapté.</p>
        <a className="btn" href="#contact">Parler d’une formation</a>
      </div>
    </section>
  )
}
