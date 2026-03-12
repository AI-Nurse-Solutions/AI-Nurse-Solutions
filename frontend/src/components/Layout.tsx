import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="logo">
            <span className="logo-mark">NIN</span>
            AI Nurse Solutions
          </NavLink>
          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} end>Home</NavLink>
            <NavLink to="/framework" className={({ isActive }) => isActive ? 'active' : ''}>NAIO</NavLink>
            <NavLink to="/incidents" className={({ isActive }) => isActive ? 'active' : ''}>CAIRLN</NavLink>
            <NavLink to="/resources" className={({ isActive }) => isActive ? 'active' : ''}>Resources</NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} AI Nurse Solutions &mdash; Nurse Intelligence Network.{' '}
          <a href="https://www.nurseintelligence.com" target="_blank" rel="noopener noreferrer">
            nurseintelligence.com
          </a>
        </p>
      </footer>
    </>
  )
}
