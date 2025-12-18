import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { DomeLogo } from './DomeLogo';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-dome-black/90 backdrop-blur-sm border-b border-dome-cream/30">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <a href="#" className="text-dome-cream hover:opacity-80 transition-opacity">
          <DomeLogo className="h-8 md:h-10 w-auto" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-bold tracking-[0.2em] text-dome-white hover:text-dome-cream transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-dome-cream group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-dome-cream"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full h-screen bg-dome-black flex flex-col items-center justify-center space-y-8 pb-20 border-t border-dome-cream/20">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold tracking-widest text-dome-white hover:text-dome-cream transition-colors uppercase"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};