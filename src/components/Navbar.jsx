import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import foundationLogo from '../assets/foundation-logo-circle.png'

const links = [
  ['/', 'Home'], ['/about', 'About Us'], ['/focus-areas', 'Focus Areas'],
  ['/initiatives', 'Initiatives'], ['/gallery', 'Gallery'], ['/contact', 'Contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--solid' : ''}`}>
      <Link className="brand" to="/" aria-label="Samadhan Patra Foundation home" onClick={() => setOpen(false)}>
        <img className="brand-logo" src={foundationLogo} alt="" />
        <span className="brand-copy"><strong>SAMADHAN PATRA</strong><small>FOUNDATION</small></span>
      </Link>
      <nav className={`nav-links ${open ? 'nav-links--open' : ''}`} aria-label="Main navigation">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
        <Link className="nav-donate" to="/donate" onClick={() => setOpen(false)}>Donate <ArrowUpRight size={16} /></Link>
      </nav>
      <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
