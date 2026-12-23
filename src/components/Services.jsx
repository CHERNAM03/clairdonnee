import { Database, ChartNoAxesCombined, TrendingUp } from 'lucide-react'
import { SERVICES } from '../data.js'

const ICONES = [Database, ChartNoAxesCombined, TrendingUp]

export default function Services() {
  return (
    <section id="services">
      <h2>Trois façons de tirer parti de vos données</h2>
      <div className="grid">
        {SERVICES.map((s, index) => {
          const Icone = ICONES[index]
          return (
          <article className="card service-card" key={s.titre}>
            <span className="service-icon" aria-hidden="true"><Icone size={24} strokeWidth={1.7} /></span>
            <h3>{s.titre}</h3>
            <p className="mut">{s.texte}</p>
            <ul className="service-list">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <a className="service-example-link" href={`#${s.exemple}`}>Voir un exemple <span aria-hidden="true">→</span></a>
          </article>
          )
        })}
      </div>
    </section>
  )
}
