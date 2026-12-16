import { SERVICES } from '../data.js'

export default function Services() {
  return (
    <section id="services">
      <h2>Trois façons de tirer parti de vos données</h2>
      <div className="grid">
        {SERVICES.map((s) => (
          <article className="card" key={s.titre}>
            <h3>{s.titre}</h3>
            <p className="mut">{s.texte}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
