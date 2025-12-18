import React from 'react';
import { CLIENTS } from '../constants';

export const Marquee: React.FC = () => {
  return (
    <div className="py-12 bg-dome-cream border-y-4 border-dome-black overflow-hidden relative">
      <div className="absolute top-0 left-0 bg-dome-black text-dome-cream text-xs px-2 py-1 font-bold uppercase z-10">
        Trusted References
      </div>
      
      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="animate-marquee flex gap-12 items-center pr-12">
          {CLIENTS.map((client, idx) => (
            <span key={`1-${idx}`} className="text-4xl md:text-6xl font-black text-dome-black uppercase opacity-80 hover:opacity-100 transition-opacity cursor-default font-outline-2">
              {client}
            </span>
          ))}
        </div>
        <div className="animate-marquee flex gap-12 items-center pr-12" aria-hidden="true">
          {CLIENTS.map((client, idx) => (
            <span key={`2-${idx}`} className="text-4xl md:text-6xl font-black text-dome-black uppercase opacity-80 hover:opacity-100 transition-opacity cursor-default">
              {client}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};