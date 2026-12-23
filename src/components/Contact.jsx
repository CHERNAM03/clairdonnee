import { useState } from 'react'
import { BESOINS, SITE } from '../data.js'

const VIDE = { nom: '', email: '', besoin: BESOINS[0], situation: '', consentement: false, website: '' }

export default function Contact() {
  const [form, setForm] = useState(VIDE)
  const [statut, setStatut] = useState('repos') // repos | envoi | ok | erreur

  const change = (e) => {
    const { name, type, checked, value } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  async function envoyer(e) {
    e.preventDefault()
    setStatut('envoi')
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!r.ok) throw new Error()
      setForm(VIDE)
      setStatut('ok')
    } catch {
      setStatut('erreur')
    }
  }

  return (
    <section id="contact">
      <h2>Quel est votre projet ou votre objectif de formation ?</h2>
      <p className="mut contact-intro">Décrivez votre besoin, vos objectifs ou les outils que vous souhaitez approfondir. Nous pourrons définir ensemble le bon accompagnement.</p>
      <div className="grid">
        <form onSubmit={envoyer}>
          <label>Nom <input name="nom" value={form.nom} onChange={change} required maxLength="100" autoComplete="name" /></label>
          <label>Adresse e-mail <input name="email" type="email" value={form.email} onChange={change} required maxLength="200" autoComplete="email" /></label>
          <label>Votre besoin
            <select name="besoin" value={form.besoin} onChange={change}>
              {BESOINS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label>Votre situation <textarea name="situation" rows="4" value={form.situation} onChange={change} required maxLength="4000" /></label>
          <div className="hp" aria-hidden="true">
            <label>Ne pas remplir <input name="website" value={form.website} onChange={change} tabIndex="-1" autoComplete="off" /></label>
          </div>
          <label className="check">
            <input name="consentement" type="checkbox" checked={form.consentement} onChange={change} required />
            <span>J'accepte que mes données soient utilisées pour répondre à ma demande. <a href="#/confidentialite">Politique de confidentialité</a></span>
          </label>
          <button className="btn" disabled={statut === 'envoi'}>{statut === 'envoi' ? 'Envoi en cours…' : 'Envoyer ma demande'}</button>
          <div aria-live="polite">
            {statut === 'ok' && <p className="ok">Merci, votre message est envoyé. Nous vous répondons rapidement.</p>}
            {statut === 'erreur' && <p className="ko">L'envoi a échoué. Réessayez, ou écrivez-nous à {SITE.email}.</p>}
          </div>
        </form>
        <div className="stack" style={{ alignContent: 'start' }}>
          <p className="mut">Décrivez la situation avec vos mots. Vous pouvez aussi nous écrire directement :</p>
          <p><b style={{ userSelect: 'all' }}>{SITE.email}</b></p>
        </div>
      </div>
    </section>
  )
}
