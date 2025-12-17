
import React, { useState, useEffect } from 'react';
import Hero from './Hero';
import Features from './Features';
import Workflow from './Workflow';
import FAQ from './FAQ';
import Footer from './Footer';

// Fix for iconify-icon custom element TypeScript errors - Expanded for React 18+ compatibility
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': any;
    }
  }
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        'iconify-icon': any;
      }
    }
  }
}

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col bg-[#020412]">
       {/* Global Background Layer - Base atmosphere */}
       <div className="fixed -z-50 overflow-hidden w-full h-full top-0 right-0 bottom-0 left-0 pointer-events-none">
        <div className="w-full h-full absolute inset-0" style={{ background: 'linear-gradient(to bottom, #020412 0%, #050816 100%)' }} />
        {/* Subtle persistent aurora glow */}
        <div className="absolute inset-0 opacity-20 mix-blend-screen" style={{ background: 'radial-gradient(circle at 50% 100%, #6366f1, transparent 70%)', animation: 'aurora-move 20s ease-in-out infinite' }} />
      </div>

      <nav className={`fixed z-50 transition-all duration-300 border-white/5 border-b top-0 right-0 left-0 ${scrollY > 20 ? 'bg-[#020412]/95 backdrop-blur-xl shadow-2xl h-14' : 'bg-transparent h-16'}`}>
        <div className="flex h-full max-w-7xl mx-auto px-6 items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-medium text-white hover:opacity-80 transition-opacity">
            <iconify-icon icon="solar:pen-new-square-linear" width="24" className="text-indigo-400"></iconify-icon>
            <span className="tracking-tight text-lg font-bold">PaperPilot</span>
          </a>
          <div className="flex gap-4 items-center">
            <button onClick={onStart} className="text-xs font-bold uppercase tracking-widest bg-white text-slate-950 px-6 py-2.5 rounded-full hover:bg-slate-200 transition-all shadow-lg hover:scale-105 active:scale-95">Dashboard</button>
          </div>
        </div>
      </nav>

      <main className="flex-grow relative">
        <Hero scrollY={scrollY} />
        
        {/* Transition to content - Clean white section */}
        <div className="w-full bg-white text-slate-900 pt-32 pb-24 relative z-20">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          
          <Features />
          <Workflow />
          <FAQ />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default LandingPage;
