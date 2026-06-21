import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, ShieldCheck } from 'lucide-react';
import aboutTradeHub from '../assets/about_trade_hub.png';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Visual Assets with Gold Trim */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Background gold decorative box */}
            <div className="absolute -top-4 -left-4 w-72 h-72 border-t-2 border-l-2 border-gold-primary rounded-tl-3xl -z-10 opacity-60 hidden sm:block" />
            <div className="absolute -bottom-4 -right-4 w-72 h-72 border-b-2 border-r-2 border-gold-primary rounded-br-3xl -z-10 opacity-60 hidden sm:block" />
            
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-navy-dark">
              <img 
                src={aboutTradeHub} 
                alt="Global Trade Monitoring Hub" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 bg-navy-dark/95 border border-gold-primary px-6 py-4 rounded-xl shadow-xl flex items-center gap-4">
                <span className="text-4xl font-display font-extrabold text-gold-primary">10+</span>
                <div className="text-xs text-white uppercase tracking-wider font-semibold">
                  Years of<br />Trade Excellence
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
                About Our Company
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-dark leading-tight">
                Your Strategic Portal to International Markets
              </h2>
            </div>
            
            <p className="text-gray-600 leading-relaxed">
              GlobalTrade Exports stands as a premier global merchant and supply chain catalyst. We bridge geographic divisions by sourcing and exporting high-caliber agricultural produce, industrial supplies, textiles, and engineering machinery across six continents.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              From cargo inspection at supply warehouses to navigating customs regulations, tariff declarations, and maritime logistics, our integrated system guarantees smooth delivery and complete regulatory compliance.
            </p>

            {/* Mission & Vision Mini Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex items-start gap-3">
                <Target className="h-6 w-6 text-gold-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-display font-bold text-navy-dark text-sm uppercase">Our Mission</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    To deliver premium raw materials and goods globally through efficient trade, empowering businesses worldwide.
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex items-start gap-3">
                <Compass className="h-6 w-6 text-gold-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-display font-bold text-navy-dark text-sm uppercase">Our Vision</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    To be the most reliable and technologically integrated trade platform connecting suppliers and global buyers.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-navy-dark">
                <Award className="h-4 w-4 text-gold-primary" />
                <span>ISO 9001 Certified Quality</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-navy-dark">
                <ShieldCheck className="h-4 w-4 text-gold-primary" />
                <span>Fully Licensed Customs Agent</span>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
