import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice'
import { useState } from 'react'

export default function Navbar() {
  const { role, isAuthenticated } = useSelector(s => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const onLogout = () => {
    dispatch(logout())
    navigate('/login')
    setIsMenuOpen(false)
  }

  const getRoleColor = () => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800'
      case 'merchant': return 'bg-purple-100 text-purple-800'
      case 'member': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex-shrink-0 flex items-center group"
          >
            <span className="font-bold text-2xl text-white tracking-tight">
              Loyalty<span className="text-yellow-300">Pro</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && (
              <span className={`px-3 py-2 rounded-full text-xs font-medium ${getRoleColor()}`}>
                {role?.toUpperCase()}
              </span>
            )}

            {isAuthenticated && (
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-white text-blue-700 rounded-md text-sm font-medium hover:bg-blue-50 transition duration-200 shadow-sm"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            {isAuthenticated && (
              <span className={`mr-3 px-2 py-1 rounded-full text-xs font-medium ${getRoleColor()}`}>
                {role?.toUpperCase()}
              </span>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-100 hover:text-white hover:bg-blue-500 focus:outline-none transition duration-200"
            >
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-blue-700 pb-3 pt-2">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                className="text-blue-100 hover:bg-blue-600 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-200"
                to="/dashboard/admin"
                onClick={() => setIsMenuOpen(false)}
              >
                Admin
              </Link>
              <Link
                className="text-blue-100 hover:bg-blue-600 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-200"
                to="/dashboard/merchant"
                onClick={() => setIsMenuOpen(false)}
              >
                Merchant
              </Link>
              <Link
                className="text-blue-100 hover:bg-blue-600 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-200"
                to="/dashboard/member"
                onClick={() => setIsMenuOpen(false)}
              >
                Member
              </Link>
              <div className="pt-2">
                {isAuthenticated ? (
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 bg-white text-blue-700 rounded-md text-base font-medium hover:bg-blue-50 transition duration-200 shadow-sm"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="block px-3 py-2 bg-yellow-400 text-blue-900 rounded-md text-base font-medium hover:bg-yellow-300 transition duration-200 shadow-sm hover:shadow-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}