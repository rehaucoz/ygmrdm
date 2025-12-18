import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { FourCs } from './components/FourCs';
import { Cases } from './components/Cases';
import { Marquee } from './components/Marquee';
import { Partners } from './components/Partners';
import { Footer } from './components/Footer';
import { CaseDetail } from './components/CaseDetail';
import { CaseStudy } from './types';

function App() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedCase) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCase]);

  return (
    <div className="bg-dome-black min-h-screen text-dome-white selection:bg-dome-cream selection:text-dome-black">
      <Header />
      <main>
        <Hero />
        <Stats />
        <FourCs />
        <Marquee />
        <Cases onCaseClick={setSelectedCase} />
        <Partners />
      </main>
      <Footer />
      
      {/* Detail Overlay */}
      {selectedCase && (
        <CaseDetail 
          caseStudy={selectedCase} 
          onClose={() => setSelectedCase(null)} 
        />
      )}
    </div>
  );
}

export default App;