import { useScrollReveal } from '../hooks/useScrollReveal'
import './Campus.css'

function Campus() {
  const [ref, visible] = useScrollReveal(0.1)

  return (
    <section className={`campus ${visible ? 'visible' : ''}`} id="campus" ref={ref}>
      <h2 className="section-title reveal-item">Our Campus</h2>
      <p className="section-subtitle reveal-item">A world-class learning environment</p>
      <div className="campus-image-wrapper reveal-item" style={{ '--i': 2 }}>
        <img src="/image%20copy%207.png" alt="Azharul Uloom College Campus" className="campus-image" />
        <div className="campus-overlay">
          <h3>Azharul Uloom College of Arts & Science</h3>
          <p>Modern infrastructure with Islamic architectural excellence</p>
        </div>
      </div>
    </section>
  )
}

export default Campus
