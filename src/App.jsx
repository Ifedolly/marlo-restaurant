import React, { useEffect } from 'react';
import AOS from 'aos';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import SignatureDishes from './components/sections/SignatureDishes';
import MeetTheChef from './components/sections/MeetTheChef';
import GuestStories from './components/sections/GuestStories';
import Footer from './components/layout/Footer';
import WhatsAppFloatingBtn from './components/layout/WhatsAppFloatingBtn';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    try {
      document.documentElement.classList.add('aos-enabled');
      AOS.init({
        duration: 1150,
        easing: 'ease-out-cubic',
        once: true,
        offset: 30,
        anchorPlacement: 'top-bottom',
      });

      const handleLoad = () => AOS.refresh();
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    } catch {
      document.documentElement.classList.remove('aos-enabled');
    }
  }, []);

  return (
    <div className="app-layout">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: About (with new restaurant copy) */}
        <About />

        {/* Section 3: Signature Dishes (targets #menu anchor) */}
        <SignatureDishes />

        {/* Section 4: Meet the Chef */}
        <MeetTheChef />

        {/* Placeholder Anchor for Gallery (Step 7+) */}
        <div id="gallery" />

        {/* Section 5: Guest Stories */}
        <GuestStories />
      </main>

      {/* Footer (includes Reserve a Table form and #contact anchor) */}
      <Footer />

      {/* Floating WhatsApp CTA */}
      <WhatsAppFloatingBtn />
    </div>
  );
}
