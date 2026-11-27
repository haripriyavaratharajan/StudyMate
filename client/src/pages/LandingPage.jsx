import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Hero from '../components/landing/Hero';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import Showcases from '../components/landing/Showcases';
import AcademicDisciplines from '../components/landing/AcademicDisciplines';
import HowItWorks from '../components/landing/HowItWorks';
import Testimonials from '../components/landing/Testimonials';
import FaqSection from '../components/landing/FaqSection';

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturesGrid />
        <Showcases />
        <AcademicDisciplines />
        <HowItWorks />
        <Testimonials />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
