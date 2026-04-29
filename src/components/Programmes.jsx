import { ugProgrammes } from '../data/products'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Programmes.css'

function Programmes() {
  const [ref, visible] = useScrollReveal(0.1)

  return (
    <section className={`programmes ${visible ? 'visible' : ''}`} id="programmes" ref={ref}>
      <h2 className="section-title reveal-item">UG Programmes</h2>
      <p className="section-subtitle reveal-item">Choose from our diverse range of undergraduate programmes</p>
      <div className="programmes-grid">
        {ugProgrammes.map((prog, i) => (
          <div className="programme-card reveal-item" key={prog.id} style={{ '--i': i }}>
            <div className="prog-icon">{prog.icon}</div>
            <h3>{prog.name}</h3>
            <p className="prog-full">{prog.fullName}</p>
            <p className="prog-desc">{prog.description}</p>
            <div className="prog-meta">
              <span>⏳ {prog.duration}</span>
              <span>🎓 {prog.seats} Seats</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Programmes
