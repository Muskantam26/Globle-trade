import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Globe, Menu, X, ArrowUpRight } from 'lucide-react';
import { 
  toggleMobileMenu, 
  setMobileMenuOpen, 
  toggleQuoteModal, 
  setNavbarSolid,
  setActiveSection
} from '../store/uiSlice';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'industries', label: 'Industries' },
  { id: 'global-presence', label: 'Global Presence' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const { mobileMenuOpen, quoteModalOpen, activeSection, navbarSolid } = useSelector((state) => state.ui);

  // Handle scroll events for navbar solid transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        dispatch(setNavbarSolid(true));
      } else {
        dispatch(setNavbarSolid(false));
      }

      // Detect active section on scroll
      const scrollPosition = window.scrollY + 150;
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            dispatch(setActiveSection(link.id));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const scrollToSection = (id) => {
    dispatch(setMobileMenuOpen(false));
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        navbarSolid 
          ? 'bg-navy-dark/95 border-b border-gold-primary/20 py-3 shadow-lg backdrop-blur-md' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="bg-gradient-to-br from-gold-primary to-gold-hover p-2 rounded-lg flex items-center justify-center shadow-md">
                <Globe className="h-6 w-6 text-navy-dark animate-spin-slow" />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight text-white block">
                  GLOBAL<span className="text-gold-primary">TRADE</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-gray-300 block -mt-1 font-semibold">
                  Exports & Imports
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 cursor-pointer ${
                    activeSection === link.id
                      ? 'text-gold-primary'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => dispatch(toggleQuoteModal())}
                className="bg-gradient-to-r from-gold-primary to-gold-hover text-navy-dark font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gold-primary/20 flex items-center gap-1 cursor-pointer"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="xl:hidden flex items-center">
              <button
                onClick={() => dispatch(toggleMobileMenu())}
                className="text-gray-300 hover:text-white p-2 focus:outline-none cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`fixed top-[65px] left-0 w-full bg-navy-dark border-b border-gold-primary/20 transition-all duration-300 ease-in-out z-30 xl:hidden ${
          mobileMenuOpen ? 'max-h-screen opacity-100 py-6 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}>
          <div className="px-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                  activeSection === link.id
                    ? 'bg-navy-medium text-gold-primary'
                    : 'text-gray-300 hover:bg-navy-medium/50 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-800 px-4">
              <button
                onClick={() => {
                  dispatch(setMobileMenuOpen(false));
                  dispatch(toggleQuoteModal());
                }}
                className="w-full bg-gradient-to-r from-gold-primary to-gold-hover text-navy-dark text-center font-bold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
