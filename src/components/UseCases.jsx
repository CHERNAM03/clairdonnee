import { CAS } from '../data.js'

export default function UseCases() {
  return (
    <section id="cas">
      <h2>Des cas d'usage concrets</h2>
      <p className="mut">Ces scénarios illustrent notre approche. Ils ne décrivent pas des clients existants.</p>
      <div className="grid">
        {CAS.map((c) => (
          <article className="card" key={c.titre}>
            <span className="tag">{c.secteur}</span>
            <h3>{c.titre}</h3>
            <p className="mut">{c.texte}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
