import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowDownLeft, 
  ArrowUpRight, 
  Search, 
  Truck, 
  FileCheck, 
  Layers 
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { toggleQuoteModal } from '../store/uiSlice';
import logisticsWarehouse from '../assets/logistics_warehouse.png';

const services = [
  {
    icon: ArrowDownLeft,
    title: 'Import Services',
    description: 'Direct procurement, import custom declarations, cargo handling, and door-to-door deliveries from global manufacturers.',
    bullets: ['Tariff classification optimization', 'Port storage & transit logistics', 'Foreign exchange compliance']
  },
  {
    icon: ArrowUpRight,
    title: 'Export Services',
    description: 'Consolidated freight shipments, export declarations, cargo insurance, and international buyer relationship management.',
    bullets: ['Certificate of origin procurement', 'Export packing & labeling', 'Letter of credit validations']
  },
  {
    icon: Search,
    title: 'Product Sourcing',
    description: 'Locating verified global suppliers, contract price negotiation, quality inspection audits, and manufacture monitoring.',
    bullets: ['Strict supplier audits', 'Sample validation processes', 'Direct factory pricing']
  },
  {
    icon: Truck,
    title: 'International Logistics',
    description: 'Multi-modal freight forwarding (ocean, air, rail) and container consolidation services with tier-1 shipping lines.',
    bullets: ['FCL & LCL shipping options', 'Real-time GPS tracking', 'Cold-chain shipping systems']
  },
  {
    icon: FileCheck,
    title: 'Customs Clearance',
    description: 'Expert broker representation to manage tax assessments, regulatory approvals, and compliance clearance at target terminals.',
    bullets: ['Frictionless document filing', 'Customs bond arrangements', 'Duty deferral consultation']
  },
  {
    icon: Layers,
    title: 'Supply Chain Management',
    description: 'Warehouse storage systems, retail fulfillment distribution, inventory management, and network diagnostics.',
    bullets: ['Just-in-Time delivery plans', 'Optimized sorting processes', 'Logistics cost reductions']
  }
];

export default function Services() {
  const dispatch = useDispatch();

  return (
    <section id="services" className="py-24 bg-gray-50 text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
            Our Trade Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-dark">
            Comprehensive Import & Export Services
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4">
            We handle everything from sourcing products and custom declarations to long-haul freight forwarding and final warehouse storage.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between hover-gold-glow cursor-default"
              >
                <div>
                  {/* Icon Frame */}
                  <div className="bg-navy-dark/5 w-12 h-12 rounded-xl flex items-center justify-center text-navy-dark mb-6 group-hover:bg-gold-primary transition-all">
                    <Icon className="h-6 w-6 text-navy-medium group-hover:text-white" />
                  </div>
                  
                  {/* Title & Desc */}
                  <h3 className="font-display font-bold text-lg text-navy-dark mb-3 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2 mb-6">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => dispatch(toggleQuoteModal())}
                  className="mt-4 flex items-center text-xs font-bold text-gold-primary hover:text-navy-medium group transition-colors cursor-pointer"
                >
                  Request Quote
                  <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Featured Logistics Warehouse Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 relative rounded-2xl overflow-hidden shadow-xl border border-gold-primary/30"
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${logisticsWarehouse})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-transparent" />
          <div className="relative p-8 md:p-12 max-w-2xl text-white">
            <span className="bg-gold-primary text-navy-dark text-[10px] uppercase font-extrabold px-3 py-1 rounded-full tracking-wider mb-4 inline-block">
              Premium Logistics Capability
            </span>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl leading-tight text-white mb-4">
              Advanced Global Supply Chain & Customs Control
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Our automated warehouses and direct customs broker terminals ensure your imports and exports are processed without cargo holding and delivered directly to the designated ports.
            </p>
            <button
              onClick={() => dispatch(toggleQuoteModal())}
              className="bg-gradient-to-r from-gold-primary to-gold-hover text-navy-dark font-bold px-6 py-3 rounded-lg text-sm hover:scale-105 transition-all cursor-pointer"
            >
              Configure Service Plan
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
