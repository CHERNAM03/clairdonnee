import { PREUVES } from '../data.js'

const POINTS = [
  ['Sources à réunir', 'CRM, ERP, caisse et fichiers Excel'],
  ['Analyses à construire', 'Ventes, stocks, marges et clients'],
  ['Livrables à partager', 'Tableaux de bord, rapports et alertes'],
]

export default function ProofBand() {
  const preuvesVerifiees = PREUVES.filter((preuve) => preuve.verifiee && preuve.valeur && preuve.libelle)

  return (
    <section className="proof-band" aria-label={preuvesVerifiees.length ? 'Repères vérifiés' : 'Périmètre des prestations data'}>
      {preuvesVerifiees.length ? preuvesVerifiees.map((preuve, index) => (
        <div className="proof-point" key={`${preuve.libelle}-${index}`}>
          <span className="proof-index">{preuve.valeur}</span>
          <div><h2>{preuve.libelle}</h2>{preuve.precision && <p>{preuve.precision}</p>}</div>
        </div>
      )) : POINTS.map(([titre, texte], index) => (
        <div className="proof-point" key={titre}>
          <span className="proof-index">0{index + 1}</span>
          <div><h2>{titre}</h2><p>{texte}</p></div>
        </div>
      ))}
    </section>
  )
}
