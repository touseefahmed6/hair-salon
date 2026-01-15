
import React from 'react';
import { STYLISTS } from '../constants';

const Stylists: React.FC = () => {
  return (
    <section id="team" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-sky-400 font-bold tracking-widest uppercase text-sm">Artists in Residence</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Meet the <br />Visionaries</h2>
          </div>
          <p className="text-xl text-slate-400 leading-relaxed font-light">
            Our stylists are more than technicians; they are artists who understand the delicate balance between aesthetic perfection and personal expression.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <span className="text-3xl font-black text-white">15+</span>
              <p className="text-slate-500 text-sm uppercase font-bold tracking-widest">Global Awards</p>
            </div>
            <div className="space-y-2">
              <span className="text-3xl font-black text-white">40k</span>
              <p className="text-slate-500 text-sm uppercase font-bold tracking-widest">Happy Clients</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STYLISTS.map(stylist => (
            <div key={stylist.id} className="group space-y-6">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-900 border border-white/5 group-hover:border-sky-400/30 transition-colors duration-500">
                <img 
                  src={stylist.image} 
                  alt={stylist.name} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold uppercase tracking-tight">{stylist.name}</h4>
                <p className="text-sky-400 text-sm font-bold uppercase tracking-widest">{stylist.role}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {stylist.specialties.map(spec => (
                    <span key={spec} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-1 rounded-full border border-white/5 uppercase font-bold">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stylists;
