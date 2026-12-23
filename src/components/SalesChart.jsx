import { useState } from 'react'
import { VENTES } from '../data.js'

const MOIS = 'JFMAMJJASOND'
const SOURCES = [
  { nom: 'CRM', valeurs: [40, 46, 48, 54, 60, 62, 60, 58, 68, 72, 79, 91], couleur: 'var(--acc)' },
  { nom: 'Caisse', valeurs: [42, 44, 52, 47, 54, 62, 57, 55, 64, 69, 75, 90], couleur: 'var(--sig)' },
  { nom: 'Excel', valeurs: [38, 48, 50, 45, 58, 59, 61, 59, 66, 74, 77, 88], couleur: 'var(--mut)' },
]
const x = (i) => 54 + i * 29.5
const y = (v) => 200 - v * 1.5

export default function SalesChart() {
  const [reunies, setReunies] = useState(true)
  const total = VENTES.reduce((a, b) => a + b, 0)
  const baisseAout = Math.round((1 - VENTES[7] / VENTES[6]) * 100)

  return (
    <div className="panel chart-panel">
      <div className="switch">
        <button type="button" aria-pressed={!reunies} onClick={() => setReunies(false)}>Données dispersées</button>
        <button type="button" aria-pressed={reunies} onClick={() => setReunies(true)}>Données réunies</button>
      </div>
      <div className="chart-heading">
        <h2>Chiffre d’affaires mensuel</h2>
        <span>k€</span>
      </div>
      <svg viewBox="0 0 400 240" role="img" aria-label={reunies ? 'Chiffre d’affaires mensuel consolidé, total fictif 716 milliers d’euros' : 'Comparaison fictive des chiffres issus du CRM, de la caisse et d’Excel'}>
        <title>{reunies ? 'Évolution consolidée' : 'Écarts entre les sources'}</title>
        {[0, 25, 50, 75, 100].map((valeur) => (
          <g key={valeur}>
            <line x1="45" x2="390" y1={y(valeur)} y2={y(valeur)} stroke="var(--line)" />
            <text x="36" y={y(valeur) + 4} textAnchor="end" fontSize="10" fill="var(--mut)">{valeur}</text>
          </g>
        ))}
        {reunies ? (
          <>
            <polyline points={VENTES.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke="var(--acc)" strokeWidth="3" />
            {VENTES.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === 7 ? 5 : 3} fill={i === 7 ? 'var(--sig)' : 'var(--acc)'} />)}
            <text x={x(7)} y={y(VENTES[7]) - 17} textAnchor="middle" fontSize="11" fill="var(--fg)">Août : −{baisseAout} %</text>
            <line x1={x(7)} y1={y(VENTES[7]) - 13} x2={x(7)} y2={y(VENTES[7]) - 6} stroke="var(--sig)" strokeWidth="1.5" />
          </>
        ) : (
          SOURCES.map((source) => (
            <polyline key={source.nom} points={source.valeurs.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={source.couleur} strokeWidth="2.5" />
          ))
        )}
        {[...MOIS].map((m, i) => <text key={i} x={x(i)} y="222" textAnchor="middle" fontSize="10" fill="var(--mut)">{m}</text>)}
      </svg>
      {!reunies && <div className="chart-legend">{SOURCES.map((source) => <span key={source.nom}><i style={{ background: source.couleur }} />{source.nom}</span>)}</div>}
      <div className="kpis">
        <div><b>{reunies ? '1 base' : '9 sources'}</b><span>{reunies ? 'Base unique' : 'CRM, caisse, Excel…'}</span></div>
        <div><b>{reunies ? '10 min' : '2 jours'}</b><span>Consolidation</span></div>
        <div><b>{reunies ? `−${baisseAout} %` : 'Aucune'}</b><span>{reunies ? 'Alerte en août' : 'Alerte détectée'}</span></div>
      </div>
      <small>Données fictives, à titre d'illustration.</small>
    </div>
  )
}
