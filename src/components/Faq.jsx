import { FAQ } from '../data.js'

export default function Faq() {
  return (
    <section>
      <h2>Questions fréquentes</h2>
      <div>
        {FAQ.map(([q, r]) => (
          <details key={q}><summary>{q}</summary><p className="mut">{r}</p></details>
        ))}
      </div>
    </section>
  )
}
