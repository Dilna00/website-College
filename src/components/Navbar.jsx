import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar({ onApplyClick }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-brand">
        <img src="/image.png" alt="College Logo" className="nav-logo" />
        <div className="brand-text">
          <h1>Azharul Uloom</h1>
          <span className="brand-sub">College of Arts & Science</span>
        </div>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#programmes">Programmes</a></li>
        <li><a href="#addon">Add-on Courses</a></li>
        <li><a href="#facilities">Facilities</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button className="nav-cta" onClick={onApplyClick}>Apply Now</button>
    </nav>
  )
}

export default Navbar
