import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router'
import { Nav } from './components/layout/Nav'
import { Footer } from './components/layout/Footer'
import { Page } from './components/layout/Page'
import { SmoothScroll } from './lib/smooth-scroll'
import Home from './pages/Home'
import Fleet from './pages/Fleet'
import VehicleDetail from './pages/VehicleDetail'
import Booking from './pages/Booking'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SmoothScroll />
      <Nav />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/fleet" element={<Page><Fleet /></Page>} />
          <Route path="/fleet/:slug" element={<Page><VehicleDetail /></Page>} />
          <Route path="/booking" element={<Page><Booking /></Page>} />
          <Route path="/services" element={<Page><Services /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/legal/:doc" element={<Page><Legal /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
