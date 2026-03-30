import { Link, useLocation } from 'react-router-dom'

interface NavbarProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const location = useLocation()

  return (
    <nav className="navbar navbar-expand-lg sticky-top frt-navbar">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 frt-brand" to="/">
          <span className="frt-brand-icon">⚡</span>
          <span className="frt-brand-name">Formula Reaction Time</span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link
                className={`nav-link frt-nav-link ${location.hash === '#/' || location.pathname === '/' ? 'active' : ''}`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link frt-nav-link ${location.hash.startsWith('#/terms') ? 'active' : ''}`}
                to="/terms"
              >
                Terms &amp; Conditions
              </Link>
            </li>
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <button
                className="btn btn-sm frt-theme-toggle rounded-pill px-3"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <><i className="bi bi-sun-fill me-1" />Light</>
                ) : (
                  <><i className="bi bi-moon-fill me-1" />Dark</>
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
