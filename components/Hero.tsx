
import React from 'react';

interface HeroProps {
  openBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ openBooking }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Media Placeholder */}
      <div className="absolute inset-0 z-0">
        {/* Strengthened top scrim for navbar contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/40 to-slate-950 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Salon Interior" 
          className="w-full h-full object-cover scale-105"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-6xl mx-auto space-y-12 pt-32">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-4 text-sky-400 font-bold tracking-[0.4em] uppercase text-xs md:text-sm animate-pulse">
            <div className="w-12 h-px bg-sky-400/50" />
            <span>Bespoke Hair Artistry</span>
            <div className="w-12 h-px bg-sky-400/50" />
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] uppercase">
            Define Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-white to-purple-400">Identity.</span>
          </h1>
        </div>

        <p className="text-lg md:text-2xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
          The destination for modern hair design, expert colorists, and personalized care in the heart of the city.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
          <button 
            onClick={openBooking}
            className="w-full md:w-auto px-12 py-5 bg-white text-black font-extrabold rounded-full hover:bg-sky-400 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-xl shadow-white/5"
          >
            VIEW SERVICES
          </button>
          
          <div className="flex items-center gap-4 text-white font-medium group cursor-pointer">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-sky-400 group-hover:text-sky-400 transition-all">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <span>WATCH STORY</span>
          </div>
        </div>
      </div>

      {/* Floating Indicators */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">
            01
          </div>
          <div className="text-xs tracking-widest text-slate-400 font-bold uppercase">Follow @luxaura_studio</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
