import { useState } from 'react'

const links = [
  { href: '#why', label: 'Why Organic' },
  { href: '#steps', label: 'Getting Started' },
  { href: '#crops', label: 'Starter Crops' },
  { href: '#tips', label: 'Tips' },
  { href: '#fertilizers', label: 'Fertilizers' },
  { href: '#healthy-food', label: 'Healthy Food' },
  { href: '#planner', label: 'Planner' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <a href="#home" className="logo">🌱 Open-Farming</a>
        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>
        <nav id="site-nav" className={menuOpen ? 'site-nav open' : 'site-nav'}>
          <ul>
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => setMenuOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
