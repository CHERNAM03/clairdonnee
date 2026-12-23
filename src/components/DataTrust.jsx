import { LockKeyhole, SlidersHorizontal, ClipboardCheck } from 'lucide-react'
import { HEBERGEMENT, SECURITE } from '../data.js'

const ENGAGEMENTS = [...SECURITE, ['Hébergement', HEBERGEMENT || 'Le fournisseur, la localisation et la durée de conservation restent à préciser avant toute mission qui nécessite un hébergement dédié.']]

const ICONES = [ClipboardCheck, LockKeyhole, SlidersHorizontal, LockKeyhole]

export default function DataTrust() {
  return (
    <section className="data-trust" aria-labelledby="data-trust-title">
      <div className="trust-heading">
        <span className="tag">Sécurité et RGPD</span>
        <h2 id="data-trust-title">Un cadre clair avant tout transfert de données.</h2>
        <p className="mut">Le traitement des données d’une mission se définit avec vous, selon son périmètre et ses contraintes. Consultez aussi notre <a href="#/confidentialite">politique de confidentialité</a> concernant le formulaire du site.</p>
      </div>
      <div className="trust-list">
        {ENGAGEMENTS.map(([titre, texte], index) => {
          const Icone = ICONES[index]
          return (
            <article className="trust-item" key={titre}>
              <Icone aria-hidden="true" size={22} strokeWidth={1.7} />
              <div><h3>{titre}</h3><p className="mut">{texte}</p></div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
