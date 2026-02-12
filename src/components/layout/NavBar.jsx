import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'

const MilitaryNavbar = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'HOME', to: '/' },
    { label: 'ABOUT THE ARMY', to: '/about' },
    { label: 'BASES & PERSONNEL', to: '/bases' },
    { label: 'EQUIPMENT', to: '/equipment' },
    { label: 'CONTACT', to: '/contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="sticky top-0 z-50 border-b-4 border-sand/40 bg-gradient-to-r from-[#2a3a20] to-[#1a2a10] backdrop-blur">
      <div className="mx-auto max-w-full px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-saffron bg-dark-olive/60 text-saffron font-display text-sm">
              🇮🇳
            </div>
            <div className="hidden sm:block">
              <p className="text-xs uppercase tracking-[0.5em] text-sand/70">Indian Army</p>
              <p className="font-display text-sm text-saffron">Personnel Grid</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition ${
                  isActive(item.to)
                    ? 'border-b-2 border-saffron text-saffron bg-dark-olive/40'
                    : 'text-sand/80 hover:text-saffron hover:bg-dark-olive/30'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Auth Section */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden sm:flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs text-sand/60">{user.role === 'officer' ? 'Head Officer' : 'Soldier'}</p>
                  <p className="font-display text-sm text-sand">{user.name}</p>
                </div>
                <button
                  onClick={logout}
                  className="rounded border border-red-500/60 bg-red-500/20 px-4 py-2 text-xs font-semibold text-red-300 uppercase tracking-widest transition hover:bg-red-500/30"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded border border-saffron/70 bg-saffron/20 px-4 py-2 text-xs font-semibold text-saffron uppercase tracking-widest transition hover:bg-saffron/30"
              >
                Login
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-sand/80 hover:text-saffron"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 border-t border-sand/20 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 text-xs uppercase tracking-[0.3em] ${
                  isActive(item.to)
                    ? 'border-l-4 border-saffron text-saffron bg-dark-olive/40'
                    : 'text-sand/80 hover:text-saffron'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={() => {
                  logout()
                  setMobileMenuOpen(false)
                }}
                className="w-full text-left px-4 py-2 text-xs font-semibold text-red-300 uppercase tracking-widest hover:bg-red-500/10"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default MilitaryNavbar
