import React from 'react';
import { CASES } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '../types';

interface CasesProps {
  onCaseClick: (caseStudy: CaseStudy) => void;
}

export const Cases: React.FC<CasesProps> = ({ onCaseClick }) => {
  return (
    <section id="cases" className="py-24 bg-dome-black">
      <div className="max-w-screen-2xl mx-auto px-4">
        
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-6xl md:text-8xl font-black text-dome-white uppercase tracking-tighter">
            Featured <span className="text-dome-cream">Cases</span>
          </h2>
          <button className="hidden md:flex items-center gap-2 text-dome-cream border border-dome-cream px-6 py-3 uppercase font-bold tracking-widest hover:bg-dome-cream hover:text-dome-black transition-colors">
            All Work <ArrowUpRight />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASES.map((study) => (
            <div 
              key={study.id} 
              onClick={() => onCaseClick(study)}
              className="group relative border border-dome-cream/20 bg-dome-black overflow-hidden cursor-pointer"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-dome-cream/20 z-10 group-hover:opacity-0 transition-opacity duration-300"></div>
                <img 
                  src={study.image} 
                  alt={study.client} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                
                {/* Metric Overlay */}
                <div className="absolute bottom-0 left-0 bg-dome-cream text-dome-black p-4 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-4xl font-black leading-none">{study.metric}</p>
                  <p className="text-xs font-bold uppercase">{study.metricLabel}</p>
                </div>

                {/* View Case Overlay Indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none">
                  <div className="bg-dome-black/80 backdrop-blur text-dome-cream px-6 py-2 border border-dome-cream uppercase text-xs font-bold tracking-widest">
                    View Case
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-black text-dome-white uppercase group-hover:text-dome-cream transition-colors">
                    {study.client}
                  </h3>
                  <span className="w-2 h-2 bg-dome-cream rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </div>
                
                <p className="text-xs text-dome-cream/60 uppercase tracking-widest mb-2">
                  {study.category}
                </p>
                <p className="text-sm text-dome-white/80 leading-relaxed">
                  {study.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <button className="text-dome-cream border border-dome-cream px-6 py-3 uppercase font-bold tracking-widest">
            All Work
          </button>
        </div>
      </div>
    </section>
  );
};