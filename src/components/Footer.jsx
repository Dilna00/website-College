import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-col">
          <h3>🎓 Azharul Uloom</h3>
          <p>College of Arts & Science</p>
          <p className="affiliated-text">(Affiliated to Mahatma Gandhi University)</p>
          <p>Empowering minds, building futures with quality education and strong values.</p>
        </div>
        <div className="footer-col">
          <h4>UG Programmes</h4>
          <ul>
            <li>BCA</li>
            <li>BBA</li>
            <li>B.Com</li>
            <li>BA Arabic</li>
            <li>BA English</li>
            <li>BSW</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Add-on Courses</h4>
          <ul>
            <li>AI and Machine Learning</li>
            <li>Cyber Security</li>
            <li>Data Science</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li>📞 +91 XXX XXX XXXX</li>
            <li>✉️ info@azharululoom.ac.in</li>
            <li>📍 Azharul Uloom College</li>
            <li>🌐 www.azharululoom.ac.in</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Azharul Uloom College of Arts & Science. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
