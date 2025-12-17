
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

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Is this just another chatbot?",
      a: "No. PaperPilot edits directly inside your document with inline actions. It is section-aware and understands academic context."
    },
    {
      q: "Does it overwrite my text automatically?",
      a: "Never. We use a track-changes style interface. You accept or reject every suggestion."
    },
    {
      q: "Can I use LaTeX?",
      a: "Yes, we support full .tex file import and export, preserving your environments and commands."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 mt-32 relative z-10">
      <h2 className="text-3xl font-medium text-center mb-12 tracking-tight">Frequently asked questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="group p-5 bg-white rounded-xl border border-slate-200 open:ring-1 open:ring-indigo-500/20 open:border-indigo-500 transition-all cursor-pointer">
            <summary className="flex justify-between items-center font-medium text-slate-900 list-none marker:content-none">
              {faq.q}
              <iconify-icon icon="solar:alt-arrow-down-linear" className="text-slate-400 group-open:rotate-180 transition-transform"></iconify-icon>
            </summary>
            <p className="text-slate-500 mt-3 text-sm leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
