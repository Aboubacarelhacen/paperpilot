
import React from 'react';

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

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed z-50 transition-all duration-300 border-white/5 border-b top-0 right-0 left-0 ${
      scrolled 
        ? 'bg-[#020412]/90 backdrop-blur-xl shadow-lg h-14' 
        : 'bg-[#020412]/20 backdrop-blur-md h-16'
    }`}>
      <div className="flex h-full max-w-7xl mx-auto px-6 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-medium text-white hover:opacity-80 transition-opacity">
          <iconify-icon icon="solar:pen-new-square-linear" width="24" className="text-indigo-400"></iconify-icon>
          <span className="tracking-tight text-lg">PaperPilot</span>
        </a>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300 h-full items-center">
          <div className="relative group h-full flex items-center">
            <button className="flex items-center gap-1.5 py-2 text-sm font-medium hover:text-white transition-colors outline-none">
              Solutions
              <iconify-icon icon="solar:alt-arrow-down-linear" width="12" className="group-hover:rotate-180 transition-transform"></iconify-icon>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[400px] invisible opacity-0 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out z-50">
              <div className="bg-[#020412]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl ring-1 ring-white/5 grid grid-cols-1 gap-1">
                <a href="#" className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group/item">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover/item:bg-indigo-500/10 group-hover/item:text-white transition-colors">
                    <iconify-icon icon="solar:diploma-linear" width="20"></iconify-icon>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-200 group-hover/item:text-white">Thesis & Dissertation</div>
                    <div className="text-xs text-slate-500">Auto-formatted for your university.</div>
                  </div>
                </a>
                <a href="#" className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group/item">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover/item:bg-indigo-500/10 group-hover/item:text-white transition-colors">
                    <iconify-icon icon="solar:file-text-linear" width="20"></iconify-icon>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-200 group-hover/item:text-white">Research Papers</div>
                    <div className="text-xs text-slate-500">Direct export to IEEE, ACM, Nature.</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">Resources</a>
        </div>

        <div className="flex gap-4 items-center">
          <a href="#" className="hidden sm:block text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign in</a>
          <a href="#" className="text-sm font-medium bg-white text-slate-950 px-5 py-2 rounded-full hover:bg-slate-200 transition-colors">Get Started</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
