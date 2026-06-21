import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, CheckCircle, Ship, Plane, Compass, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toggleQuoteModal, setQuoteModalOpen } from '../store/uiSlice';
import { 
  updateQuoteField, 
  resetQuoteForm, 
  setLeadStatus, 
  submitQuoteSuccess, 
  clearStatus 
} from '../store/leadSlice';

export default function QuoteModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.quoteModalOpen);
  const { quoteForm, status } = useSelector((state) => state.lead);

  const handleFieldChange = (field, value) => {
    dispatch(updateQuoteField({ field, value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.fullName || !quoteForm.email || !quoteForm.originCountry || !quoteForm.destinationCountry) {
      alert('Please fill in all required fields.');
      return;
    }

    dispatch(setLeadStatus('loading'));
    
    // Simulate API call
    setTimeout(() => {
      dispatch(submitQuoteSuccess());
    }, 1500);
  };

  const handleClose = () => {
    dispatch(setQuoteModalOpen(false));
    dispatch(clearStatus());
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-navy-dark/80 backdrop-blur-sm"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gold-primary/20 overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-navy-dark px-6 py-4 flex items-center justify-between border-b border-gold-primary/20">
              <div className="flex items-center space-x-2">
                <Compass className="h-5 w-5 text-gold-primary animate-spin-slow" />
                <h3 className="text-lg font-bold text-white font-display">
                  Request a Free Cargo Quote
                </h3>
              </div>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {status === 'succeeded' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 px-4"
                >
                  <div className="bg-gold-light/20 p-4 rounded-full mb-6">
                    <CheckCircle className="h-16 w-16 text-gold-primary" />
                  </div>
                  <h4 className="text-2xl font-bold text-navy-dark font-display mb-2">
                    Quote Request Received!
                  </h4>
                  <p className="text-gray-600 max-w-md mb-8">
                    Thank you for reaching out. Our global logistics specialists are reviewing your cargo requirements and will prepare a tailored pricing proposal within the next 2 hours.
                  </p>
                  <button
                    onClick={handleClose}
                    className="bg-navy-dark hover:bg-navy-medium text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 cursor-pointer"
                  >
                    Close Window
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal/Company details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={quoteForm.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={quoteForm.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={quoteForm.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="Logistics Ltd"
                        value={quoteForm.company}
                        onChange={(e) => handleFieldChange('company', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                      />
                    </div>
                  </div>

                  {/* Service type & Cargo details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Service Type
                      </label>
                      <select
                        value={quoteForm.serviceType}
                        onChange={(e) => handleFieldChange('serviceType', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark cursor-pointer"
                      >
                        <option value="export">Export Services</option>
                        <option value="import">Import Services</option>
                        <option value="sourcing">Product Sourcing</option>
                        <option value="logistics">International Logistics</option>
                        <option value="customs">Customs Clearance</option>
                        <option value="supply-chain">Supply Chain Management</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Cargo Type
                      </label>
                      <select
                        value={quoteForm.cargoType}
                        onChange={(e) => handleFieldChange('cargoType', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark cursor-pointer"
                      >
                        <option value="containerized">FCL / LCL Containerized</option>
                        <option value="bulk">Dry / Liquid Bulk</option>
                        <option value="perishable">Perishable Cargo (Reefer)</option>
                        <option value="hazardous">Hazardous Materials (HAZMAT)</option>
                        <option value="air-freight">Air Freight Cargo</option>
                      </select>
                    </div>
                  </div>

                  {/* Route information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Origin Country / City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Shanghai, China"
                        value={quoteForm.originCountry}
                        onChange={(e) => handleFieldChange('originCountry', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                        Destination Country / City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rotterdam, Netherlands"
                        value={quoteForm.destinationCountry}
                        onChange={(e) => handleFieldChange('destinationCountry', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                      />
                    </div>
                  </div>

                  {/* Weight */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                      Estimated Weight / Volume (e.g. 15,000 kg / 20 CBM)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 10,000 kg"
                      value={quoteForm.cargoWeight}
                      onChange={(e) => handleFieldChange('cargoWeight', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                    />
                  </div>

                  {/* Additional notes */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-navy-dark mb-1">
                      Additional Requirements or Cargo Description
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Specify special handling, refrigeration, packaging detail, or timelines..."
                      value={quoteForm.additionalDetails}
                      onChange={(e) => handleFieldChange('additionalDetails', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-sm bg-gray-50 text-navy-dark"
                    />
                  </div>

                  {/* Submission */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full bg-navy-dark hover:bg-navy-medium text-gold-primary hover:text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer disabled:opacity-50"
                    >
                      {status === 'loading' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-gold-primary border-t-transparent rounded-full animate-spin" />
                          <span>Generating Live Quote...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Submit Quote Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
