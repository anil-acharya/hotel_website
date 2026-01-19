
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import SpecialOffer from './components/SpecialOffer';
import ReviewSection from './components/ReviewSection';
import MenuItemDetail from './components/MenuItemDetail';
import ContactSection from './components/ContactSection';
import { MenuItem } from './types';

const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-gray-900">
      <Navbar 
        scrolled={scrolled} 
        onNavClick={scrollToSection} 
      />

      <main>
        <div id="home">
          <Hero onMenuClick={() => scrollToSection('menu')} />
        </div>

        <div id="offers">
          <SpecialOffer onClaim={() => scrollToSection('menu')} />
        </div>

        <div id="menu">
          <MenuSection onSelectItem={setActiveItem} />
        </div>

        <div id="reviews">
          <ReviewSection />
        </div>

        <div id="contact">
          <ContactSection />
        </div>
      </main>

      <Footer />

      {/* Item Details Overlay */}
      {activeItem && (
        <MenuItemDetail 
          item={activeItem} 
          onClose={() => setActiveItem(null)} 
        />
      )}
    </div>
  );
};

export default App;
