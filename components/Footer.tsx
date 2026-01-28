
import React from 'react';
import { CONTACT_INFO, NAV_LINKS } from '../constants';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-black pt-20 pb-10 border-t border-maroon/20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-maroon flex items-center justify-center rounded border border-gold/30">
                <span className="text-gold font-bold">A</span>
              </div>
              <span className="text-xl font-bold tracking-tighter text-white uppercase font-serif">Arkayuga</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Redefining corporate leadership through innovation and integrity. Join us in our journey across diverse industrial landscapes.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-maroon/30 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Quick Navigation</h3>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-500 hover:text-gold transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Our Divisions</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-gold transition-colors text-sm">Events Management</a></li>
              <li><a href="#" className="text-gray-500 hover:text-gold transition-colors text-sm">EduTech Solutions</a></li>
              <li><a href="#" className="text-gray-500 hover:text-gold transition-colors text-sm">HR Consultancy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-gold transition-colors text-sm">Automotive Services</a></li>
              <li><a href="#" className="text-gray-500 hover:text-gold transition-colors text-sm">Digital Marketing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h3>
            <ul className="space-y-4">
              {CONTACT_INFO.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-500 text-sm">
                  <span className="text-gold mt-1">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-maroon/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Arkayuga Corporate Group. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-gold text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-gold text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button 
        onClick={scrollToTop}
        className="absolute top-0 right-10 -translate-y-1/2 w-12 h-12 bg-maroon rounded-full flex items-center justify-center text-gold shadow-xl hover:bg-maroon-light transition-all"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
