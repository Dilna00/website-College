import { facilities } from '../data/products'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Facilities.css'

function Facilities() {
  const [ref, visible] = useScrollReveal(0.1)

  return (
    <section className={`facilities ${visible ? 'visible' : ''}`} id="facilities" ref={ref}>
      <h2 className="section-title reveal-item">Our Facilities</h2>
      <p className="section-subtitle reveal-item">Everything you need for a great campus experience</p>
      <div className="facilities-grid">
        {facilities.map((f, i) => (
          <div className="facility-card reveal-item" key={i} style={{ '--i': i }}>
            <span className="facility-icon">{f.icon}</span>
            <h4>{f.name}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Facilities
