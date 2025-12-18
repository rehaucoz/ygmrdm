import React from 'react';
import { CORNERSTONES } from '../constants';
import { Globe, Users, Zap, Search } from 'lucide-react';

const IconMap: Record<string, React.ReactNode> = {
  globe: <Globe size={48} />,
  users: <Users size={48} />,
  zap: <Zap size={48} />,
  search: <Search size={48} />,
};

export const FourCs: React.FC = () => {
  return (
    <section id="who-we-are" className="py-24 bg-dome-black relative">
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="mb-16 border-b border-dome-cream/30 pb-4 flex justify-between items-end">
          <h2 className="text-6xl md:text-8xl font-black text-dome-white uppercase tracking-tighter">
            Who <span className="text-dome-cream">We Are</span>
          </h2>
          <span className="hidden md:block text-dome-cream font-mono">The 4 Cornerstones</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-dome-cream/20 border border-dome-cream/20">
          {CORNERSTONES.map((item, idx) => (
            <div key={idx} className="bg-dome-black p-8 md:p-12 hover:bg-dome-black/80 transition-colors group relative overflow-hidden border border-dome-black flex flex-col justify-between">
              {/* Hover Effect Background */}
              <div className="absolute inset-0 bg-dome-cream translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>
              
              <div className="relative z-10 group-hover:text-dome-black transition-colors duration-500">
                <div className="mb-8 text-dome-cream group-hover:text-dome-black opacity-50">
                  {IconMap[item.icon]}
                </div>
                <h3 className="text-4xl md:text-5xl font-black uppercase mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-lg italic font-serif mb-6 opacity-80">
                  {item.tagline}
                </p>
                <p className="text-sm md:text-base leading-relaxed font-mono opacity-90 mb-8">
                  {item.description}
                </p>
                
                {/* Services List */}
                <ul className="border-t border-current pt-4 mt-auto space-y-2">
                   {item.services.map((service, sIdx) => (
                     <li key={sIdx} className="text-xs uppercase font-bold tracking-widest flex items-center">
                       <span className="w-1.5 h-1.5 bg-current mr-2 rounded-full"></span>
                       {service}
                     </li>
                   ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};