import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, PhoneCall, Home as HomeIcon } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/agents', label: 'Agents' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  
  const isDarkHeroPage = location.pathname === '/' || location.pathname === '/about'
  const needsDarkText = !isDarkHeroPage || scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-stone-50/90 backdrop-blur-md shadow-card py-3' : 'bg-transparent py-7'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className={`flex h-9 w-9 items-center justify-center rounded-full border ${needsDarkText ? 'border-charcoal-900 text-charcoal-900' : 'border-white text-white'}`}>
            <HomeIcon size={16} strokeWidth={2} />
          </span>
          <span className={`font-display text-2xl tracking-wide ${needsDarkText ? 'text-charcoal-900' : 'text-white'}`}>
            Estate<span className="text-brass-500">Haus</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors ${needsDarkText ? 'text-charcoal-900/75' : 'text-white/90'} hover:text-brass-500 ${isActive ? 'font-semibold' : 'font-normal'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a href="tel:+18005559876" className={`flex items-center gap-2 text-sm ${needsDarkText ? 'text-charcoal-900' : 'text-white'}`}>
            <PhoneCall size={16} className="text-brass-500" />
            +1 (800) 555-9876
          </a>
          <Link to="/properties" className="rounded-full bg-charcoal-900 px-6 py-2.5 text-sm font-medium text-stone-50 hover:bg-charcoal-800 transition-colors">
            View Listings
          </Link>
        </div>

        <button className={`lg:hidden ${needsDarkText ? 'text-charcoal-900' : 'text-white'}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-stone-50 border-t border-charcoal-900/10 mt-4">
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-charcoal-900 text-base">
                {l.label}
              </NavLink>
            ))}
            <Link to="/properties" onClick={() => setOpen(false)} className="rounded-full bg-charcoal-900 px-5 py-3 text-center text-sm font-medium text-stone-50">
              View Listings
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
