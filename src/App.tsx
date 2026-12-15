import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import FocusAreas from "./components/FocusAreas";
import Impact from "./components/Impact";
import Team from "./components/Team";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import DonateContact from "./components/DonateContact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <FocusAreas />
        <Impact />
        <Team />
        <Gallery />
        <Testimonials />
        <Newsletter />
        <DonateContact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
