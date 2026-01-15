
import React, { useState } from 'react';

interface BookingModalProps {
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative glass w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-8 md:p-12 space-y-8">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <h3 className="text-3xl font-black uppercase tracking-tight">Reserve Your Session</h3>
              <p className="text-slate-400">Step {step} of 2</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Service</label>
                <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-400 transition-colors appearance-none">
                  <option>Precision Cut</option>
                  <option>Color Artistry</option>
                  <option>Silk Press</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Stylist</label>
                <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-400 transition-colors appearance-none">
                  <option>Elena Vance</option>
                  <option>Marcus Thorne</option>
                  <option>Any Available</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Your Email</label>
              <input 
                type="email" 
                required 
                placeholder="hello@example.com"
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-400 transition-colors"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-xl hover:bg-sky-400 hover:text-white transition-all transform active:scale-95"
            >
              Continue to Selection
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
