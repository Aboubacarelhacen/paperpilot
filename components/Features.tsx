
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

const Features: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center mb-32">
        <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-12">Compatible with your ecosystem</p>
        <div className="flex flex-wrap justify-center gap-12 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <iconify-icon icon="simple-icons:overleaf" width="32" className="text-slate-800"></iconify-icon>
          <iconify-icon icon="simple-icons:microsoftword" width="32" className="text-slate-800"></iconify-icon>
          <iconify-icon icon="simple-icons:notion" width="32" className="text-slate-800"></iconify-icon>
          <iconify-icon icon="simple-icons:latex" width="32" className="text-slate-800"></iconify-icon>
          <iconify-icon icon="simple-icons:zotero" width="32" className="text-slate-800"></iconify-icon>
          <iconify-icon icon="simple-icons:mendeley" width="32" className="text-slate-800"></iconify-icon>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-32">
        <div className="group">
          <div className="mb-6">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 mb-4">
              <iconify-icon icon="solar:import-linear" width="24"></iconify-icon>
            </div>
            <h3 className="text-3xl font-medium tracking-tight mb-3">Import or Start Fresh</h3>
            <p className="text-slate-500 text-lg leading-relaxed">
              Keep your existing work. Import .docx or .tex files directly. PaperPilot automatically maps your content into academic sections.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 hover:-translate-y-1 transition-transform duration-500">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
              <span className="font-medium text-sm text-slate-700">New Project</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                <div className="w-2 h-2 rounded-full bg-slate-200"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-indigo-500 bg-indigo-50 text-indigo-700 flex flex-col items-center gap-2 cursor-pointer">
                <iconify-icon icon="solar:file-text-linear" width="24"></iconify-icon>
                <span className="text-sm font-medium">Upload File</span>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 flex flex-col items-center gap-2 cursor-pointer transition-colors">
                <iconify-icon icon="solar:pen-new-square-linear" width="24"></iconify-icon>
                <span className="text-sm font-medium">Blank Draft</span>
              </div>
            </div>
          </div>
        </div>

        <div className="group lg:mt-32">
          <div className="mb-6">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-4">
              <iconify-icon icon="solar:layers-minimalistic-linear" width="24"></iconify-icon>
            </div>
            <h3 className="text-3xl font-medium tracking-tight mb-3">Section-Aware Intelligence</h3>
            <p className="text-slate-500 text-lg leading-relaxed">
              The AI knows context. It understands that "Methodology" requires past tense and passive voice, while "Discussion" needs present tense.
            </p>
          </div>
          <div className="relative">
            <div className="bg-white rounded-2xl border border-blue-200 p-5 shadow-lg relative z-20 hover:translate-x-1 transition-transform">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <iconify-icon icon="solar:test-tube-linear" width="20"></iconify-icon>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-slate-900 text-sm">Methodology</h4>
                    <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">Technical</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">AI: "Ensure replicability details."</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm absolute top-20 left-4 right-4 -z-10 opacity-60 scale-95">
               <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                  <iconify-icon icon="solar:graph-up-linear" width="20"></iconify-icon>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 text-sm">Results</h4>
                  <p className="text-xs text-slate-500 mt-0.5">AI: "Check figure references."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
