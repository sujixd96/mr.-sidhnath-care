import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop.jsx';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AppointmentPage from "./pages/AppointmentPage.jsx";
import ReviewsPage from "./pages/ReviewsPage.jsx";

function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
      </Routes>

    </Router>
  );
}

export default App;