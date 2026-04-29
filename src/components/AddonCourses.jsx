import { addonCourses } from '../data/products'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './AddonCourses.css'

function AddonCourses() {
  const [ref, visible] = useScrollReveal(0.1)

  return (
    <section className={`addon-courses ${visible ? 'visible' : ''}`} id="addon" ref={ref}>
      <h2 className="section-title reveal-item">Add-on Courses</h2>
      <p className="section-subtitle reveal-item">Industry-ready skill development programmes</p>
      <div className="addon-grid">
        {addonCourses.map((course, i) => (
          <div className="addon-card reveal-item" key={course.id} style={{ '--i': i }}>
            <div className="addon-icon">{course.icon}</div>
            <h3>{course.name}</h3>
            <p className="addon-full">{course.fullName}</p>
            <p className="addon-desc">{course.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AddonCourses
