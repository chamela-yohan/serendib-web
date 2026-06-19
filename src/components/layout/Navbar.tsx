import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, MapPin, LogOut, LayoutDashboard, Phone } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const close = () => setOpen(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    close()
  }

  const isActive = (path: string) =>
    location.pathname === path
      ? 'text-ocean-600 font-medium'
      : 'text-stone-600 hover:text-ocean-600'

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-md border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" onClick={close} className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-ocean-600 rounded-xl flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-ocean-950">
              Serendib <span className="text-ocean-600">AI</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/emergency" className={`text-sm transition-colors ${isActive('/emergency')}`}>
              Emergency
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className={`text-sm transition-colors ${isActive('/dashboard')}`}>
                  My Trips
                </Link>
                <span className="text-cream-200 select-none">|</span>
                <span className="text-sm text-stone-400">
                  {user?.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-coral-500 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className={`text-sm transition-colors ${isActive('/login')}`}>
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-ocean-600 hover:bg-ocean-700 text-white text-sm px-5 py-2 rounded-full transition-colors"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-cream-100 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-cream-200 px-4 py-5 space-y-1">
          <Link to="/emergency" onClick={close}
            className="flex items-center gap-2 text-sm text-stone-600 py-2.5 px-3 rounded-xl hover:bg-cream-50">
            <Phone className="w-4 h-4" /> Emergency
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={close}
                className="flex items-center gap-2 text-sm text-stone-600 py-2.5 px-3 rounded-xl hover:bg-cream-50">
                <LayoutDashboard className="w-4 h-4" /> My Trips
              </Link>
              <div className="border-t border-cream-200 pt-3 mt-2">
                <p className="text-xs text-stone-400 px-3 mb-2">Signed in as {user?.email}</p>
                <button onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-coral-500 py-2.5 px-3 w-full rounded-xl hover:bg-coral-50">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-2 pt-3 border-t border-cream-200">
              <Link to="/login" onClick={close}
                className="text-sm text-stone-600 py-2.5 px-3 rounded-xl hover:bg-cream-50">
                Log in
              </Link>
              <Link to="/register" onClick={close}
                className="bg-ocean-600 text-white text-sm py-3 px-4 rounded-full text-center">
                Get started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}