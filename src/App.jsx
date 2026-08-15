import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductDetail from './components/ProductDetail';
import JuicyDeals from './components/JuicyDeals';
import FeaturedJuices from './components/FeaturedJuices';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './index.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-root">
      <Header />
      <main>
        <Hero />
        
        {/* Product Detail Section with Gallery, Options & Interactive Cart */}
        <ProductDetail />

        <div className="scroll-reveal">
          <JuicyDeals />
        </div>

        <div className="scroll-reveal">
          <FeaturedJuices />
        </div>

        <div className="scroll-reveal">
          <Testimonials />
        </div>

        <div className="scroll-reveal">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
