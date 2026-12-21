import { useState } from 'react'
import { BESOINS, SITE } from '../data.js'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', besoin: BESOINS[0], situation: '' })
  const [message, setMessage] = useState('')
  const [statut, setStatut] = useState('Copier le message')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function preparer(e) {
    e.preventDefault()
    setMessage(`Bonjour,\n\nBesoin : ${form.besoin}\n\n${form.situation}\n\n${form.nom}`)
    setStatut('Copier le message')
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(message)
      setStatut('Message copié')
    } catch {
      setStatut('Sélectionnez le texte pour le copier')
    }
  }

  function ouvrirMessagerie() {
    const objet = encodeURIComponent(`Demande de conseil - ${form.besoin}`)
    const corps = encodeURIComponent(message)
    window.location.href = `mailto:${SITE.email}?subject=${objet}&body=${corps}`
  }

  return (
    <section id="contact">
      <h2>Quelle décision vous manque de visibilité ?</h2>
      <div className="grid">
        <form onSubmit={preparer}>
          <label>Nom <input name="nom" value={form.nom} onChange={change} required /></label>
          <label>Votre besoin
            <select name="besoin" value={form.besoin} onChange={change}>
              {BESOINS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label>Votre situation <textarea name="situation" rows="4" value={form.situation} onChange={change} required /></label>
          <button className="btn">Préparer mon message</button>
        </form>
        <div className="stack" style={{ alignContent: 'start' }}>
          <p className="mut">Décrivez la situation avec vos mots. Copiez ensuite le message et envoyez-le à :</p>
          <p><b style={{ userSelect: 'all' }}>{SITE.email}</b></p>
          {message && (
            <>
              <textarea rows="7" readOnly value={message} aria-label="Message préparé" />
              <div className="row">
                <button className="btn" type="button" onClick={ouvrirMessagerie}>Ouvrir ma messagerie</button>
                <button className="btn alt" type="button" onClick={copier}>{statut}</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
