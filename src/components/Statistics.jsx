import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, Ship, Building2, CalendarDays } from 'lucide-react';

const stats = [
  {
    icon: Globe2,
    value: '50+',
    label: 'Countries Served',
    desc: 'Broad global trade network across six major continents.'
  },
  {
    icon: Ship,
    value: '1,000+',
    label: 'Shipments Completed',
    desc: 'Successful maritime and air cargo dispatches.'
  },
  {
    icon: Building2,
    value: '200+',
    label: 'Business Clients',
    desc: 'Corporate manufacturers, retailers, and distributors.'
  },
  {
    icon: CalendarDays,
    value: '10+',
    label: 'Years Experience',
    desc: 'Navigating customs regulations, tariffs, and trade lanes.'
  }
];

export default function Statistics() {
  return (
    <section className="py-20 bg-navy-dark text-white font-sans relative overflow-hidden">
      {/* Subtle Divider Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-navy-medium/20 border border-white/5 rounded-2xl hover:border-gold-primary/20 transition-colors group cursor-default"
              >
                {/* Icon Container */}
                <div className="mx-auto w-12 h-12 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Counter value */}
                <span className="block text-4xl sm:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-light mb-2">
                  {stat.value}
                </span>

                {/* Label & Description */}
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">
                  {stat.label}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
