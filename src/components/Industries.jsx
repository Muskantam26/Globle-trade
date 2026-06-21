import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sprout, 
  Shirt, 
  Factory, 
  FlaskConical, 
  ShoppingBag, 
  Cpu 
} from 'lucide-react';

const industries = [
  {
    icon: Sprout,
    title: 'Agriculture',
    description: 'Bulk grains, spices, seasonal fruits, organic nuts, and fresh farm produce sourced from accredited regional farms.',
    tag: 'Farming & Food'
  },
  {
    icon: Shirt,
    title: 'Textiles',
    description: 'Raw cotton yarns, synthetics, premium finished apparel, home decor fabrics, and bulk apparel supply chains.',
    tag: 'Fashion & Materials'
  },
  {
    icon: Factory,
    title: 'Industrial Products',
    description: 'Steel coils, construction fasteners, metal sheets, fittings, raw materials, and structural fabrication components.',
    tag: 'Heavy Industries'
  },
  {
    icon: FlaskConical,
    title: 'Chemicals',
    description: 'Specialty chemicals, food additives, pharmaceutical reagents, and fertilizer elements handled in full safety compliance.',
    tag: 'Specialty Chemicals'
  },
  {
    icon: ShoppingBag,
    title: 'Consumer Goods',
    description: 'Electronic accessories, packaged foods, kitchenware, cosmetics, and lifestyle goods shipped in volume containers.',
    tag: 'Retail & FMCG'
  },
  {
    icon: Cpu,
    title: 'Machinery',
    description: 'CNC mills, agricultural tractors, electrical power systems, manufacturing tools, and industrial automation assemblies.',
    tag: 'Equipment'
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-white text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
            Sector Competency
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-dark">
            Industries We Serve Worldwide
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4">
            We operate optimized supply lines catering to specific packaging, storage, and custom declaration rules across six key commercial sectors.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative bg-white border border-gray-200 rounded-2xl p-6 hover:border-gold-primary transition-all duration-300 hover:shadow-xl cursor-default overflow-hidden"
              >
                {/* Accent Corner Line */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-primary/10 to-transparent rounded-bl-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform" />

                {/* Tag */}
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 bg-gray-50 border border-gray-150 px-2.5 py-1 rounded-full mb-6 inline-block">
                  {ind.tag}
                </span>

                {/* Icon */}
                <div className="bg-navy-dark text-gold-primary w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-primary group-hover:text-navy-dark transition-colors">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title & Description */}
                <h3 className="font-display font-bold text-base uppercase tracking-wider text-navy-dark mb-3">
                  {ind.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {ind.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
