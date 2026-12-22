import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import Mission from "./components/Mission/Mission"
import FocusAreas from "./components/FocusAreas/FocusAreas"
import Stats from "./components/Stats/Stats"
import Team from "./components/Team/Team"
import Testimonials from "./components/Testimonials/Testimonials"
import Newsletter from "./components/Newsletter/Newsletter"
import Donations from "./components/Donations/Donations"
import Footer from "./components/Footer/Footer"
import Gallery from "./components/Gallery/Gallery"
import BackToTop from "./components/BackToTop/BackToTop"
import "./App.css"

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Mission />
      <FocusAreas />
      <Stats />
      <Team />
      <Gallery/>
      <Testimonials />
      <Newsletter />
      <Donations />
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
