import React from 'react';
import { CaseStudy } from '../types';
import { X, Play } from 'lucide-react';

interface CaseDetailProps {
  caseStudy: CaseStudy;
  onClose: () => void;
}

export const CaseDetail: React.FC<CaseDetailProps> = ({ caseStudy, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-dome-black/95 backdrop-blur-xl flex items-center justify-center animate-in fade-in duration-300">
      
      {/* Main Container */}
      <div className="w-full h-full bg-dome-black flex flex-col relative overflow-hidden">
        
        {/* Floating Header Actions */}
        <div className="absolute top-0 left-0 w-full flex justify-between items-start p-6 z-50 pointer-events-none">
           <div className="pointer-events-auto">
             <span className="text-dome-cream bg-dome-black/50 backdrop-blur font-mono text-xs uppercase tracking-widest border border-dome-cream px-3 py-1">
               Case Study /// {caseStudy.id}
             </span>
           </div>
           <button 
             onClick={onClose}
             className="pointer-events-auto bg-dome-black/50 backdrop-blur text-dome-white hover:text-dome-red border border-transparent hover:border-dome-red rounded-full p-2 transition-all transform hover:rotate-90 duration-300"
           >
             <X size={32} />
           </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          
          {/* Hero Video Section */}
          <div className="w-full h-[60vh] md:h-[70vh] bg-black relative flex items-center justify-center border-b border-dome-cream/20">
             {caseStudy.videoUrl ? (
               <iframe 
                 className="w-full h-full object-cover"
                 src={caseStudy.videoUrl} 
                 title={caseStudy.client}
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                 allowFullScreen
               ></iframe>
             ) : (
               <div className="relative w-full h-full">
                 <img 
                    src={caseStudy.image} 
                    alt={caseStudy.client} 
                    className="w-full h-full object-cover grayscale opacity-50"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border-2 border-dome-cream flex items-center justify-center text-dome-cream animate-pulse-fast">
                      <Play fill="currentColor" size={40} />
                    </div>
                 </div>
               </div>
             )}
             
             {/* Gradient Overlay for seamless transition */}
             <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-dome-black to-transparent pointer-events-none"></div>
          </div>

          {/* Details Section */}
          <div className="max-w-screen-xl mx-auto px-4 py-16 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              
              {/* Title & Category */}
              <div className="md:col-span-12 lg:col-span-8">
                <h2 className="text-dome-cream text-sm tracking-[0.4em] uppercase mb-6">
                  {caseStudy.category}
                </h2>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-8 leading-[0.85] text-white">
                  {caseStudy.client}
                </h1>
              </div>

              {/* Metrics */}
              <div className="md:col-span-12 lg:col-span-4 flex flex-col justify-end">
                 <div className="border-l-4 border-dome-cream pl-6 py-2">
                    <p className="text-6xl md:text-7xl font-black text-dome-cream mb-2 leading-none">
                      {caseStudy.metric}
                    </p>
                    <p className="text-xs md:text-sm uppercase tracking-widest text-dome-white/60">
                      {caseStudy.metricLabel}
                    </p>
                 </div>
              </div>

              {/* Description & Context */}
              <div className="md:col-span-12 lg:col-span-8 lg:col-start-1 space-y-8 mt-8">
                <p className="text-xl md:text-3xl font-light leading-normal text-dome-white/90">
                  {caseStudy.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-dome-white/60 text-sm leading-relaxed pt-8 border-t border-dome-cream/20">
                  <p>
                    We approached this challenge by deconstructing the traditional narrative. By leveraging cultural insights and real-time data, we identified the key moments where the brand could authentically intervene.
                  </p>
                  <p>
                    The result was not just exposure, but engagement. The campaign generated conversations that extended far beyond the initial activation, creating a lasting footprint in the digital ecosystem.
                  </p>
                </div>
              </div>
              
              {/* CTA */}
              <div className="md:col-span-12 lg:col-span-4 flex items-end">
                 <button className="w-full bg-dome-white text-dome-black py-6 text-lg font-black uppercase tracking-widest hover:bg-dome-cream transition-colors">
                   Download Full Report
                 </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};