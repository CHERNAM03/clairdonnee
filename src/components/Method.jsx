import { DELAIS_ETAPES, ETAPES } from '../data.js'

const PHASES = ['Premier échange', 'Revue des sources', 'Définition du périmètre', 'Cycles de travail', 'Mise en service', 'Amélioration continue']

export default function Method() {
  return (
    <section id="methode">
      <h2>De la question à la décision</h2>
      <ol>
        {ETAPES.map(([titre, texte, exemple], index) => (
          <li key={titre}>
            <div>
              <span className="method-phase">{PHASES[index]}</span>
              <h3>{titre}</h3>
              {DELAIS_ETAPES[titre] && <span className="method-duration">Durée estimée : {DELAIS_ETAPES[titre]}</span>}
              <p className="mut">{texte}</p>
              <p className="method-example"><b>Cas concret :</b> {exemple}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="method-note">Le calendrier est défini après le cadrage, selon le volume, la qualité et la disponibilité des sources.</p>
    </section>
  )
}
