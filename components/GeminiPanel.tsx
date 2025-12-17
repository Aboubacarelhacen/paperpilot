
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

// Fix for iconify-icon custom element TypeScript errors - Simplified for better compatibility
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': any;
    }
  }
}

interface GeminiPanelProps {
  theme: 'dark' | 'light';
  onAppendToDoc: (text: string) => void;
  onClose?: () => void;
}

const GeminiPanel: React.FC<GeminiPanelProps> = ({ theme, onAppendToDoc, onClose }) => {
  const [mode, setMode] = useState<'writer' | 'editor' | 'reviewer'>('writer');
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const runAgent = async () => {
    if (!prompt.trim()) return;
    setIsProcessing(true);
    setOutput('');

    try {
      // Initialize ai client right before usage
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let systemInstruction = "";
      
      if (mode === 'writer') {
        systemInstruction = "You are a professional academic ghostwriter for high-impact journals. Write complete, well-structured research paper sections. Use formal scholarly language, appropriate citation placeholders like [Ref 1], and a logical flow. Structure your output with clear headings. Output ONLY the drafted manuscript content.";
      } else if (mode === 'editor') {
        systemInstruction = "You are a senior academic editor. Polish the following draft for clarity, impact, and formal tone. Ensure technical accuracy and remove passive voice where it weakens the argument. Fix logical transitions. Output ONLY the improved text.";
      } else {
        systemInstruction = "You are a critical but constructive peer reviewer. Critique the provided draft for methodological soundness, clarity of thesis, and strength of evidence. Suggest specific scholarly improvements. Use a formal reviewer tone.";
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { 
          systemInstruction, 
          temperature: 0.7
        }
      });

      // Property .text is correct according to guidelines
      setOutput(response.text || "No response generated.");
    } catch (err: any) {
      setOutput("Error: " + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <aside className={`w-[440px] flex flex-col border-l shrink-0 z-10 transition-all duration-300 relative ${theme === 'dark' ? 'bg-[#0B0D15] border-white/5' : 'bg-white border-slate-200'}`}>
      <div className={`p-6 border-b flex items-center justify-between sticky top-0 z-20 transition-colors ${theme === 'dark' ? 'border-white/5 bg-[#0B0D15]/80' : 'border-slate-100 bg-white/80'} backdrop-blur-md`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 border border-indigo-500/20">
            <iconify-icon icon="solar:star-ring-bold" width="24"></iconify-icon>
          </div>
          <div>
            <span className={`text-xs font-bold uppercase tracking-widest block ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Research Brain</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Academic Agent v4.0</span>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors text-slate-400 hover:text-red-500">
            <iconify-icon icon="solar:close-circle-linear" width="20"></iconify-icon>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll p-6 space-y-6">
        {/* Agent Specialty Selector */}
        <div className="flex p-1.5 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10">
          {(['writer', 'editor', 'reviewer'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-2.5 text-[10px] font-bold uppercase rounded-xl transition-all ${
                mode === m 
                ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-xl' 
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">
            {mode === 'writer' ? 'Paper Topic / Section Goal' : 'Manuscript Passage'}
          </label>
          <textarea 
            className={`w-full h-52 p-5 text-sm rounded-2xl border focus:ring-4 focus:ring-indigo-500/10 outline-none resize-none transition-all leading-relaxed ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-700' : 'bg-slate-50 border-slate-200 text-slate-900 shadow-inner'}`}
            placeholder={mode === 'writer' ? "Draft a detailed Methodology section for a paper on renewable energy policy in the EU..." : "Paste the section you want the agent to improve or critique..."}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </div>

        <button 
          onClick={runAgent}
          disabled={isProcessing || !prompt}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-2xl font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          {isProcessing ? (
            <iconify-icon icon="solar:refresh-linear" width="20" className="animate-spin"></iconify-icon>
          ) : (
            <iconify-icon icon="solar:magic-stick-3-bold" width="20"></iconify-icon>
          )}
          <span>{mode === 'writer' ? 'Draft Manuscript' : mode === 'editor' ? 'Polish Content' : 'Start Peer Review'}</span>
        </button>

        {output && (
          <div className="animate-fade space-y-4 pt-4 pb-8">
            <div className="flex items-center justify-between px-1">
              <label className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Agent Results</label>
              <button 
                onClick={() => { onAppendToDoc(output); setOutput(''); setPrompt(''); }}
                className="text-[10px] font-bold bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:shadow-xl hover:scale-105 transition-all shadow-lg shadow-indigo-600/20"
              >
                INSERT INTO DOCUMENT
              </button>
            </div>
            <div className={`p-8 rounded-3xl border text-sm leading-relaxed min-h-[300px] font-serif transition-colors ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-200' : 'bg-indigo-50/40 border-indigo-100 text-slate-800 shadow-sm'}`}>
              <div className="whitespace-pre-wrap">{output}</div>
            </div>
          </div>
        )}
      </div>

      <div className={`p-6 border-t mt-auto ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
        <div className="flex items-center gap-3 opacity-60">
          <iconify-icon icon="solar:shield-check-bold" className="text-emerald-500" width="18"></iconify-icon>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Scholarly Rigor Active</span>
        </div>
      </div>
    </aside>
  );
};

export default GeminiPanel;
