import { URBANSTAY } from '../data.js'
import { ArrowRight, Database, Table2 } from 'lucide-react'

export default function UseCases() {
  return (
    <section id="cas" className="urbanstay-case">
      <header className="urbanstay-heading">
        <span className="tag">Étude de pilotage hôtelier</span>
        <h2>{URBANSTAY.titre}</h2>
        <p className="mut">{URBANSTAY.introduction}</p>
      </header>

      <div className="case-result-note" role="note" aria-label="Résultats du rapport UrbanStay" tabIndex="0">
        <p className="sr-only">Lecture des résultats : {URBANSTAY.messagesResultats.join(' ')}</p>
        <div className="case-result-track" aria-hidden="true">
          {[0, 1].map((copie) => (
            <div className="case-result-group" key={copie}>
              {URBANSTAY.messagesResultats.map((message) => <span className="case-result-item" key={message}>{message}</span>)}
            </div>
          ))}
        </div>
      </div>

      <div className="urbanstay-kpis">
        {URBANSTAY.indicateurs.map((indicateur) => (
          <article className="urbanstay-kpi" key={indicateur.libelle}>
            <strong>{indicateur.valeur}</strong>
            <h3>{indicateur.libelle}</h3>
            <p className="mut">{indicateur.detail}</p>
          </article>
        ))}
      </div>

      <div className="urbanstay-analysis">
        <article className="urbanstay-panel" id="urbanstay-indicateurs">
          <span className="tag">Indicateur détaillé</span>
          <h3>Taux d’annulation selon le périmètre</h3>
          <div className="cancellation-chart" role="img" aria-label="Taux d’annulation : Confort 8,46 %, canal en ligne 8,73 %, Suites 10 %, ensemble environ 10 %">
            {URBANSTAY.annulations.map((item) => (
              <div className="cancellation-row" key={item.nom}>
                <div className="cancellation-label"><span>{item.nom}</span><b>{item.valeur.toLocaleString('fr-FR')} %</b></div>
                <div className="cancellation-track"><span style={{ width: `${Math.min(item.valeur / 12 * 100, 100)}%` }} /></div>
                <small>{item.detail}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="urbanstay-panel" id="urbanstay-modele">
          <div className="model-title">
            <span className="tag">01 / Modèle de données</span>
            <h3>Un modèle en flocon simplifié</h3>
          </div>
          <div className="model-legend">
            <span><i className="fact-dot" />Table de faits</span>
            <span><i className="dimension-dot" />Dimensions</span>
          </div>
          <div className="relation-list" aria-label="Relations entre les tables UrbanStay">
            {URBANSTAY.modele.relations.map((relation) => (
              <div className="relation-row" key={`${relation.source}-${relation.cible}`}>
                <div className={`relation-table ${relation.source === URBANSTAY.modele.fait ? 'table-fact' : 'table-dimension'}`}>
                  <small>{relation.source === URBANSTAY.modele.fait ? 'Fait' : 'Dimension'}</small>
                  <b>{relation.source}</b>
                </div>
                <div className="relation-link">
                  <span>{relation.cardinalite}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                  <code>{relation.cle}</code>
                </div>
                <div className={`relation-table ${relation.cible === URBANSTAY.modele.fait ? 'table-fact' : 'table-dimension'}`}>
                  <small>{relation.cible === URBANSTAY.modele.fait ? 'Fait' : 'Dimension'}</small>
                  <b>{relation.cible}</b>
                </div>
              </div>
            ))}
          </div>
          <p className="model-note">{URBANSTAY.modele.note}</p>
          <h4 className="subsection-title">02 / Stack technique</h4>
          <div className="stack-grid" aria-label="Outils et rôles dans le projet">
            {URBANSTAY.outils.map((outil, index) => (
              <article className={`stack-tool stack-${outil.type}`} key={outil.nom}>
                <span className="stack-step">0{index + 1}</span>
                {index === 0 ? <Database size={20} aria-hidden="true" /> : <Table2 size={20} aria-hidden="true" />}
                <b>{outil.nom}</b>
                <small>{outil.role}</small>
              </article>
            ))}
          </div>
          <h4 className="subsection-title">03 / Rapport Power BI</h4>
          <ul className="dashboard-pages">
            {URBANSTAY.tableauDeBord.map((page, index) => <li key={page}><span>0{index + 1}</span>{page}</li>)}
          </ul>
        </article>
      </div>

      <div className="urbanstay-recommendations" id="urbanstay-actions">
        <div>
          <span className="tag">Pistes d’action issues de l’analyse</span>
          <h3>Des indicateurs aux décisions</h3>
        </div>
        <ul>{URBANSTAY.recommandations.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>

      <aside className="data-quality-note">
        <h3>Fiabilité des données</h3>
        <p>{URBANSTAY.qualiteDonnees}</p>
      </aside>

      <p className="case-validation"><b>À confirmer avant publication :</b> {URBANSTAY.statut}</p>
      <a className="btn urbanstay-cta" href="#contact">Demander le rapport complet</a>
    </section>
  )
}
