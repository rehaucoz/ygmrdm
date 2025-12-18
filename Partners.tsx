import React from 'react';

export const Partners: React.FC = () => {
  return (
    <section id="edge" className="py-20 bg-dome-black text-center border-b border-dome-cream/20">
       <div className="max-w-4xl mx-auto px-4">
         <h3 className="text-dome-cream text-sm tracking-[0.3em] uppercase mb-8">Strategic Partners</h3>
         <h2 className="text-2xl md:text-4xl text-dome-white font-bold mb-12">
           As official strategic partners, we power the ecosystem in Turkey.
         </h2>
         
         <div className="flex flex-wrap justify-center gap-12 md:gap-20 items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           {/* Simple Text Placeholders for Logos to maintain single file aesthetic purity, 
               in a real app these would be SVGs */}
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border-4 border-white"></div>
              <span className="text-3xl font-bold tracking-tight">Meta</span>
           </div>
           
           <div className="flex items-center gap-2">
              <span className="text-3xl font-bold tracking-tight">TikTok</span>
           </div>

           <div className="flex items-center gap-2">
              <div className="w-10 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                 <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[10px] border-l-white border-b-[5px] border-b-transparent ml-1"></div>
              </div>
              <span className="text-3xl font-bold tracking-tight">YouTube</span>
           </div>
         </div>
       </div>
    </section>
  );
};