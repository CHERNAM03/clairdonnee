import { ETAPES } from '../data.js'

export default function Method() {
  return (
    <section id="methode">
      <h2>De la question à la décision</h2>
      <ol>
        {ETAPES.map(([titre, texte, exemple]) => (
          <li key={titre}>
            <div>
              <h3>{titre}</h3>
              <p className="mut">{texte}</p>
              <p className="method-example"><b>Cas concret :</b> {exemple}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
