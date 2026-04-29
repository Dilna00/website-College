import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Posters from './components/Posters'
import Campus from './components/Campus'
import Programmes from './components/Programmes'
import AddonCourses from './components/AddonCourses'
import Facilities from './components/Facilities'
import Footer from './components/Footer'
import ApplyModal from './components/ApplyModal'
import './App.css'

function App() {
  const [showApply, setShowApply] = useState(false)

  return (
    <div className="app">
      <Navbar onApplyClick={() => setShowApply(true)} />
      <Hero onApplyClick={() => setShowApply(true)} />
      <Posters />
      <Campus />
      <Programmes />
      <AddonCourses />
      <Facilities />
      <Footer />
      {showApply && <ApplyModal onClose={() => setShowApply(false)} />}
    </div>
  )
}

export default App
