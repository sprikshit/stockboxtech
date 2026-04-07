import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Equity', href: '/#equity' },
  { label: 'Commodity', href: '/#commodity' },
  { label: 'IPOs', href: '/#ipos' },
  { label: 'Courses', href: '/courses' },
  { label: 'Blogs', href: '/#blogs' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      navigate('/')
      setTimeout(() => {
        const id = href.replace('/#', '')
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      navigate(href)
    }
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-sb-dark/90 backdrop-blur-md border-b border-sb-border shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <button onClick={() => navigate('/')} className="flex items-center gap-2 group">
          <div className="w-8 h-8">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path d="M16 2L26 8V16C26 21.5 21.5 26.5 16 30C10.5 26.5 6 21.5 6 16V8L16 2Z"
                stroke="#b5e550" strokeWidth="1.5" fill="none" />
              <path d="M10 20L14 14L18 17L22 12" stroke="#b5e550" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="22" cy="12" r="1.5" fill="#b5e550" />
            </svg>
          </div>
          <div className="leading-none text-left">
            <span className="font-display font-bold text-sb-text text-lg tracking-tight">StockBox</span>
            <p className="text-sb-muted text-[10px] font-body">We make investing simple!</p>
          </div>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `font-body text-sm transition-colors duration-200 relative group ${
                      isActive ? 'text-sb-lime' : 'text-sb-muted hover:text-sb-lime'
                    }`
                  }
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-sb-lime group-hover:w-full transition-all duration-300" />
                </NavLink>
              ) : (
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="font-body text-sm text-sb-muted hover:text-sb-lime transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-sb-lime group-hover:w-full transition-all duration-300" />
                </button>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate('/courses')}
            className="btn-outline text-sm py-2 px-5"
          >
            Get Started
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-sb-lime transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-sb-lime transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-sb-lime transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-sb-forest border-b border-sb-border px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="font-body text-sb-muted hover:text-sb-lime transition-colors py-1 text-left"
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => navigate('/courses')} className="btn-primary text-center text-sm mt-2">
            Get Started
          </button>
        </div>
      )}
    </header>
  )
}
