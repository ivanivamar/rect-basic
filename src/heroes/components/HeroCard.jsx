import { Link } from 'react-router-dom'
import './HeroCard.css'

function HeroCard({ hero, onDelete }) {
  return (
    <article className="hero-card">
      <div className={`hero-avatar hero-avatar--${hero.color}`} aria-hidden="true">
        {hero.initials}
      </div>
      <p className="card-label">Héroe</p>
      <h2>{hero.name}</h2>
      <p className="hero-power">{hero.power}</p>
      <Link className="detail-button" to={`/detalle/${encodeURIComponent(hero.id)}`}>
        Ver detalle
        <span aria-hidden="true">↗</span>
      </Link>
      <button
        type="button"
        className="hero-delete"
        onClick={() => onDelete(hero.id)}
        aria-label={`Eliminar ${hero.name}`}
      >
        Eliminar héroe
      </button>
    </article>
  )
}

export default HeroCard
