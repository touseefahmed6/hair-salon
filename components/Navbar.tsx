
import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';

interface NavbarProps {
  isScrolled: boolean;
  openBooking: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, openBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'py-4 glass shadow-2xl translate-y-2 mx-4 rounded-2xl' 
        : 'py-6 px-12 bg-slate-950/40 backdrop-blur-[2px]'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center group-hover:bg-sky-400 transition-colors">
            <div className="w-4 h-4 border-2 border-black group-hover:border-white rounded-sm rotate-45 transition-colors" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-white text-glow">LUXAURA</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-bold tracking-wide text-white/90 hover:text-sky-400 transition-all relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button 
            onClick={openBooking}
            className="px-6 py-2.5 bg-slate-950 text-white text-sm font-black rounded-full border border-white/20 hover:bg-sky-400 hover:border-sky-400 transition-all duration-300 shadow-xl"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className={`w-6 h-0.5 bg-white transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-opacity ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
          <div className={`w-6 h-0.5 bg-white transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-slate-950 z-[-1] transition-transform duration-500 md:hidden ${
        mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
      } flex flex-col items-center justify-center gap-8 pt-20`}>
        {NAV_LINKS.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-bold text-slate-400 hover:text-white transition-colors"
          >
            {link.name}
          </a>
        ))}
        <button 
          onClick={() => { openBooking(); setMobileMenuOpen(false); }}
          className="px-10 py-4 bg-black text-white font-bold rounded-full border border-white/10 hover:bg-sky-400 transition-all"
        >
          BOOK NOW
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
