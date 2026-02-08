import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutIMI from './pages/AboutIMI';
import AboutInfinityCare from './pages/AboutInfinityCare';
import Services from './pages/Services';
import EducationalLibrary from './pages/EducationalLibrary';
import Testimonials from './pages/Testimonials';
import ContactUs from './pages/ContactUs';
import Inquiry from './pages/Inquiry';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-imi" element={<AboutIMI />} />
            <Route path="/about-infinity-care" element={<AboutInfinityCare />} />
            <Route path="/services" element={<Services />} />
            <Route path="/educational-library" element={<EducationalLibrary />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/inquiry" element={<Inquiry />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
