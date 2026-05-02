
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Hero from '@/components/Hero.jsx';
import AboutDoctor from '@/components/AboutDoctor.jsx';
import Services from '@/components/Services.jsx';
import Specializations from '@/components/Specializations.jsx';
import WhyChooseUs from '@/components/WhyChooseUs.jsx';
import Testimonials from '@/components/Reviews.jsx';
import AppointmentForm from '@/components/AppointmentForm.jsx';
import EmergencyContact from '@/components/EmergencyContact.jsx';
import ContactLocation from '@/components/ContactLocation.jsx';
import Footer from '@/components/Footer.jsx';
import { Toaster } from '@/components/ui/sonner';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Dr. Sidhnath Singh - Expert Cardiologist in Delhi | Advanced Heart Care</title>
        <meta
          name="description"
          content="Dr. Sidhnath Singh offers expert cardiology services in Delhi with 10+ years of experience. Specializing in interventional cardiology, angioplasty, and heart failure management. Book your appointment today."
        />
      </Helmet>

      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          {/* <AboutDoctor /> */}
          <Services />
          {/* <Specializations /> */}
          {/* <WhyChooseUs /> */}
          <Testimonials />
          {/* <AppointmentForm /> */}
          <EmergencyContact />
          <ContactLocation />
        </main>
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default HomePage;
