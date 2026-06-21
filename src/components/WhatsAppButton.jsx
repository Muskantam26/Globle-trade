import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = '1234567890'; // Placeholder country code + number
    const text = encodeURIComponent('Hello GlobalTrade Exports! I am visiting your website and would like to learn more about your Import & Export solutions.');
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="bg-navy-dark text-white text-xs py-2 px-3 rounded-lg shadow-xl mb-3 mr-1 border border-gold-primary/30 flex items-center gap-2 max-w-[200px]"
          >
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>Talk to a Global Trade Expert!</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-gray-400 hover:text-white ml-1 cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center relative group cursor-pointer"
        aria-label="Contact us on WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-green-500/30 animate-ping opacity-75 group-hover:animate-none" />
        
        <svg 
          className="h-6 w-6 fill-current" 
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.023-5.117-2.884-6.978C16.59 1.901 14.116.877 11.487.877c-5.441 0-9.865 4.42-9.869 9.864-.001 1.776.467 3.51 1.358 5.045l-1.02 3.727 3.823-1.002zM16.6 13.06c-.246-.122-1.456-.718-1.682-.8-.226-.081-.39-.122-.553.123-.163.245-.632.8-.775.962-.143.162-.285.183-.531.06-.246-.122-1.04-.383-1.981-1.223-.733-.654-1.229-1.462-1.373-1.706-.143-.245-.015-.377.108-.499.11-.11.246-.285.369-.428.123-.143.164-.245.246-.408.082-.163.041-.306-.02-.429-.062-.122-.553-1.33-.757-1.821-.2-.482-.403-.418-.553-.426-.143-.007-.306-.007-.469-.007-.163 0-.428.061-.653.306-.224.245-.857.837-.857 2.041 0 1.204.877 2.367.999 2.53.122.163 1.725 2.637 4.18 3.693.585.251 1.04.4 1.393.512.588.188 1.123.161 1.545.099.47-.069 1.456-.596 1.66-.143.204-.429.204-1.204.204-1.408 0-.204-.081-.306-.327-.428z" />
        </svg>
      </button>
    </div>
  );
}
