import HeroCard from './HeroCard.jsx'
import './HeroList.css'

function HeroList({ heroes, onDelete }) {
  if (heroes.length === 0) {
    return <p className="empty-state">No hay héroes disponibles en este momento.</p>
  }

  return (
    <ul className="hero-list" aria-label="Lista de héroes">
      {heroes.map((hero) => (
        <li key={hero.id}>
          <HeroCard hero={hero} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}

export default HeroList
