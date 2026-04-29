import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Posters.css'

const posters = [
  { src: '/image%20copy.png', alt: 'Poster 1' },
  { src: '/image%20copy%202.png', alt: 'Poster 2' },
  { src: '/image%20copy%203.png', alt: 'Poster 3' },
  { src: '/image%20copy%204.png', alt: 'Poster 4' },
  { src: '/image%20copy%205.png', alt: 'Poster 5' },
  { src: '/image%20copy%206.png', alt: 'Poster 6' },
]

function Posters() {
  const [lightbox, setLightbox] = useState(null)
  const [ref, visible] = useScrollReveal(0.08)

  return (
    <section className={`posters ${visible ? 'visible' : ''}`} id="posters" ref={ref}>
      <div className="posters-inner">
        <div className="posters-header">
          <span className="posters-badge">📢 Latest Updates</span>
          <h2>Admissions Open 2026-27</h2>
          <p>Explore our latest announcements and updates</p>
        </div>

        <div className="poster-gallery">
          {posters.map((p, i) => (
            <div
              key={i}
              className="poster-item"
              style={{ '--d': `${i * 0.1}s` }}
              onClick={() => setLightbox(i)}
            >
              <div className="poster-img-wrap">
                <img src={p.src} alt={p.alt} />
                <div className="poster-hover">
                  <span className="poster-icon">🔍</span>
                  <span className="poster-label">View</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="poster-lightbox" onClick={() => setLightbox(null)}>
          <button className="plb-close" onClick={() => setLightbox(null)}>✕</button>
          <button className="plb-arrow plb-prev" onClick={e => { e.stopPropagation(); setLightbox((lightbox - 1 + posters.length) % posters.length) }}>‹</button>
          <img src={posters[lightbox].src} alt={posters[lightbox].alt} onClick={e => e.stopPropagation()} />
          <button className="plb-arrow plb-next" onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % posters.length) }}>›</button>
          <div className="plb-counter">{lightbox + 1} / {posters.length}</div>
        </div>
      )}
    </section>
  )
}

export default Posters
