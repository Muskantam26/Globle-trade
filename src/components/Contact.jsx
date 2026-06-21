import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle,
  ShieldCheck 
} from 'lucide-react';
import { 
  updateInquiryField, 
  setLeadStatus, 
  submitInquirySuccess, 
  clearStatus 
} from '../store/leadSlice';

export default function Contact() {
  const dispatch = useDispatch();
  const { inquiryForm, status } = useSelector((state) => state.lead);

  const handleFieldChange = (field, value) => {
    dispatch(updateInquiryField({ field, value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inquiryForm.fullName || !inquiryForm.email || !inquiryForm.message) {
      alert('Please fill in all required fields.');
      return;
    }

    dispatch(setLeadStatus('loading'));
    
    // Simulate API call
    setTimeout(() => {
      dispatch(submitInquirySuccess());
    }, 1500);
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = '1234567890';
    const text = encodeURIComponent('Hello GlobalTrade Exports! I am interested in your import/export services. Could you please provide more information?');
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-primary block mb-2">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-dark">
            Connect with Our Global Trade Desk
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 text-sm mt-4">
            Have questions about shipping routes, tariffs, sourcing, or custom clearances? Reach out today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact details & Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-extrabold text-xl text-navy-dark mb-4">
              Corporate Office Details
            </h3>

            {/* Direct Cards */}
            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex items-start gap-4">
                <div className="bg-navy-dark text-gold-primary p-2.5 rounded-lg">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">HQ Office Address</span>
                  <span className="text-sm font-semibold text-navy-dark">One World Trade Center, Suite 85, New York, NY 10007</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex items-start gap-4">
                <div className="bg-navy-dark text-gold-primary p-2.5 rounded-lg">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">General Hotline</span>
                  <span className="text-sm font-semibold text-navy-dark">+1 (800) 555-TRADE / +1 (212) 555-0199</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex items-start gap-4">
                <div className="bg-navy-dark text-gold-primary p-2.5 rounded-lg">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">Support Email</span>
                  <span className="text-sm font-semibold text-navy-dark">info@globaltradeexports.com</span>
                </div>
              </div>
            </div>

            {/* WhatsApp direct block */}
            <div 
              onClick={handleWhatsAppClick}
              className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl flex items-center justify-between hover:bg-green-500/15 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="bg-green-500 text-white p-2 rounded-lg">
                  <MessageSquare className="h-5 w-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-navy-dark uppercase">Instant Chat Assistance</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Start a direct WhatsApp conversation with a trade expert.</p>
                </div>
              </div>
              <span className="text-xs font-bold text-green-600 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </div>

            {/* Google Map Iframe Embed */}
            <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-64">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1s0x89c25a1902d84969%3A0x6b89649a5b359f4!2sOne%20World%20Trade%20Center!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="GlobalTrade HQ Location Map"
              />
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-gray-50 border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display font-extrabold text-xl text-navy-dark mb-2">
              Submit a General Trade Inquiry
            </h3>
            <p className="text-xs text-gray-400 mb-6 leading-relaxed">
              Required fields are marked with an asterisk (*). Our compliance desks respond to inquiries within 4 business hours.
            </p>

            {status === 'succeeded' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16"
              >
                <div className="bg-gold-light/20 p-3 rounded-full mb-6">
                  <CheckCircle className="h-12 w-12 text-gold-primary" />
                </div>
                <h4 className="text-xl font-bold text-navy-dark font-display mb-2">
                  Inquiry Submitted!
                </h4>
                <p className="text-xs text-gray-500 max-w-sm mb-6">
                  Your communication has been registered with our operations desk. An automated ticket reference was dispatched to your email address.
                </p>
                <button
                  onClick={() => dispatch(clearStatus())}
                  className="bg-navy-dark hover:bg-navy-medium text-white px-6 py-2.5 rounded-lg text-xs font-semibold transition-colors duration-300 cursor-pointer"
                >
                  Submit Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-navy-dark mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={inquiryForm.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-xs bg-white text-navy-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-navy-dark mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={inquiryForm.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-xs bg-white text-navy-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-navy-dark mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={inquiryForm.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-xs bg-white text-navy-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-navy-dark mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Logistics Ltd"
                      value={inquiryForm.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-xs bg-white text-navy-dark"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-navy-dark mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sourcing agriculture products from Asia"
                    value={inquiryForm.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-xs bg-white text-navy-dark"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-navy-dark mb-1">
                    Message Body <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Describe your import/export logistics requirements, cargo dimensions, or supplier criteria..."
                    value={inquiryForm.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-primary focus:border-transparent text-xs bg-white text-navy-dark"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-navy-dark hover:bg-navy-medium text-gold-primary hover:text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 text-xs shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-gold-primary border-t-transparent rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Submit General Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 pt-4 border-t border-gray-200 flex items-center gap-2 text-[10px] text-gray-500 font-semibold">
              <ShieldCheck className="h-4 w-4 text-gold-primary" />
              <span>We encrypt and do not share inquiry data under NDA regulations.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
