
import React from 'react';
import FlashlightCard from './FlashlightCard';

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

interface HeroProps {
  scrollY: number;
}

const Hero: React.FC<HeroProps> = ({ scrollY }) => {
  const rotateValue = Math.min(scrollY / 50, 15);

  return (
    <div className="relative flex flex-col items-center px-6 min-h-screen overflow-hidden">
      {/* Primary Hero Background Image */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <img 
          src="hero.png" 
          alt="Hero Background" 
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020412]/40 via-transparent to-[#020412]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020412_70%)] opacity-60" />
      </div>

      {/* Hero Content Layer */}
      <div className="relative z-10 animate-intro flex flex-col text-center max-w-4xl mx-auto items-center mt-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
          <iconify-icon icon="solar:stars-minimalistic-bold" width="14"></iconify-icon>
          <span>The Future of Research</span>
        </div>
        
        <h1 className="md:text-7xl text-4xl font-medium tracking-tight mb-6 leading-[1.1] drop-shadow-2xl">
          <span className="title-reflection block sm:inline">Write the research.</span> <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-white to-indigo-200">PaperPilot handles the rules.</span>
        </h1>
        <p className="md:text-xl text-lg text-slate-300 opacity-90 max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-lg">
          A document-native AI collaborator for thesis and paper writing. From draft to submission-ready, without formatting pain.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button className="group flex items-center gap-2 bg-white text-slate-900 rounded-full px-8 py-4 font-bold hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all hover:scale-105 active:scale-95">
            <span>Start Writing Free</span>
            <iconify-icon icon="solar:arrow-right-linear" width="18" className="group-hover:translate-x-1 transition-transform"></iconify-icon>
          </button>
          <button className="flex items-center gap-2 text-white px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all backdrop-blur-md font-medium">
            <iconify-icon icon="solar:play-circle-linear" width="20"></iconify-icon>
            <span>Watch Workflow</span>
          </button>
        </div>
      </div>

      {/* Hero Visual Sub-layer (Mock Editor) */}
      <div className="w-full max-w-6xl mt-24 mb-32 px-4 perspective-1000 relative animate-intro z-10">
        {/* Secondary Glow backing */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-indigo-600/30 blur-[120px] -z-10 rounded-full"></div>
        
        <div 
          className="transform-style-preserve-3d transition-transform duration-100 ease-out origin-center"
          style={{ transform: `perspective(1000px) rotateX(${rotateValue}deg)` }}
        >
          <div className="relative bg-[#0F111A]/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/10 mx-auto max-w-5xl">
            {/* Mock Editor Header */}
            <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-[#141620]/80">
              <div className="flex items-center gap-4">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40 border border-red-500/50"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-500/50"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40 border border-green-500/50"></span>
                </div>
                <div className="h-4 w-px bg-white/10 mx-2"></div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="text-slate-200 font-medium">manuscript_v2.docx</span>
                  <span className="opacity-30">/</span>
                  <div className="flex items-center gap-1.5 bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">AI Connected</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 border border-[#141620] flex items-center justify-center text-[8px] font-bold text-white shadow-lg">JD</div>
                  <div className="w-6 h-6 rounded-full bg-slate-800 border border-[#141620] flex items-center justify-center text-[8px] font-bold text-white">+2</div>
                </div>
                <button className="bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-lg hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20">Export</button>
              </div>
            </div>

            {/* Mock Editor Content */}
            <div className="flex h-[450px] bg-[#0B0D15]/40 relative overflow-hidden">
              <div className="w-60 border-r border-white/5 bg-[#0B0D15]/80 flex flex-col p-4 hidden md:flex">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Paper Sections</div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 px-3 py-2 rounded bg-indigo-500/10 text-indigo-400 text-xs border border-indigo-500/20 font-medium">1. Introduction</div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded text-slate-500 hover:text-white hover:bg-white/5 text-xs transition-colors cursor-pointer">2. Methodology</div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded text-slate-500 hover:text-white hover:bg-white/5 text-xs transition-colors cursor-pointer">3. Discussion</div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded text-slate-500 hover:text-white hover:bg-white/5 text-xs transition-colors cursor-pointer">4. References</div>
                </div>
              </div>

              <div className="flex-1 p-8 relative overflow-hidden bg-white/5">
                <div className="max-w-xl mx-auto space-y-6">
                  <h1 className="text-3xl font-medium text-white tracking-tight">1. Introduction</h1>
                  <p className="text-lg text-slate-400 leading-relaxed font-serif italic opacity-80">
                    The rapid evolution of <span className="bg-indigo-500/30 text-indigo-100 border-b border-indigo-500/50 cursor-pointer px-1 rounded not-italic">neural language models</span> has fundamentally transformed...
                  </p>
                  <p className="text-lg text-slate-400 leading-relaxed relative group font-serif italic opacity-80">
                    By integrating contextual awareness, we demonstrate <span className="decoration-wavy decoration-indigo-400/50 underline underline-offset-4 decoration-1 text-slate-200 cursor-pointer not-italic">novel efficiencies</span> in cross-referencing.
                    <span className="absolute right-0 -top-10 bg-indigo-600 border border-indigo-400/30 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
                      <iconify-icon icon="solar:stars-minimalistic-bold"></iconify-icon> AI Suggestion
                    </span>
                  </p>
                </div>
                {/* Editor Bar */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-slate-900 rounded-full pl-5 pr-2 py-2.5 flex items-center gap-4 shadow-2xl ring-1 ring-black/20 z-20 hover:scale-105 transition-transform cursor-pointer">
                  <iconify-icon icon="solar:magic-stick-3-bold" className="text-indigo-600" width="20"></iconify-icon>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 pr-4 border-r border-slate-200">Refine Methodology...</span>
                  <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-[10px] text-white font-bold">↵</div>
                </div>
              </div>

              <div className="w-72 border-l border-white/5 bg-[#0B0D15]/90 flex flex-col hidden lg:flex">
                <div className="p-4 border-b border-white/5">
                  <div className="flex items-center gap-2 text-indigo-400 mb-1">
                    <iconify-icon icon="solar:star-ring-bold" width="16"></iconify-icon>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Real-time Check</span>
                  </div>
                  <div className="text-[9px] text-slate-500 font-medium">Compliance: IEEE Standards</div>
                </div>
                <div className="p-4 space-y-3">
                  <div className="p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Citation Sync</span>
                      <span className="text-[8px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/20 font-bold uppercase">Ready</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">Found 12 unsynced references from Zotero. Sync now?</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
