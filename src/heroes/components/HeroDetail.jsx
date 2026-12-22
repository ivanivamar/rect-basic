import { Link, useParams } from 'react-router-dom'
import './HeroDetail.css'

function HeroDetail({ heroes }) {
  const { id } = useParams()
  const hero = heroes.find((item) => item.id === id)

  if (!hero) {
    return (
      <div className="intro">
        <h1>Héroe no encontrado</h1>
        <p>No hay ningún héroe con ese identificador.</p>
        <Link className="text-link" to="/heroes">Volver a los héroes</Link>
      </div>
    )
  }

  return (
    <div className="intro">
      <p className="eyebrow">Detalle del héroe</p>
      <h1>{hero.name}</h1>
      <p><strong>Poder:</strong> {hero.power}</p>
      <p className="hero-detail">{hero.description}</p>
      <Link className="text-link" to="/heroes">Volver a los héroes</Link>
    </div>
  )
}

export default HeroDetail
