import SalesChart from './SalesChart.jsx'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="stack">
        <h1>Vos données ne doivent pas vous ralentir.</h1>
        <p className="mut">Nous réunissons les chiffres éparpillés de votre PME et les transformons en tableaux de bord, alertes et prévisions qui vous aident à décider.</p>
        <div className="row">
          <a className="btn" href="#contact">Parler de mes données</a>
          <a className="btn alt" href="#cas">Voir les cas d'usage</a>
        </div>
      </div>
      <SalesChart />
    </header>
  )
}
