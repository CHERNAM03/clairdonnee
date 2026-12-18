// Fonction Vercel : reçoit le formulaire et l'envoie par e-mail via Resend.
// Variables à définir dans Vercel : RESEND_API_KEY, CONTACT_TO (et CONTACT_FROM, facultative).

const MAX = { nom: 100, email: 200, besoin: 100, situation: 4000 }
const uneLigne = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
const texte = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max)
const emailValide = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ erreur: 'Méthode non autorisée.' })
  }

  let b = req.body
  if (typeof b === 'string') {
    try { b = JSON.parse(b) } catch { b = {} }
  }
  b = b || {}

  // Champ piège : un humain ne le remplit jamais. On répond « ok » sans rien envoyer.
  if (b.website) return res.status(200).json({ ok: true })

  const nom = uneLigne(b.nom, MAX.nom)
  const email = uneLigne(b.email, MAX.email)
  const besoin = uneLigne(b.besoin, MAX.besoin)
  const situation = texte(b.situation, MAX.situation)

  if (!nom || !situation || !emailValide(email) || b.consentement !== true) {
    return res.status(400).json({ erreur: 'Formulaire incomplet ou invalide.' })
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error('Variables RESEND_API_KEY ou CONTACT_TO manquantes')
    return res.status(500).json({ erreur: 'Service d’envoi non configuré.' })
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM || 'Clairdonnée <onboarding@resend.dev>',
        to: [CONTACT_TO],
        reply_to: email,
        subject: `Nouvelle demande : ${besoin || 'contact'}`,
        text: `Nom : ${nom}\nE-mail : ${email}\nBesoin : ${besoin}\n\n${situation}`,
      }),
    })
    if (!r.ok) {
      console.error('Resend a refusé l’envoi', r.status, await r.text())
      return res.status(502).json({ erreur: 'Envoi impossible pour le moment.' })
    }
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('Erreur réseau vers Resend', e)
    return res.status(502).json({ erreur: 'Envoi impossible pour le moment.' })
  }
}
