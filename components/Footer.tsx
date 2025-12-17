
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

const Footer: React.FC = () => {
  return (
    <footer className="w-full relative overflow-hidden" style={{ background: 'linear-gradient(to bottom, #1e1b4b 0%, #312e81 40%, #4338ca 70%, #6366f1 100%)' }}>
      <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[1px]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-white">
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-medium tracking-tight mb-6">Submit with confidence</h2>
          <p className="text-lg text-indigo-100/80 max-w-2xl mb-10">Join thousands of researchers who trust PaperPilot for their theses and papers.</p>
          <div className="flex gap-4">
            <button className="relative bg-white text-indigo-900 px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform group overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">Get Started Free <iconify-icon icon="solar:arrow-right-linear"></iconify-icon></span>
            </button>
            <button className="px-8 py-3 rounded-full font-medium border border-white/20 hover:bg-white/10 transition-colors">Contact Sales</button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 border-t border-white/10 pt-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 text-xl font-medium mb-4">
              <iconify-icon icon="solar:pen-new-square-linear"></iconify-icon> PaperPilot
            </div>
            <p className="text-sm text-indigo-100/60 max-w-xs">The AI-first editor designed specifically for academic rigor and formatting compliance.</p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-indigo-100/60">
              <li><a href="#" className="hover:text-white transition-colors">Editor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Institutions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-indigo-100/60">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-indigo-100/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex justify-between items-center mt-16 text-xs text-indigo-100/40">
          <div>© 2024 PaperPilot AI Inc.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors"><iconify-icon icon="simple-icons:twitter" width="16"></iconify-icon></a>
            <a href="#" className="hover:text-white transition-colors"><iconify-icon icon="simple-icons:github" width="16"></iconify-icon></a>
            <a href="#" className="hover:text-white transition-colors"><iconify-icon icon="simple-icons:linkedin" width="16"></iconify-icon></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
