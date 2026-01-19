
import React, { useState } from 'react';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
  onNavClick: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onNavClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Offers', id: 'offers' },
    { name: 'Menu', id: 'menu' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <div 
          className="cursor-pointer group flex items-center space-x-2"
          onClick={() => onNavClick('home')}
        >
          <div className="bg-red-700 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:bg-red-800 transition-colors">
            H
          </div>
          <span className={`text-2xl font-serif font-bold transition-colors ${
            scrolled ? 'text-gray-900' : 'text-white drop-shadow-md'
          }`}>
            Hari Hotel
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavClick(link.id)}
              className={`font-medium text-sm tracking-widest uppercase hover:text-red-600 transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white drop-shadow-md'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button className="bg-red-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-800 transition-all transform hover:scale-105 flex items-center gap-2">
            <Phone size={18} />
            Book Table
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`${scrolled ? 'text-gray-900' : 'text-white'}`}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white fixed inset-0 z-40 flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-300">
          <button 
            className="absolute top-6 right-6 text-gray-900"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={32} />
          </button>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavClick(link.id);
                setIsMenuOpen(false);
              }}
              className="text-2xl font-serif font-semibold text-gray-800 hover:text-red-600 transition-colors"
            >
              {link.name}
            </button>
          ))}
          <button className="bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-800 transition-all flex items-center gap-2">
            <Phone size={24} />
            Book a Table
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
