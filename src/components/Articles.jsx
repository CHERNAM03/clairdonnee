import { useState } from 'react'
import { ARTICLES } from '../articles.js'

const CATEGORIES = ['Tous', 'Data analyst', 'Data scientist', 'Machine learning', 'CDA']
const PAR_PAGE = 4
const simple = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function Articles() {
  const [recherche, setRecherche] = useState('')
  const [categorie, setCategorie] = useState('Tous')
  const [page, setPage] = useState(1)

  const resultats = ARTICLES.filter(
    (a) => (categorie === 'Tous' || a.categorie === categorie) && simple(`${a.titre} ${a.resume}`).includes(simple(recherche)),
  )
  const pages = Math.max(1, Math.ceil(resultats.length / PAR_PAGE))
  const visibles = resultats.slice((page - 1) * PAR_PAGE, page * PAR_PAGE)

  return (
    <section className="page">
      <h1>Ressources</h1>
      <p className="mut">Les outils et les bases du data analyst, du data scientist, du machine learning et du titre CDA.</p>
      {categorie === 'Data analyst' && (
        <div className="card">
          <span className="tag">Boîte à outils</span>
          <h2>Data analyst : analyser, expliquer, décider</h2>
          <p>Explorez SQL, Excel, Python, Power BI, Tableau et les contrôles de qualité à travers des cas applicables aux PME.</p>
        </div>
      )}
      <label>Rechercher un article
        <input type="search" value={recherche} onChange={(e) => { setRecherche(e.target.value); setPage(1) }} />
      </label>
      <div className="row">
        {CATEGORIES.map((c) => (
          <button key={c} type="button" className={c === categorie ? 'btn' : 'btn alt'} aria-pressed={c === categorie} onClick={() => { setCategorie(c); setPage(1) }}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {visibles.map((a) => (
          <article className="card" key={a.slug}>
            <span className="tag">{a.categorie}</span>
            <h3><a href={`#/articles/${a.slug}`}>{a.titre}</a></h3>
            <p className="mut">{a.resume}</p>
          </article>
        ))}
      </div>
      {resultats.length === 0 && <p>Aucun article ne correspond. Essayez un autre mot.</p>}
      {pages > 1 && (
        <div className="row">
          <button type="button" className="btn alt" disabled={page === 1} onClick={() => setPage(page - 1)}>Précédent</button>
          <span>Page {page} sur {pages}</span>
          <button type="button" className="btn alt" disabled={page === pages} onClick={() => setPage(page + 1)}>Suivant</button>
        </div>
      )}
      <p className="mut">
        Pour poursuivre la veille digitale :{' '}
        <a href="https://medium.com/search?topic=articles&q=data+analyst" target="_blank" rel="noreferrer">articles Data analyst sur Medium</a>
      </p>
    </section>
  )
}
