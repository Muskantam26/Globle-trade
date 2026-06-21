import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Building } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus Vance',
    role: 'VP of Procurement',
    company: 'Vance Agri-Groups (Canada)',
    quote: 'GlobalTrade Exports has transformed our supply chain reliability. Their quality control during farm harvesting and container consolidation is second to none. We have imported over 200 tonnes of grain with zero custom clearance holds.',
    rating: 5
  },
  {
    name: 'Elena Rostova',
    role: 'Logistics Director',
    company: 'Rostov Engineering Systems (Germany)',
    quote: 'Shipping heavy industrial CNC machinery requires precise logistics and container anchoring. GlobalTrade managed the entire export process, maritime transit, and German customs clearance flawlessly. Their 24/7 trade desk kept us constantly informed.',
    rating: 5
  },
  {
    name: 'Arjun Mehta',
    role: 'Supply Chain Manager',
    company: 'Mehta Textile Industries (India)',
    quote: 'Finding reliable cotton yarn sourcing that meets strict quality audits was a major challenge. GlobalTrade audit specialists inspected the textile factories directly and secured premium materials at a competitive tariff schedule. Highly recommended.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
            Client Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-dark">
            What Our Trade Clients Say About Us
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4">
            Hear from multinational companies, logistics operators, and manufacturers who rely on our export and import shipping routes daily.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover-gold-glow flex flex-col justify-between cursor-default relative"
            >
              {/* Quote Icon watermark */}
              <Quote className="absolute top-6 right-6 h-10 w-10 text-gray-100 -z-0" />

              <div className="relative z-10">
                {/* Rating stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-primary text-gold-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-600 text-sm leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {/* Custom corporate initials avatar */}
                <div className="w-10 h-10 rounded-full bg-navy-dark flex items-center justify-center text-gold-primary font-bold text-sm shrink-0">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-dark font-display leading-tight">
                    {t.name}
                  </h4>
                  <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-500">
                    <Building className="h-3 w-3 shrink-0 text-gold-primary" />
                    <span>{t.role}, {t.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
