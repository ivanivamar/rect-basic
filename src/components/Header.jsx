import { Link, NavLink } from 'react-router-dom'
import { appName } from '../config.js'
import './Header.css'

function Header({ isAuthenticated, onSignOut }) {
  return (
    <header className="site-header">
      <div className="header-content">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span className="brand-name">{appName}</span>
        </Link>
        <nav className="navigation" aria-label="Navegación principal">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/heroes">Héroes</NavLink>
          <NavLink to="/tareas">Tareas</NavLink>
          <NavLink to="/hooks">Hooks</NavLink>
          <NavLink to="/admin">Administración</NavLink>
        </nav>
        {isAuthenticated ? (
          <button type="button" className="auth-button" onClick={onSignOut}>Cerrar sesión</button>
        ) : (
          <Link className="auth-button" to="/login">Iniciar sesión</Link>
        )}
      </div>
    </header>
  )
}

export default Header
