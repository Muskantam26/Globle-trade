import React, { useState } from 'react';
import { Globe, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#060D17] border-t border-gold-primary/20 text-gray-300 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Company Brief */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="bg-gradient-to-br from-gold-primary to-gold-hover p-2 rounded-lg flex items-center justify-center">
                <Globe className="h-5 w-5 text-navy-dark" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight text-white">
                GLOBAL<span className="text-gold-primary">TRADE</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Trusted global trade and supply chain partner. Connecting international buyers and suppliers with reliable logistical systems.
            </p>
            <div className="space-y-2 pt-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-primary shrink-0" />
                <span>+1 (800) 555-TRADE</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-primary shrink-0" />
                <span>info@globaltradeexports.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-primary shrink-0" />
                <span>One World Trade Center, Suite 85, NY</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase mb-4 pb-2 border-b border-gray-800">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Our Services' },
                { id: 'why-choose-us', label: 'Why Choose Us' },
                { id: 'industries', label: 'Industries' },
                { id: 'global-presence', label: 'Global Network' },
              ].map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-gold-primary transition-colors cursor-pointer flex items-center gap-1 group text-gray-400"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-primary/40 rounded-full group-hover:bg-gold-primary transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Trade Services */}
          <div>
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase mb-4 pb-2 border-b border-gray-800">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <span className="hover:text-gold-primary transition-colors cursor-default">Import Services</span>
              </li>
              <li>
                <span className="hover:text-gold-primary transition-colors cursor-default">Export Services</span>
              </li>
              <li>
                <span className="hover:text-gold-primary transition-colors cursor-default">Product Sourcing</span>
              </li>
              <li>
                <span className="hover:text-gold-primary transition-colors cursor-default">International Logistics</span>
              </li>
              <li>
                <span className="hover:text-gold-primary transition-colors cursor-default">Customs Brokerage</span>
              </li>
              <li>
                <span className="hover:text-gold-primary transition-colors cursor-default">Supply Chain Consulting</span>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div>
            <h4 className="text-white font-display font-bold text-sm tracking-widest uppercase mb-4 pb-2 border-b border-gray-800">
              Global Insights
            </h4>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Subscribe to receive updates on international trade regulations and tariff adjustments.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter company email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0F1C2E] border border-gray-800 focus:border-gold-primary rounded-lg py-2.5 pl-3 pr-10 text-xs focus:outline-none text-white"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-gold-primary hover:bg-gold-hover text-navy-dark p-1.5 rounded-md transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-gold-primary text-[11px] font-semibold animate-pulse">
                  Subscribed successfully!
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-850 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} GlobalTrade Exports. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-gold-primary cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gold-primary cursor-pointer">Terms of Service</span>
            <span className="hover:text-gold-primary cursor-pointer">Sitemap</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-gold-primary p-1.5 bg-navy-dark rounded-md transition-colors" aria-label="LinkedIn">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-gold-primary p-1.5 bg-navy-dark rounded-md transition-colors" aria-label="Facebook">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-gold-primary p-1.5 bg-navy-dark rounded-md transition-colors" aria-label="Twitter">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
