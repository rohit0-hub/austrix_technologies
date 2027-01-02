import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Careers from './components/Careers';
import Contact from './components/Contact';
import CaseStudies from './components/CaseStudies';
import WhatsAppWidget from './components/WhatsAppWidget';
import Footer from './components/Footer';
import { ScrollProgressRail, CursorSpotlight, AmbientBackdrop } from './components/Effects3D';

// Scroll to top component
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <AmbientBackdrop />
        <CursorSpotlight />
        <Navbar />
        <ScrollProgressRail />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/work" element={<CaseStudies />} />
            <Route path="/tech-stack" element={<TechStack />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
}

export default App;
