import { ETUDE_CAS, OFFRE_DEPART, TEMOIGNAGE } from '../data.js'

export default function SocialProof() {
  const etudeValide = ETUDE_CAS?.autorisee === true && ETUDE_CAS.titre && ETUDE_CAS.resultat
  const temoignageValide = TEMOIGNAGE?.autorise === true && TEMOIGNAGE.citation && TEMOIGNAGE.nom
  const offreValide = OFFRE_DEPART?.nom && OFFRE_DEPART.prix

  if (!etudeValide && !temoignageValide && !offreValide) return null

  return (
    <section className="social-proof">
      <span className="tag">Retours et offres</span>
      {etudeValide && (
        <article className="case-study">
          <span className="tag">Étude de cas{ETUDE_CAS.secteur ? ` · ${ETUDE_CAS.secteur}` : ''}</span>
          <h2>{ETUDE_CAS.titre}</h2>
          {ETUDE_CAS.contexte && <p><b>Contexte :</b> {ETUDE_CAS.contexte}</p>}
          {ETUDE_CAS.approche && <p><b>Approche :</b> {ETUDE_CAS.approche}</p>}
          <p><b>Résultat :</b> {ETUDE_CAS.resultat}</p>
        </article>
      )}
      {temoignageValide && (
        <figure className="client-quote">
          <blockquote>« {TEMOIGNAGE.citation} »</blockquote>
          <figcaption>{TEMOIGNAGE.nom}{TEMOIGNAGE.fonction ? `, ${TEMOIGNAGE.fonction}` : ''}</figcaption>
        </figure>
      )}
      {offreValide && (
        <article className="starting-offer">
          <h2>{OFFRE_DEPART.nom}</h2>
          <p className="offer-price">{OFFRE_DEPART.prix}</p>
          {OFFRE_DEPART.precision && <p className="mut">{OFFRE_DEPART.precision}</p>}
          <a className="btn" href="#contact">Discuter de ce forfait</a>
        </article>
      )}
    </section>
  )
}
