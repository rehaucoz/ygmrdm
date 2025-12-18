import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-dome-black border-t border-dome-cream text-dome-white pt-20 pb-10">
      <div className="max-w-screen-2xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-end min-h-[300px]">
        
        {/* Contact Section - Cleaned up */}
        <div className="flex flex-col justify-end h-full w-full md:w-auto mb-16 md:mb-0">
          <div className="space-y-4">
            <h4 className="text-dome-cream text-xs tracking-[0.3em] uppercase mb-6 border-b border-dome-cream/30 pb-2 inline-block">Contact</h4>
            <div className="flex flex-col gap-1">
              <a href="mailto:hello@dome.istanbul" className="text-2xl md:text-3xl font-bold hover:text-dome-cream transition-colors cursor-pointer">
                hello@dome.istanbul
              </a>
              <a href="tel:+902125550101" className="text-2xl md:text-3xl font-bold hover:text-dome-cream transition-colors cursor-pointer">
                +90 212 555 0101
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4 font-mono uppercase">Istanbul, TR</p>
          </div>
        </div>

        {/* Massive Tagline */}
        <div className="w-full md:w-auto text-left md:text-right">
          <h2 className="text-6xl md:text-9xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-t from-dome-cream/20 to-dome-cream leading-[0.8]">
            Start<br/>Growing<br/>With<br/>Culture
          </h2>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="max-w-screen-2xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-xs text-gray-500 uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} DOME Agency. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0 font-bold">
          <a href="#" className="hover:text-dome-cream transition-colors">Instagram</a>
          <a href="#" className="hover:text-dome-cream transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};