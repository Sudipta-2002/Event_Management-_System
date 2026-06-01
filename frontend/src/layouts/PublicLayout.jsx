import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, ShieldCheck, X } from 'lucide-react'

function PublicLayout({ currentUser, onLogout }) {
  const [open, setOpen] = useState(false)
  const userInitial = currentUser?.name?.charAt(0).toUpperCase()

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="StarVnt home">
          <span className="brand-mark">S</span>
          <span>
            StarVnt
            <small>Event Booking</small>
          </span>
        </Link>
        <button className="icon-button mobile-only" type="button" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={open ? 'site-nav open' : 'site-nav'}>
          <NavLink to="/" onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/categories" onClick={() => setOpen(false)}>
            Categories
          </NavLink>
          <NavLink to="/packages" onClick={() => setOpen(false)}>
            Packages
          </NavLink>
          {currentUser ? (
            <div className="user-menu">
              <span className="user-avatar">{userInitial}</span>
              <span>{currentUser.name}</span>
              <button type="button" onClick={onLogout}>
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" onClick={() => setOpen(false)}>
              Login
            </NavLink>
          )}
          <Link className="button button-dark" to="/admin">
            <ShieldCheck size={17} /> Admin
          </Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default PublicLayout
