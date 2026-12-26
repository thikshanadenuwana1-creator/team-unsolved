import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  const goHome = (hash) => {
    navigate('/')
    // wait for navigation, then smooth-scroll to the section
    setTimeout(() => {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">TU</Link>
      <nav className="navbar__links">
        <button onClick={() => goHome('#rules')}>Rules</button>
        <button onClick={() => goHome('#leaders')}>Leaders</button>
        <button onClick={() => goHome('#members')}>Members</button>
        <Link to="/register">Register</Link>
        <Link to="/admin">Admin</Link>
      </nav>
    </header>
  )
}
