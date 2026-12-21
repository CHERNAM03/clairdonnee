import { ARTICLES } from '../articles.js'
import { lireArticlesLocaux } from './ResourceEditor.jsx'

export default function Article({ slug }) {
  const article = [...lireArticlesLocaux(), ...ARTICLES].find((a) => a.slug === slug)

  return (
    <section className="page">
      <a href="#/articles">← Tous les articles</a>
      {article ? (
        <>
          <span className="tag">{article.categorie}</span>
          <h1>{article.titre}</h1>
          {article.texte.map((p) => <p key={p}>{p}</p>)}
        </>
      ) : (
        <p>Cet article n'existe pas ou a été déplacé.</p>
      )}
    </section>
  )
}
