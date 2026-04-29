import { useState, useEffect } from 'react'
import './Hero.css'

const titles = ['Knowledge', 'Values', 'Excellence', 'Future']

function Hero({ onApplyClick }) {
  const [titleIdx, setTitleIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => { setLoaded(true) }, [])
  useEffect(() => {
    const t = setInterval(() => setTitleIdx(i => (i + 1) % titles.length), 2500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero-bg-image" />
      <div className="hero-bg-overlay" />
      <div className="hero-bg-pattern" />
      <div className="hero-particles">
        {[...Array(20)].map((_, i) => <span key={i} className="particle" style={{ '--i': i }} />)}
      </div>

      <div className={`hero-inner ${loaded ? 'visible' : ''}`}>
        <div className="hero-text">
          <div className="hero-tagline animate-item" style={{ '--delay': '0.1s' }}>
            <span className="tagline-line" />
            <span>Affiliated to Mahatma Gandhi University</span>
          </div>
          <h1 className="animate-item" style={{ '--delay': '0.3s' }}>
            Azharul Uloom
          </h1>
          <h2 className="animate-item" style={{ '--delay': '0.45s' }}>
            College of Arts & Science
          </h2>
          <p className="hero-desc animate-item" style={{ '--delay': '0.6s' }}>
            Where <span className="rotating-word" key={titleIdx}>{titles[titleIdx]}</span> meets 
            opportunity — shaping tomorrow's leaders with academic excellence and strong values.
          </p>
          <div className="hero-stats animate-item" style={{ '--delay': '0.8s' }}>
            <div className="stat">
              <strong>6</strong>
              <span>UG Programmes</span>
            </div>
            <div className="stat">
              <strong>3</strong>
              <span>Add-on Courses</span>
            </div>
            <div className="stat">
              <strong>300+</strong>
              <span>Students</span>
            </div>
          </div>
          <div className="hero-actions animate-item" style={{ '--delay': '1s' }}>
            <a href="#programmes" className="btn-hero-primary">
              Explore Programmes
              <span className="btn-arrow">→</span>
            </a>
            <button className="btn-hero-secondary" onClick={onApplyClick}>
              Apply Now
            </button>
          </div>
        </div>

        <div className="hero-visual animate-item" style={{ '--delay': '0.4s' }}>
          <div className="hero-logo-card">
            <img src="/image.png" alt="Azharul Uloom Logo" className="hero-logo" />
          </div>
          <div className="hero-float-card card-1">
            <span>🎓</span> 2026-27 Admissions Open
          </div>
          <div className="hero-float-card card-2">
            <span>⭐</span> MG University Affiliated
          </div>
        </div>
      </div>

      <div className={`hero-scroll-hint ${loaded ? 'visible' : ''}`}>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}

export default Hero
