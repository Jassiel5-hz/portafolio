import { useState } from 'react'
import '../styles/Navbar.css'

export function Navbar() {
  var [open, setOpen] = useState(false)

  var handleScroll = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-dot"></span>
        <span className="navbar-name">Jassiel Hernández</span>
      </div>

      {/* Desktop links */}
      <div className="navbar-links">
        <button onClick={() => handleScroll('sobre-mi')}>Sobre mí</button>
        <button onClick={() => handleScroll('proyectos')}>Proyectos</button>
        <button onClick={() => handleScroll('contacto')}>Contacto</button>
      </div>

      {/* Mobile hamburger */}
      <button className="navbar-burger" onClick={() => setOpen(!open)} aria-label="Menú">
        <span className={open ? 'bar bar-top open' : 'bar bar-top'}></span>
        <span className={open ? 'bar bar-mid open' : 'bar bar-mid'}></span>
        <span className={open ? 'bar bar-bot open' : 'bar bar-bot'}></span>
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div className="navbar-mobile">
          <button onClick={() => handleScroll('sobre-mi')}>Sobre mí</button>
          <button onClick={() => handleScroll('proyectos')}>Proyectos</button>
          <button onClick={() => handleScroll('contacto')}>Contacto</button>
        </div>
      )}
    </nav>
  )
}
