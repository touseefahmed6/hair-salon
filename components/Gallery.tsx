
import React from 'react';

const Gallery: React.FC = () => {
  // Curated high-fashion hair editorial assets
  const images = [
    'https://images.unsplash.com/photo-1522337360788-8b13df772ad5?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1605497746444-130d19f9488e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599849594171-4874c7a21593?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop'
  ];

  const marqueeImages = [...images, ...images];

  return (
    <section id="gallery" className="py-20 bg-slate-950 overflow-hidden relative">
      {/* Visual Diary Header - Reduced scale */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12 relative">
        <div className="relative inline-block group">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none">
            VISUAL DIARY
          </h2>
          {/* Chromatic Aberration Shadows - Adjusted for smaller text */}
          <span className="absolute top-0 left-0 text-sky-500/30 -z-10 translate-x-[2px] translate-y-[1px] blur-[0.5px] select-none pointer-events-none group-hover:translate-x-[4px] transition-transform duration-700">VISUAL DIARY</span>
          <span className="absolute top-0 left-0 text-orange-500/30 -z-10 -translate-x-[2px] -translate-y-[1px] blur-[0.5px] select-none pointer-events-none group-hover:-translate-x-[4px] transition-transform duration-700">VISUAL DIARY</span>
        </div>
        <div className="h-px w-16 bg-sky-400 mt-4 group-hover:w-32 transition-all duration-1000 origin-left" />
      </div>
      
      {/* Moving Marquee Container */}
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 px-2">
          {marqueeImages.map((img, i) => (
            <div 
              key={i} 
              className="w-[200px] md:w-[320px] aspect-[3/4] relative group overflow-hidden bg-slate-900 border border-white/5 shrink-0 transition-transform duration-500 hover:scale-[0.98]"
            >
              <img 
                src={img} 
                alt={`LuxAura Design ${i + 1}`} 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.5s] ease-out" 
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800';
                }}
              />
              
              <div className="absolute top-6 left-6 flex items-center gap-3 z-20">
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border border-white/20 rotate-45 flex items-center justify-center group-hover:border-white transition-colors">
                    <div className="w-1.5 h-1.5 bg-white/40 group-hover:bg-white transition-colors" />
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-[0.4em] text-white/60 group-hover:text-white transition-colors uppercase">
                  Work
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/10 via-transparent to-slate-950/80 pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out bg-gradient-to-t from-slate-950/90 to-transparent">
                 <div className="space-y-1">
                   <p className="text-sky-400 font-black text-[10px] tracking-[0.5em] uppercase">Archive Collection</p>
                   <h4 className="text-white text-lg font-bold uppercase tracking-widest">Frame #{(i % images.length) + 101}</h4>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Edge Vignettes */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-64 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-30" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-64 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-30" />
      </div>

      {/* Enhanced Visibility Footer Metadata */}
      <div className="mt-12 flex items-center justify-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500 select-none">
        <span className="text-[10px] md:text-xs font-black tracking-[0.8em] md:tracking-[1.2em] uppercase text-white">Auto Scroll</span>
        <div className="w-12 md:w-24 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
        <span className="text-[10px] md:text-xs font-black tracking-[0.8em] md:tracking-[1.2em] uppercase text-white">Studio Archive</span>
      </div>
    </section>
  );
};

export default Gallery;
