import React from 'react';
import { STATS } from '../constants';

export const Stats: React.FC = () => {
  return (
    <section className="bg-dome-cream text-dome-black py-20 border-y-8 border-dome-black">
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 divide-x divide-dome-black/20">
          {STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center p-4 transition-transform duration-300 hover:scale-110 cursor-default"
            >
              <span className="text-5xl md:text-7xl font-black tracking-tighter mb-2">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm font-bold tracking-widest uppercase border-t-2 border-dome-black pt-2 w-full">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};