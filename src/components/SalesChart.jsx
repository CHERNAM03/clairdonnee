import { useState } from 'react'
import { VENTES } from '../data.js'

const MOIS = 'JFMAMJJASOND'
const DX = [9, -6, 4, -9, 7, -3, 8, -7, 3, -8, 6, -5]
const Y = [60, 150, 95, 170, 45, 120, 160, 70, 135, 55, 165, 100]
const COULEURS = ['var(--mut)', 'var(--sig)', 'var(--acc)']
const x = (i) => 18 + i * 33
const y = (v) => 185 - v * 1.7

export default function SalesChart() {
  const [reunies, setReunies] = useState(true)
  const total = VENTES.reduce((a, b) => a + b, 0)

  return (
    <div className="panel">
      <div className="switch">
        <button type="button" aria-pressed={!reunies} onClick={() => setReunies(false)}>Données dispersées</button>
        <button type="button" aria-pressed={reunies} onClick={() => setReunies(true)}>Données réunies</button>
      </div>
      <svg viewBox="0 0 400 210" role="img" aria-label="Ventes mensuelles, exemple">
        {[40, 75, 110, 145, 180].map((l) => <line key={l} x1="10" x2="390" y1={l} y2={l} stroke="var(--line)" />)}
        {reunies ? (
          <>
            <polyline points={VENTES.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke="var(--acc)" strokeWidth="3" />
            {VENTES.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === 7 ? 7 : 3.5} fill={i === 7 ? 'var(--sig)' : 'var(--acc)'} />)}
            <text x={x(7)} y="128" textAnchor="middle" fontSize="12" fill="var(--fg)">Baisse en août</text>
          </>
        ) : (
          VENTES.map((_, i) => <circle key={i} cx={x(i) + DX[i]} cy={Y[i]} r="6" fill={COULEURS[i % 3]} opacity=".75" />)
        )}
        {[...MOIS].map((m, i) => <text key={i} x={x(i)} y="204" textAnchor="middle" fontSize="11" fill="var(--mut)">{m}</text>)}
      </svg>
      <div className="kpis">
        <div><b>{reunies ? 1 : 6}</b>Sources</div>
        <div><b>{reunies ? `${total} k€` : '?'}</b>Chiffre d'affaires, 12 mois</div>
        <div><b>{reunies ? 'Août' : '?'}</b>Alerte</div>
      </div>
      <small>Données fictives, à titre d'illustration.</small>
    </div>
  )
}
