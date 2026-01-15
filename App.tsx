
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Stylists from './components/Stylists';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AIConsultant from './components/AIConsultant';
import { ModalType } from './types';

const App: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(ModalType.NONE);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openBooking = () => setActiveModal(ModalType.BOOKING);
  const openAI = () => setActiveModal(ModalType.AI_CONSULTANT);
  const closeModal = () => setActiveModal(ModalType.NONE);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-sky-500/30">
      <Navbar isScrolled={isScrolled} openBooking={openBooking} />
      
      <main>
        <Hero openBooking={openBooking} />
        
        <div className="relative">
          {/* Subtle Glow Overlays */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
          
          <Services />
          <Gallery />
          <Stylists />
          
          <section id="ai" className="py-24 px-6 md:px-12 text-center bg-slate-900/30">
            <div className="max-w-4xl mx-auto space-y-8">
              <span className="text-sky-400 font-bold tracking-widest uppercase text-sm block">Next-Gen Styling</span>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Can't decide on a style?</h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Use our AI Hair Consultant to analyze your face shape and personality to find the perfect look.
              </p>
              <button 
                onClick={openAI}
                className="px-10 py-5 bg-white text-black font-bold rounded-full hover:bg-sky-400 hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
              >
                Launch AI Consultant
              </button>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {activeModal === ModalType.BOOKING && <BookingModal onClose={closeModal} />}
      {activeModal === ModalType.AI_CONSULTANT && <AIConsultant onClose={closeModal} />}
    </div>
  );
};

export default App;
