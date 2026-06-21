import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Industries from './components/Industries';
import GlobalPresence from './components/GlobalPresence';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-white text-gray-800 selection:bg-gold-primary/30 selection:text-navy-dark">
        {/* Floating actions and modal overlays */}
        <QuoteModal />
        <WhatsAppButton />

        {/* Navigation header */}
        <Navbar />

        {/* Main Content sections */}
        <main>
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <Industries />
          <GlobalPresence />
          <Statistics />
          <Testimonials />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Provider>
  );
}
