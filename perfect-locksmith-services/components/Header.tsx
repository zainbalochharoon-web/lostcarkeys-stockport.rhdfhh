import React, { useState, useEffect } from 'react';
import { KeyIcon } from './Icons';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" aria-label="Perfect Locksmith Homepage" className="flex items-center space-x-2 text-primary hover:text-secondary transition-colors">
            <KeyIcon className="h-8 w-8" />
            <span className="text-2xl font-bold">Perfect Locksmith</span>
          </a>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-gray-600 hover:text-primary font-medium transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="tel:123-456-7890" className="bg-accent text-dark font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-sm">
              Call Now
            </a>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-dark focus:outline-none"
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {/* Fix: Corrected SVG attribute casing for strokeLinecap and strokeLinejoin */}
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg" id="mobile-menu">
          <nav className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
               <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">
                {link.name}
              </a>
            ))}
          </nav>
           <div className="p-4 border-t border-gray-200">
             <a href="tel:123-456-7890" className="w-full text-center bg-accent text-dark font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-sm">
              Call Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;