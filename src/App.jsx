import TopBar from './components/TopBar.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Welcome from './components/Welcome.jsx'
import Outcomes from './components/Outcomes.jsx'
import Authority from './components/Authority.jsx'
import RangeOfMotion from './components/RangeOfMotion.jsx'
import Conditions from './components/Conditions.jsx'
import CTABand from './components/CTABand.jsx'
import Gallery from './components/Gallery.jsx'
import Process from './components/Process.jsx'
import WhyUs from './components/WhyUs.jsx'
import Testimonials from './components/Testimonials.jsx'
import MapSection from './components/MapSection.jsx'
import BookingForm from './components/BookingForm.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'

// Page order follows the 15-section structure from structure-and-motion-kit.md,
// with the original concept brief's signature Range of Motion section and
// Process bonus section kept in place alongside it. No separate team grid —
// it's a one-doctor clinic, so Authority already covers "meet the person".
export default function App() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Outcomes />
        <Authority />
        <RangeOfMotion />
        <Conditions />
        <CTABand />
        <Gallery />
        <Process />
        <WhyUs />
        <Testimonials />
        <MapSection />
        <BookingForm />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
