import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Anchor, Compass, Plane, ShieldCheck, MapPin } from 'lucide-react';

const tradeHubs = [
  {
    id: 'new-york',
    name: 'New York Hub (USA)',
    x: 230,
    y: 130,
    role: 'Atlantic Freight Gateway',
    transitRotterdam: '10 Days',
    transitShanghai: '18 Days',
    type: 'Ocean & Air Port',
    lanes: 'Transatlantic & Transpacific'
  },
  {
    id: 'rotterdam',
    name: 'Rotterdam Hub (NL)',
    x: 470,
    y: 95,
    role: 'European Distribution Port',
    transitRotterdam: 'Primary Hub',
    transitShanghai: '22 Days',
    type: 'Ocean & Rail Terminal',
    lanes: 'Euro-Asia & Transatlantic'
  },
  {
    id: 'dubai',
    name: 'Dubai Hub (UAE)',
    x: 600,
    y: 160,
    role: 'Middle East Logistics Crossroad',
    transitRotterdam: '12 Days',
    transitShanghai: '10 Days',
    type: 'Air & Sea Cargo Hub',
    lanes: 'Suez Canal maritime lanes'
  },
  {
    id: 'shanghai',
    name: 'Shanghai Hub (CN)',
    x: 760,
    y: 165,
    role: 'Pacific Shipping Core',
    transitRotterdam: '22 Days',
    transitShanghai: 'Primary Hub',
    type: 'Mega Maritime Port',
    lanes: 'Asia-Europe & Transpacific'
  },
  {
    id: 'singapore',
    name: 'Singapore Hub (SG)',
    x: 770,
    y: 220,
    role: 'Southeast Asia Transit Terminal',
    transitRotterdam: '16 Days',
    transitShanghai: '4 Days',
    type: 'Major Container Port',
    lanes: 'Malacca Strait routes'
  },
  {
    id: 'santos',
    name: 'Santos Hub (BR)',
    x: 320,
    y: 280,
    role: 'South American Gateway',
    transitRotterdam: '14 Days',
    transitShanghai: '28 Days',
    type: 'Agricultural Cargo Port',
    lanes: 'Atlantic Trade routes'
  }
];

export default function GlobalPresence() {
  const [selectedHub, setSelectedHub] = useState(tradeHubs[3]); // Default to Shanghai

  return (
    <section id="global-presence" className="py-24 bg-navy-dark text-white font-sans relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
            Global Trade Operations
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Our Interactive Trade Routes & Global Network
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-400 text-sm mt-4">
            Click on any shipping hub to inspect cargo transit lanes, times, and operational roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left/Main Column: Stylized Vector Map */}
          <div className="lg:col-span-8 bg-[#060D17]/85 border border-gold-primary/20 rounded-2xl p-4 sm:p-6 shadow-2xl relative overflow-x-auto">
            <div className="min-w-[650px] relative">
              <svg 
                viewBox="0 0 1000 450" 
                className="w-full h-auto select-none opacity-85"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simplified Continents outlines/circles as a high-end vector map */}
                <g fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8">
                  {/* North America */}
                  <path d="M100 80h180l40 40-20 80h-80l-60-40zM220 50h40v20h-40z" />
                  {/* South America */}
                  <path d="M260 210h80l20 30-40 100-30-20-30-70z" />
                  {/* Europe & Africa */}
                  <path d="M430 80h110l30 30-30 40h-70l-40-70z M440 160h90l40 40-20 120-40 20-30-45-40-35z" />
                  {/* Asia */}
                  <path d="M570 80h260l30 80-80 90h-120l-90-85z" />
                  {/* Oceania */}
                  <path d="M780 290h80l20 20-40 50-60-20z" />
                </g>

                {/* Trade route paths connecting hubs */}
                {/* NY to Rotterdam */}
                <path 
                  d="M 230 130 Q 350 90 470 95" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.4)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />
                {/* Santos to NY */}
                <path 
                  d="M 320 280 Q 280 200 230 130" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.3)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />
                {/* Santos to Rotterdam */}
                <path 
                  d="M 320 280 Q 400 190 470 95" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.35)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />
                {/* Rotterdam to Dubai */}
                <path 
                  d="M 470 95 Q 530 130 600 160" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.4)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />
                {/* Shanghai to Dubai */}
                <path 
                  d="M 760 165 Q 680 160 600 160" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.4)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />
                {/* Shanghai to Singapore */}
                <path 
                  d="M 760 165 Q 765 190 770 220" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.5)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />
                {/* Singapore to Dubai */}
                <path 
                  d="M 770 220 Q 680 200 600 160" 
                  fill="none" 
                  stroke="rgba(212, 175, 55, 0.4)" 
                  strokeWidth="1.5" 
                  className="trade-route-path"
                />

                {/* Hub Dots */}
                {tradeHubs.map((hub) => (
                  <g 
                    key={hub.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedHub(hub)}
                  >
                    {/* Ripple animation rings */}
                    <circle 
                      cx={hub.x} 
                      cy={hub.y} 
                      r="10" 
                      fill="none"
                      stroke={selectedHub.id === hub.id ? '#D4AF37' : 'rgba(212, 175, 55, 0.4)'}
                      strokeWidth="1.5"
                      className="animate-ping"
                      style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                    />
                    <circle 
                      cx={hub.x} 
                      cy={hub.y} 
                      r="5" 
                      fill={selectedHub.id === hub.id ? '#D4AF37' : '#ffffff'}
                      className="transition-all duration-300 hover:scale-125"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Right Column: Interactive Details Panel */}
          <div className="lg:col-span-4 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedHub.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-navy-medium/40 border border-gold-primary/30 rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="h-5 w-5 text-gold-primary" />
                  <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-wider">
                    {selectedHub.name}
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-gray-400 block text-xs uppercase font-bold">Operational Role</span>
                    <span className="text-gray-200 font-semibold">{selectedHub.role}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-400 block text-xs uppercase font-bold">Facility Type</span>
                      <span className="text-gray-200 font-semibold">{selectedHub.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-xs uppercase font-bold">Shipping Lanes</span>
                      <span className="text-gray-200 font-semibold">{selectedHub.lanes}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <h4 className="text-xs uppercase font-bold text-gold-primary">Transit Estimates</h4>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">To Rotterdam (NL)</span>
                      <span className="text-white font-semibold">{selectedHub.transitRotterdam}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">To Shanghai (CN)</span>
                      <span className="text-white font-semibold">{selectedHub.transitShanghai}</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Quick Stats banner */}
            <div className="bg-navy-medium/20 border border-white/5 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Anchor className="h-5 w-5 text-gold-primary shrink-0" />
                <span className="text-xs text-gray-300 leading-snug">5+ Major Ocean Trade Lanes Monitored Daily</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
