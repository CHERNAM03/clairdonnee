import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChartNoAxesCombined, Code2, Cloud } from 'lucide-react'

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
  const [activeIndex, setActiveIndex] = useState(0)
  const parcours = PARCOURS[activeIndex]
  const Icone = parcours.icone
  const precedent = () => setActiveIndex((index) => (index - 1 + PARCOURS.length) % PARCOURS.length)
  const suivant = () => setActiveIndex((index) => (index + 1) % PARCOURS.length)

  return (
    <section id="formations" className="training-section">
      <div className="training-heading">
        <span className="tag">Formation et accompagnement</span>
        <h2>Faites évoluer vos compétences data, sur vos cas réels.</h2>
        <p className="mut">Des ateliers adaptés à votre niveau, vos outils et vos objectifs : apprendre une pratique, débloquer un projet ou gagner en autonomie.</p>
      </div>
      <div className="training-carousel" aria-label="Parcours de formation" aria-roledescription="carrousel">
        <article className="training-card" aria-live="polite" aria-roledescription="diapositive" aria-label={`Parcours ${activeIndex + 1} sur ${PARCOURS.length}`}>
          <div className="training-slide-heading">
            <span className="training-count">0{activeIndex + 1} / 0{PARCOURS.length}</span>
            <Icone className="training-icon" size={30} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h3>{parcours.titre}</h3>
          <p className="mut">{parcours.description}</p>
          <div className="training-tools" aria-label={`Outils et thèmes : ${parcours.outils.join(', ')}`}>
            {parcours.outils.map((outil) => <span key={outil}>{outil}</span>)}
          </div>
        </article>
        <div className="training-controls">
          <div className="training-dots" aria-label="Choisir un parcours">
            {PARCOURS.map((item, index) => (
              <button key={item.titre} type="button" className={index === activeIndex ? 'training-dot is-active' : 'training-dot'} aria-label={`Afficher le parcours ${index + 1} : ${item.titre}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => setActiveIndex(index)} />
            ))}
          </div>
          <div className="training-arrows">
            <button type="button" className="training-arrow" aria-label="Parcours précédent" onClick={precedent}><ArrowLeft size={20} /></button>
            <button type="button" className="training-arrow" aria-label="Parcours suivant" onClick={suivant}><ArrowRight size={20} /></button>
          </div>
        </div>
      </div>
      <div className="training-cta">
        <p>Un objectif ou un outil précis en tête ? Décrivons ensemble le parcours adapté.</p>
        <a className="btn" href="#contact">Parler d’une formation</a>
      </div>
    </section>
  )
}
