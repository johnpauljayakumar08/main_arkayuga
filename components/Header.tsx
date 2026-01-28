
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-maroon flex items-center justify-center rounded-lg border border-gold/30">
            <span className="text-gold font-bold text-xl">A</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold tracking-tighter text-white uppercase font-serif leading-none">Arkayuga</span>
            <span className="text-[10px] text-gold font-bold tracking-[0.2em] uppercase leading-tight">Ventures</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-300 hover:text-gold transition-colors text-sm font-medium tracking-wide uppercase"
            >
              {link.label}
            </a>
          ))}
          <button className="bg-maroon hover:bg-maroon-light text-gold px-6 py-2 rounded border border-gold/20 font-semibold transition-all shadow-lg hover:shadow-maroon/20">
            Enquire Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-maroon/30 py-8 px-6 flex flex-col gap-6 animate-in slide-in-from-top">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white text-lg font-medium tracking-wide"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button className="bg-maroon text-gold px-6 py-3 rounded border border-gold/20 font-semibold text-center">
            Enquire Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;
