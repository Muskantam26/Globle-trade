import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Users, 
  ShieldCheck, 
  CircleDollarSign, 
  Zap, 
  Headphones 
} from 'lucide-react';

const reasons = [
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Strategically positioned agents and partnerships in over 50 countries, facilitating border crossings and container clearances.',
    step: '01'
  },
  {
    icon: Users,
    title: 'Trusted Partners',
    description: 'We connect buyers only with audited, verified suppliers and factories to guarantee product authenticity and safety.',
    step: '02'
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description: 'Rigorous pre-shipment cargo inspections, packing compliance audits, and ISO certified handling procedures.',
    step: '03'
  },
  {
    icon: CircleDollarSign,
    title: 'Competitive Pricing',
    description: 'Direct logistics consolidation and wholesale sourcing enable us to transfer shipping cost savings to our clients.',
    step: '04'
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Optimized maritime freight routes and air cargo priorities guarantee quick customs processing and fast delivery.',
    step: '05'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated trade agents providing continuous progress updates and resolution assistance throughout the transit.',
    step: '06'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-navy-dark text-white font-sans relative overflow-hidden">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      {/* Gold Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-primary/5 rounded-full filter blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-navy-light/20 rounded-full filter blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
              Our Core Strengths
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Why Global Businesses Trust Us with Their Shipping Cargo
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-gray-400 text-sm leading-relaxed">
              We leverage our extensive maritime partnerships, customs insights, and cargo tracking networks to eliminate trade complexities.
            </p>
          </div>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-55px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-navy-medium/35 border border-white/10 rounded-2xl p-6 relative hover:border-gold-primary/45 transition-colors group cursor-default"
              >
                {/* Step indicator */}
                <span className="absolute top-6 right-6 font-display font-extrabold text-3xl text-white/5 group-hover:text-gold-primary/10 transition-colors">
                  {reason.step}
                </span>

                {/* Icon */}
                <div className="bg-gold-primary/10 text-gold-primary w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-primary group-hover:text-navy-dark transition-colors">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title & Description */}
                <h3 className="font-display font-bold text-base uppercase tracking-wider mb-3 text-white group-hover:text-gold-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
