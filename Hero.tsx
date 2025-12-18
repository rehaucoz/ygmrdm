import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          poster="https://picsum.photos/1920/1080?grayscale"
        >
          {/* Using a generic abstract background video as placeholder */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-black-and-white-lines-1605-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-dome-black via-dome-black/20 to-dome-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 flex flex-col items-center text-center">
        
        {/* Outline Text Title to reveal video behind */}
        <h1 className="text-6xl md:text-8xl lg:text-[11rem] font-black uppercase tracking-tighter leading-[0.8] mb-12 select-none">
          <span className="block text-transparent text-stroke-white md:text-stroke-2 opacity-90">
            Turkey's
          </span>
          <span className="block text-dome-cream drop-shadow-lg mix-blend-normal">
            #1 Influencer
          </span>
          <span className="block text-transparent text-stroke-white md:text-stroke-2 opacity-90">
            Marketing Group
          </span>
        </h1>

        <div className="flex flex-col md:flex-row gap-6 mt-8">
          <a href="#cases" className="px-8 py-4 bg-dome-cream text-dome-black font-bold tracking-widest uppercase hover:bg-white transition-colors">
            View Cases
          </a>
          <a href="#who-we-are" className="px-8 py-4 border border-dome-cream text-dome-cream font-bold tracking-widest uppercase hover:bg-dome-cream hover:text-dome-black transition-colors backdrop-blur-sm">
            Who We Are
          </a>
        </div>
      </div>

      {/* Scrolling Text Bottom */}
      <div className="absolute bottom-10 w-full overflow-hidden whitespace-nowrap border-y border-dome-cream/20 py-2 bg-dome-black/50 backdrop-blur">
        <div className="inline-block animate-marquee">
          <span className="text-dome-cream/50 text-xl font-mono mx-4">CULTURE FROM REACH TO RELEVANCE /// COMMUNITY FROM ENGAGEMENT TO BELONGING /// CONTEXT FROM CONTENT TO CONTEXT /// CURIOSITY FROM DATA TO DISCOVERY ///</span>
          <span className="text-dome-cream/50 text-xl font-mono mx-4">CULTURE FROM REACH TO RELEVANCE /// COMMUNITY FROM ENGAGEMENT TO BELONGING /// CONTEXT FROM CONTENT TO CONTEXT /// CURIOSITY FROM DATA TO DISCOVERY ///</span>
        </div>
      </div>

      <style>{`
        .text-stroke-white {
          -webkit-text-stroke: 2px rgba(255, 251, 243, 0.8);
        }
        @media (min-width: 768px) {
          .md\\:text-stroke-2 {
            -webkit-text-stroke: 3px rgba(255, 251, 243, 0.8);
          }
        }
      `}</style>
    </section>
  );
};