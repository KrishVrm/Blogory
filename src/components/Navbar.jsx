import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isDark, toggleTheme, theme } = useTheme()

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Library', href: '#' },
    { label: 'Profile', href: '#' },
    { label: 'Stories', href: '#' },
    { label: 'Stats', href: '#' },
    { label: 'Following', href: '#' }
  ]

  return (
    <>
      <nav 
        className="w-full z-50 border-b transition-colors duration-300"
        style={{ backgroundColor: theme.bg.primary, borderColor: theme.card.border }}
      >
        <div className="max-w-full mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          {/* Hamburger Button - Mobile Only */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded transition-colors"
            style={{ color: theme.text.primary }}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <span className="font-bold text-base md:text-lg" style={{ color: theme.text.primary }}>Blogorie</span>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['Home', 'Blog', 'About', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-sm hover:underline transition-colors"
                style={{ color: theme.text.secondary }}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded transition-colors"
              aria-label="Toggle theme"
              style={{ color: theme.text.primary }}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Menu */}
      <aside
        className={`lg:hidden fixed left-0 top-20 h-[calc(100vh-80px)] w-64 transition-transform duration-300 z-40 overflow-y-auto ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ backgroundColor: theme.bg.primary }}
      >
        <div className="flex flex-col justify-between h-full p-6 space-y-6">
          <div className="space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-3 rounded-lg transition-colors hover:opacity-70 text-sm"
                onClick={() => setMobileMenuOpen(false)}
                style={{ color: theme.text.primary }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="space-y-3">
            <div className="pt-4" style={{ borderTopColor: theme.card.border, borderTopWidth: '1px' }}>
              <button
                className="w-full px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                style={{ 
                  backgroundColor: theme.text.primary, 
                  color: theme.bg.primary 
                }}
              >
                Write
              </button>
            </div>

            <a
              href="#"
              className="block text-xs text-center transition-colors hover:underline"
              style={{ color: theme.text.secondary }}
            >
              Sign in
            </a>
          </div>
        </div>
      </aside>
    </>
  )
}
