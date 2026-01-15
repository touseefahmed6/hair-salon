
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="space-y-4">
          <span className="text-sky-400 font-bold tracking-widest uppercase text-sm">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Curated Services</h2>
        </div>
        <p className="max-w-md text-slate-400 text-lg">
          We combine traditional craftsmanship with innovative techniques to deliver results that transcend trends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, idx) => (
          <div 
            key={service.id} 
            className="group relative h-[400px] overflow-hidden rounded-3xl bg-slate-900 cursor-pointer"
          >
            <img 
              src={service.image} 
              alt={service.name} 
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4 transform group-hover:-translate-y-4 transition-transform duration-500">
              <div className="flex items-center justify-between">
                <span className="text-sky-400 text-sm font-bold">{service.price}</span>
                <span className="text-slate-400 text-xs font-medium uppercase tracking-widest">{service.duration}</span>
              </div>
              <h3 className="text-2xl font-black uppercase leading-none">{service.name}</h3>
              <p className="text-sm text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
