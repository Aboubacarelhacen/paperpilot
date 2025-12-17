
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

const Workflow: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 mb-32 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">From <span className="text-indigo-600">Chaos</span> to <span className="text-indigo-600">Compliance</span></h2>
        <p className="text-lg text-slate-500">PaperPilot automates the tedious parts of research so you can focus on the science.</p>
      </div>

      <div className="relative w-full h-[600px] bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-50" />
        
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="1" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M 300 300 C 400 300, 400 300, 500 300" stroke="url(#lineGrad)" strokeWidth="2" fill="none" className="noodle-path" />
          <path d="M 750 300 C 850 300, 850 200, 950 200" stroke="url(#lineGrad)" strokeWidth="2" fill="none" className="noodle-path" style={{ animationDelay: '0.5s' }} />
          <path d="M 750 300 C 850 300, 850 400, 950 400" stroke="url(#lineGrad)" strokeWidth="2" fill="none" className="noodle-path" style={{ animationDelay: '1s' }} />
        </svg>

        <div className="relative w-full h-full">
          <div className="absolute top-[250px] left-[50px] md:left-[100px] w-64 bg-white rounded-xl border border-slate-200 shadow-xl p-4 z-10">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase">Input</span>
              <iconify-icon icon="solar:file-linear" className="text-slate-400"></iconify-icon>
            </div>
            <div className="flex items-center gap-3 p-2 rounded bg-slate-50">
              <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">W</div>
              <span className="text-sm text-slate-700">thesis_draft.docx</span>
            </div>
          </div>

          <div className="absolute top-[240px] left-1/2 -translate-x-1/2 w-72 bg-white rounded-xl border border-indigo-200 shadow-2xl z-20">
            <div className="p-4 border-b border-indigo-50 flex items-center justify-between bg-indigo-50/30 rounded-t-xl">
              <span className="font-semibold text-slate-900">PaperPilot Core</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 flex items-center gap-2"><iconify-icon icon="solar:magic-stick-3-linear"></iconify-icon> Grammar</span>
                <span className="text-emerald-600 text-xs bg-emerald-50 px-2 py-0.5 rounded-full">Fixing</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 flex items-center gap-2"><iconify-icon icon="solar:bookmark-linear"></iconify-icon> Citations</span>
                <span className="text-emerald-600 text-xs bg-emerald-50 px-2 py-0.5 rounded-full">Syncing</span>
              </div>
              <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-indigo-500 w-2/3 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="absolute top-[150px] right-[50px] md:right-[100px] w-64 bg-white rounded-xl border border-orange-200 shadow-xl p-4 z-10">
            <div className="flex items-center justify-between mb-3 border-b border-orange-100 pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase">Bibliography</span>
              <span className="text-[10px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded">Zotero</span>
            </div>
            <div className="text-xs text-slate-500 font-mono space-y-1">
              <div>[1] Smith et al., 2023</div>
              <div>[2] Johnson, 2022</div>
            </div>
          </div>

          <div className="absolute top-[350px] right-[50px] md:right-[100px] w-64 bg-white rounded-xl border border-purple-200 shadow-xl p-4 z-10">
            <div className="flex items-center justify-between mb-3 border-b border-purple-100 pb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase">Style</span>
              <span className="text-[10px] bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded">IEEE</span>
            </div>
            <div className="space-y-1 text-xs text-slate-600">
              <div className="flex justify-between"><span>Margins</span> <span>1.0 inch</span></div>
              <div className="flex justify-between"><span>Font</span> <span>Times</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workflow;
