import React from 'react';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { ShieldCheck, Anchor, Compass } from 'lucide-react';
import { toggleQuoteModal } from '../store/uiSlice';
import heroCargoShip from '../assets/hero_cargo_ship.png';

export default function Hero() {
  const dispatch = useDispatch();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center bg-navy-dark text-white pt-20 overflow-hidden"
    >
      {/* Background Image with Dark Blue & Gold Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 hover:scale-105"
        style={{ backgroundImage: `url(${heroCargoShip})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060D17]/95 via-[#0B192C]/85 to-[#1E3E62]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-transparent opacity-90" />

      {/* Decorative Gold Laser Lines */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-30" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 z-10 flex flex-col justify-center items-start h-full">
        
        {/* Floating Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-navy-dark/95 border border-gold-primary/30 px-4 py-2 rounded-full mb-6 shadow-lg shadow-gold-primary/5"
        >
          <span className="flex h-2 w-2 rounded-full bg-gold-primary animate-ping" />
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary">
            Leading Global Trade Partner
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight max-w-4xl"
        >
          Connecting Global Markets Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary via-gold-light to-gold-hover">Reliable</span> Export & Import Solutions
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl font-light leading-relaxed"
        >
          Trusted international trade partner delivering certified quality products, custom freight forwarding, and end-to-end logistics solutions worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => dispatch(toggleQuoteModal())}
            className="bg-gradient-to-r from-gold-primary to-gold-hover text-navy-dark font-bold px-8 py-4 rounded-lg shadow-xl shadow-gold-primary/20 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            Get a Quote
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="border border-white/30 hover:border-gold-primary/60 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 cursor-pointer text-center"
          >
            Contact Us
          </button>
        </motion.div>

        {/* Quick Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl border-t border-white/10 pt-8"
        >
          <div className="flex items-center gap-3">
            <Anchor className="h-5 w-5 text-gold-primary shrink-0" />
            <span className="text-sm font-semibold text-gray-200">Integrated Freight Network</span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-gold-primary shrink-0" />
            <span className="text-sm font-semibold text-gray-200">100% Quality Assured Cargo</span>
          </div>
          <div className="flex items-center gap-3">
            <Compass className="h-5 w-5 text-gold-primary shrink-0" />
            <span className="text-sm font-semibold text-gray-200">Customs Clearance Handled</span>
          </div>
        </motion.div>
      </div>

      {/* Slide down arrow */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block">
        <button 
          onClick={() => scrollToSection('about')}
          className="text-gray-400 hover:text-gold-primary animate-bounce transition-colors duration-300 cursor-pointer"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
