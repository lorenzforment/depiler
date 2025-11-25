import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="nav-logo">Cadastro de Pessoas</h2>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/list" className="nav-link">Lista</Link>
        </div>
      </div>
    </nav>
  )
}

export default Header
