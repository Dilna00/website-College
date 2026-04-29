import { useState } from 'react'
import './ApplyModal.css'
import { ugProgrammes, addonCourses } from '../data/products'

function ApplyModal({ onClose }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', programme: '', addon: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {submitted ? (
          <div className="success-msg">
            <span className="success-icon">✅</span>
            <h2>Application Submitted!</h2>
            <p>Thank you <strong>{formData.name}</strong>! We will contact you soon.</p>
            <button className="btn-primary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <h2>📝 Apply Now</h2>
            <p className="modal-sub">Fill in your details to apply for admission</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your full name" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Enter your phone number" />
              </div>
              <div className="form-group">
                <label>Select Programme *</label>
                <select name="programme" value={formData.programme} onChange={handleChange} required>
                  <option value="">-- Choose a programme --</option>
                  {ugProgrammes.map(p => (
                    <option key={p.id} value={p.name}>{p.name} - {p.fullName}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Add-on Course (Optional)</label>
                <select name="addon" value={formData.addon} onChange={handleChange}>
                  <option value="">-- None --</option>
                  {addonCourses.map(c => (
                    <option key={c.id} value={c.name}>{c.name} - {c.fullName}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Any additional message..." rows={3} />
              </div>
              <button type="submit" className="btn-primary submit-btn">Submit Application</button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default ApplyModal
