import { useEffect, useState } from 'react'

const ARTICLES_KEY = 'clairdonnee-articles'
const VEILLE_KEY = 'clairdonnee-veille'
const PIN_KEY = 'clairdonnee-editor-pin'

export function lireArticlesLocaux() {
  try { return JSON.parse(localStorage.getItem(ARTICLES_KEY) || '[]') } catch { return [] }
}

export function lireVeille() {
  try { return JSON.parse(localStorage.getItem(VEILLE_KEY) || '[]') } catch { return [] }
}

async function empreinte(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function articleSlug(titre) {
  return titre.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function ResourceEditor({ onClose }) {
  const [articles, setArticles] = useState(lireArticlesLocaux)
  const [veille, setVeille] = useState(lireVeille)
  const [deverrouille, setDeverrouille] = useState(() => sessionStorage.getItem('clairdonnee-editor-open') === 'oui')
  const [pin, setPin] = useState('')
  const [erreur, setErreur] = useState('')
  const [onglet, setOnglet] = useState('article')
  const [article, setArticle] = useState({ titre: '', categorie: 'Data analyst', resume: '', texte: '' })
  const [lien, setLien] = useState({ titre: '', url: '', note: '', categorie: 'Data analyst' })

  useEffect(() => {
    localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles))
  }, [articles])

  useEffect(() => {
    localStorage.setItem(VEILLE_KEY, JSON.stringify(veille))
  }, [veille])

  async function connecter(e) {
    e.preventDefault()
    setErreur('')
    const hash = await empreinte(pin)
    const pinEnregistre = localStorage.getItem(PIN_KEY)

    if (!pinEnregistre) {
      localStorage.setItem(PIN_KEY, hash)
      sessionStorage.setItem('clairdonnee-editor-open', 'oui')
      setDeverrouille(true)
      return
    }

    if (hash === pinEnregistre) {
      sessionStorage.setItem('clairdonnee-editor-open', 'oui')
      setDeverrouille(true)
    } else {
      setErreur('Code incorrect.')
    }
  }

  function publier(e) {
    e.preventDefault()
    const titre = article.titre.trim()
    const resume = article.resume.trim()
    const texte = article.texte.trim()
    if (!titre || !resume || !texte) return

    const nouveau = {
      slug: `${articleSlug(titre)}-${Date.now().toString(36)}`,
      categorie: article.categorie,
      titre,
      resume,
      texte: texte.split(/\n\n+/).map((paragraphe) => paragraphe.trim()).filter(Boolean),
    }
    setArticles((liste) => [nouveau, ...liste])
    setArticle({ titre: '', categorie: 'Data analyst', resume: '', texte: '' })
  }

  function enregistrerLien(e) {
    e.preventDefault()
    if (!lien.titre.trim() || !lien.url.trim()) return
    setVeille((liste) => [{ ...lien, titre: lien.titre.trim(), url: lien.url.trim(), note: lien.note.trim(), id: Date.now().toString(36) }, ...liste])
    setLien({ titre: '', url: '', note: '', categorie: 'Data analyst' })
  }

  if (!deverrouille) {
    return (
      <div className="editor-panel">
        <div className="editor-head">
          <div><span className="tag">Espace rédaction</span><h2>{localStorage.getItem(PIN_KEY) ? 'Se connecter' : 'Créer mon code de rédaction'}</h2></div>
          <button type="button" className="btn alt" onClick={onClose}>Fermer</button>
        </div>
        <form onSubmit={connecter} className="editor-form">
          <label>Code secret <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} required minLength="4" /></label>
          {erreur && <p className="ko">{erreur}</p>}
          <button className="btn" type="submit">Continuer</button>
        </form>
        <p className="mut">Ce code protège l’espace sur ce navigateur. Il ne remplace pas une authentification sécurisée sur serveur.</p>
      </div>
    )
  }

  return (
    <div className="editor-panel">
      <div className="editor-head">
        <div><span className="tag">Espace rédaction</span><h2>Publier et surveiller</h2></div>
        <button type="button" className="btn alt" onClick={() => { sessionStorage.removeItem('clairdonnee-editor-open'); setDeverrouille(false) }}>Déconnexion</button>
      </div>
      <div className="row">
        <button type="button" className={onglet === 'article' ? 'btn' : 'btn alt'} onClick={() => setOnglet('article')}>Nouvel article</button>
        <button type="button" className={onglet === 'veille' ? 'btn' : 'btn alt'} onClick={() => setOnglet('veille')}>Veille</button>
      </div>

      {onglet === 'article' ? (
        <form onSubmit={publier} className="editor-form">
          <label>Titre <input value={article.titre} onChange={(e) => setArticle({ ...article, titre: e.target.value })} required /></label>
          <label>Catégorie
            <select value={article.categorie} onChange={(e) => setArticle({ ...article, categorie: e.target.value })}>
              <option>Data analyst</option><option>Data scientist</option><option>Machine learning</option><option>CDA</option>
            </select>
          </label>
          <label>Résumé <textarea rows="3" value={article.resume} onChange={(e) => setArticle({ ...article, resume: e.target.value })} required /></label>
          <label>Article <textarea rows="12" value={article.texte} onChange={(e) => setArticle({ ...article, texte: e.target.value })} required placeholder="Séparez les paragraphes avec une ligne vide." /></label>
          <button className="btn" type="submit">Publier l’article</button>
        </form>
      ) : (
        <div>
          <form onSubmit={enregistrerLien} className="editor-form">
            <label>Titre <input value={lien.titre} onChange={(e) => setLien({ ...lien, titre: e.target.value })} required /></label>
            <label>URL <input type="url" value={lien.url} onChange={(e) => setLien({ ...lien, url: e.target.value })} required placeholder="https://" /></label>
            <label>Catégorie
              <select value={lien.categorie} onChange={(e) => setLien({ ...lien, categorie: e.target.value })}>
                <option>Data analyst</option><option>Data scientist</option><option>Machine learning</option><option>CDA</option>
              </select>
            </label>
            <label>Note <textarea rows="4" value={lien.note} onChange={(e) => setLien({ ...lien, note: e.target.value })} /></label>
            <button className="btn" type="submit">Ajouter à la veille</button>
          </form>
          <div className="watch-list">
            {veille.map((item) => (
              <article className="watch-item" key={item.id}>
                <span className="tag">{item.categorie}</span>
                <h3><a href={item.url} target="_blank" rel="noreferrer">{item.titre}</a></h3>
                {item.note && <p className="mut">{item.note}</p>}
                <button type="button" className="btn alt" onClick={() => setVeille((liste) => liste.filter((l) => l.id !== item.id))}>Supprimer</button>
              </article>
            ))}
          </div>
        </div>
      )}

      {articles.length > 0 && onglet === 'article' && (
        <div className="local-articles">
          <h3>Articles publiés localement</h3>
          {articles.map((item) => (
            <article className="watch-item" key={item.slug}>
              <span className="tag">{item.categorie}</span>
              <h3>{item.titre}</h3>
              <button type="button" className="btn alt" onClick={() => setArticles((liste) => liste.filter((article) => article.slug !== item.slug))}>Supprimer</button>
            </article>
          ))}
        </div>
      )}
      <button type="button" className="btn alt" onClick={onClose}>Retour aux ressources</button>
    </div>
  )
}
