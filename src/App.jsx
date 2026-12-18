import React from 'react';
import { MotionConfig } from 'framer-motion';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { About } from './components/About';
import { Owner } from './components/Owner';
import { Experience } from './components/Experience';
import { ProductCategories } from './components/ProductCategories';
import { ProductSearch } from './components/ProductSearch';
import { HealthcareEssentials } from './components/HealthcareEssentials';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { EnquiryForm } from './components/EnquiryForm';
import { OpeningHours } from './components/OpeningHours';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { ScrollToTop } from './components/ScrollToTop';

/**
 * Main single-page application integrating all 15 sections
 * with reduced-motion accessibility support via Framer Motion MotionConfig.
 */
export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-ink">
        {/* Skip to content link for keyboard and screen-reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Section 1: Top Bar and Sticky Navigation */}
        <TopBar />
        <Navbar />

        <main id="main-content" className="flex-1">
          {/* Section 2: Premium Hero Banner */}
          <Hero />

          {/* Section 3: Business Highlights */}
          <Highlights />

          {/* Section 4: About Our Medical Shop */}
          <About />

          {/* Section 5: Meet Our Owner */}
          <Owner />

          {/* Section 6: Our Experience and Journey */}
          <Experience />

          {/* Section 7: Our Product Categories */}
          <ProductCategories />

          {/* Section 8: Product Search and Availability Enquiry */}
          <ProductSearch />

          {/* Section 9: Healthcare Essentials */}
          <HealthcareEssentials />

          {/* Section 10: Why Choose Us */}
          <WhyChooseUs />

          {/* Section 11: Medical Shop Gallery */}
          <Gallery />

          {/* Section 12: Customer Enquiry Section */}
          <EnquiryForm />

          {/* Section 13: Opening Hours */}
          <OpeningHours />

          {/* Section 14: Contact Us and Store Location */}
          <Contact />
        </main>

        {/* Section 15: Professional Footer */}
        <Footer />

        {/* Floating Action Controls */}
        <ScrollToTop />
        <FloatingButtons />
      </div>
    </MotionConfig>
  );
}

export default App;
