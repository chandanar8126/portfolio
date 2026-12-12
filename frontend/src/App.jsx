import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalSkills from './components/TechnicalSkills'
import JourneyMap from './components/JourneyMap'
import Services from './components/Services'
import Projects from './components/Projects'
import MemoryGallery from './components/MemoryGallery'
import Internships from './components/Internships'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <TechnicalSkills />
      <Internships />
      <Services />
      <Projects />
      <JourneyMap />
      <MemoryGallery />
      <SoftSkills />
      <Contact />
      <Footer />
    </>
  )
}

export default App
