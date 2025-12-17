
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Editor from './Editor';
import GeminiPanel from './GeminiPanel';
import Spinner3D from './Spinner3D';
import { documentsStore, DocumentMetadata } from '../store/documentsStore';
import mammoth from 'mammoth';
import { GoogleGenAI } from "@google/genai";

// Fix for iconify-icon custom element TypeScript errors - Simplified for better compatibility
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': any;
    }
  }
}

interface DashboardProps {
  onExit: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onExit, theme, onToggleTheme }) => {
  const [files, setFiles] = useState<DocumentMetadata[]>([]);
  const [activeFile, setActiveFile] = useState<DocumentMetadata | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [magicCommand, setMagicCommand] = useState('');
  const [isMagicLoading, setIsMagicLoading] = useState(false);
  const [initialDraftPrompt, setInitialDraftPrompt] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'dirty'>('saved');
  const [lastSaved, setLastSaved] = useState<Date>(new Date());
  const [isPanelOpen, setIsPanelOpen] = useState(true);

  // History Stacks
  const [past, setPast] = useState<string[]>([]);
  const [future, setFuture] = useState<string[]>([]);
  const lastUpdateRef = useRef<number>(0);
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setFiles(documentsStore.getDocuments());
  }, []);

  const refreshFiles = () => {
    setFiles(documentsStore.getDocuments());
  };

  useEffect(() => {
    setPast([]);
    setFuture([]);
    setSaveStatus('saved');
    setError(null);
  }, [activeFile?.id]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (saveStatus === 'dirty' && activeFile) {
        performSave();
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [saveStatus, activeFile]);

  const performSave = useCallback(() => {
    if (!activeFile) return;
    setSaveStatus('saving');
    documentsStore.updateDocument(activeFile.id, activeFile.content);
    setLastSaved(new Date());
    setTimeout(() => setSaveStatus('saved'), 800);
  }, [activeFile]);

  const handleContentUpdate = (content: string, skipHistory = false) => {
    if (!activeFile) return;

    if (!skipHistory) {
      const now = Date.now();
      if (now - lastUpdateRef.current > 2000) {
        setPast(prev => [...prev, activeFile.content]);
        setFuture([]); 
        lastUpdateRef.current = now;
      }
    }

    setActiveFile(prev => prev ? { ...prev, content } : null);
    setSaveStatus('dirty');

    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      performSave();
    }, 3000); 
  };

  const undo = useCallback(() => {
    if (past.length === 0 || !activeFile) return;
    const previous = past[past.length - 1];
    const newPast = past.slice(0, -1);
    setFuture(prev => [activeFile.content, ...prev]);
    setPast(newPast);
    setActiveFile({ ...activeFile, content: previous });
    setSaveStatus('dirty');
    performSave();
  }, [past, activeFile, performSave]);

  const redo = useCallback(() => {
    if (future.length === 0 || !activeFile) return;
    const next = future[0];
    const newFuture = future.slice(1);
    setPast(prev => [...prev, activeFile.content]);
    setFuture(newFuture);
    setActiveFile({ ...activeFile, content: next });
    setSaveStatus('dirty');
    performSave();
  }, [future, activeFile, performSave]);

  // Robust HTML extraction from AI response
  const extractHTML = (text: string | undefined): string => {
    if (!text) return "";
    // Remove markdown code block wrappers
    let cleaned = text.replace(/^```html\n?|```$/gm, '').trim();
    // If it's still wrapped in other triple backticks
    cleaned = cleaned.replace(/^```\n?|```$/gm, '').trim();
    return cleaned;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.name.endsWith('.docx')) {
      setError("Please select a valid .docx file.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        try {
          const result = await mammoth.convertToHtml({ arrayBuffer });
          const html = result.value;
          const newDoc: DocumentMetadata = {
            id: Math.random().toString(36).substring(7),
            name: file.name,
            content: html,
            createdAt: new Date().toISOString()
          };
          documentsStore.addDocument(newDoc);
          refreshFiles();
          setActiveFile(newDoc);
        } catch (err) {
          setError("Could not parse Word document.");
        } finally {
          setIsProcessing(false);
        }
      };
      reader.readAsArrayBuffer(file);
    } catch (err: any) {
      setError("Failed to read file.");
      setIsProcessing(false);
    }
  };

  const handleStartWithAI = async (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const promptToUse = customPrompt || initialDraftPrompt;
    if (!promptToUse.trim() || isProcessing) return;

    setIsProcessing(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: promptToUse,
        config: {
          systemInstruction: "You are a professional academic ghostwriter. Based on the user's prompt, draft a high-quality academic manuscript in HTML format. Use proper semantic HTML like <h1>, <h2>, and <p>. Ensure formal language and academic structure. Return ONLY the raw HTML code inside the response.",
          temperature: 0.7
        }
      });

      const html = extractHTML(response.text) || "<p>Drafting failed to generate content.</p>";
      const newDoc: DocumentMetadata = {
        id: Math.random().toString(36).substring(7),
        name: promptToUse.slice(0, 30) + '...',
        content: html,
        createdAt: new Date().toISOString()
      };

      documentsStore.addDocument(newDoc);
      refreshFiles();
      setActiveFile(newDoc);
      setInitialDraftPrompt('');
    } catch (err: any) {
      console.error(err);
      setError("AI Generation failed: " + (err.message || "Unknown error"));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMagicEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeFile || !magicCommand.trim() || isMagicLoading) return;

    setIsMagicLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Instruction: ${magicCommand}\n\nDocument HTML:\n${activeFile.content}`,
        config: {
          systemInstruction: "You are an HTML document editor. Apply the user's instructions to the provided HTML. Return ONLY the updated FULL HTML. No explanations, no markdown blocks, just raw HTML.",
          temperature: 0.2
        }
      });

      const updatedHtml = extractHTML(response.text);
      if (updatedHtml) {
        handleContentUpdate(updatedHtml, false); // Record history for magic edits
        setMagicCommand('');
      } else {
        throw new Error("AI returned an empty response.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Magic Edit failed: " + (err.message || "Unknown error"));
    } finally {
      setIsMagicLoading(false);
    }
  };

  const handleAppendContent = (newText: string) => {
    if (activeFile) {
      const formatted = `<p>${newText.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br/>')}</p>`;
      handleContentUpdate(activeFile.content + formatted);
    }
  };

  return (
    <div className={`h-screen w-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#020412] text-slate-300' : 'bg-slate-50 text-slate-600'}`}>
      
      {/* Sidebar */}
      <aside className={`dashboard-sidebar w-64 h-full border-r flex flex-col shrink-0 z-40 transition-colors ${theme === 'dark' ? 'bg-[#050816] border-white/5' : 'bg-white border-slate-200'}`}>
        <div className="p-4 flex-1 overflow-y-auto custom-scroll">
          <div className="flex items-center gap-2 mb-8 px-2">
            <button onClick={onExit} className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <iconify-icon icon="solar:pen-new-square-linear" width="18"></iconify-icon>
              </div>
              <span className={`font-semibold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>PaperPilot</span>
            </button>
          </div>

          <div className="space-y-1 mb-6">
             <label className="flex items-center justify-center gap-2 w-full py-2.5 bg-indigo-600 text-white rounded-xl cursor-pointer hover:bg-indigo-700 transition-all text-xs font-bold uppercase mb-4 shadow-lg shadow-indigo-600/20">
                <iconify-icon icon={isProcessing ? "solar:refresh-linear" : "solar:add-circle-linear"} width="18" className={isProcessing ? "animate-spin" : ""}></iconify-icon>
                <span>{isProcessing ? 'Working...' : 'Import .docx'}</span>
                <input type="file" accept=".docx" className="hidden" onChange={handleFileUpload} disabled={isProcessing} />
            </label>

            <button onClick={() => setActiveFile(null)} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${!activeFile ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:bg-white/5'}`}>
              <iconify-icon icon="solar:home-smile-linear" width="18"></iconify-icon>
              <span className="text-sm font-medium">Writing Desk</span>
            </button>
          </div>

          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 px-3">Recent Papers</div>
          <div className="space-y-1">
            {files.map(file => (
              <button 
                key={file.id}
                onClick={() => setActiveFile(file)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all text-left group ${activeFile?.id === file.id ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              >
                <iconify-icon icon="solar:file-text-linear" width="18"></iconify-icon>
                <span className="truncate flex-1 font-medium">{file.name}</span>
                <button onClick={(e) => { e.stopPropagation(); documentsStore.removeDocument(file.id); refreshFiles(); if(activeFile?.id === file.id) setActiveFile(null); }} className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all">
                  <iconify-icon icon="solar:trash-bin-trash-linear"></iconify-icon>
                </button>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden min-w-0">
        {isProcessing || isMagicLoading ? (
          <div className="absolute inset-0 bg-[#020412]/80 backdrop-blur-md z-[100] flex items-center justify-center transition-all animate-fade">
            <Spinner3D />
          </div>
        ) : null}

        <header className={`dashboard-header h-14 border-b flex items-center justify-between px-8 shrink-0 backdrop-blur-sm z-30 transition-colors ${theme === 'dark' ? 'border-white/5 bg-[#020412]/50' : 'border-slate-200 bg-white/50 shadow-sm'}`}>
            <div className="flex items-center gap-4 truncate">
                <h1 className="font-bold truncate max-w-[300px]">{activeFile ? activeFile.name : 'Writing Desk'}</h1>
                {activeFile && (
                  <div className="flex items-center gap-3 ml-2 shrink-0">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 font-bold tracking-tight uppercase">A4 Manuscript</span>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                      <iconify-icon icon={saveStatus === 'saving' ? "solar:refresh-linear" : "solar:check-circle-linear"} className={saveStatus === 'saving' ? "animate-spin text-indigo-500" : "text-emerald-500"}></iconify-icon>
                      <span>{saveStatus === 'saving' ? 'Saving...' : `Last saved ${lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}</span>
                    </div>
                  </div>
                )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
                <button onClick={onToggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors" title="Toggle Theme">
                  <iconify-icon icon={theme === 'dark' ? 'solar:sun-linear' : 'solar:moon-linear'} width="20"></iconify-icon>
                </button>
                {activeFile && (
                  <>
                    <button 
                      onClick={() => setIsPanelOpen(!isPanelOpen)} 
                      className={`p-2 rounded-lg transition-all ${isPanelOpen ? 'bg-indigo-500/10 text-indigo-500' : 'hover:bg-slate-100 dark:hover:bg-white/5'}`}
                      title="Toggle AI Sidepanel"
                    >
                      <iconify-icon icon="solar:stars-minimalistic-bold" width="20"></iconify-icon>
                    </button>
                    <button onClick={() => window.print()} className="bg-white text-slate-900 px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors flex items-center gap-2 shadow-sm ml-1">
                      <iconify-icon icon="solar:printer-minimalistic-linear"></iconify-icon>
                      Export PDF
                    </button>
                  </>
                )}
            </div>
        </header>

        {error && (
          <div className="bg-red-500/10 border-b border-red-500/20 p-2 text-center text-xs text-red-400 animate-fade z-20">
            <iconify-icon icon="solar:danger-triangle-bold" className="mr-2"></iconify-icon>
            {error}
            <button onClick={() => setError(null)} className="ml-4 underline">Dismiss</button>
          </div>
        )}

        <div className="flex-1 flex overflow-hidden min-w-0">
          {activeFile ? (
            <>
              <div className="flex-1 relative flex flex-col overflow-hidden editor-workspace-container min-w-0">
                <div className="w-full max-w-[210mm] mx-auto pt-6 px-4 shrink-0 z-20">
                  <form onSubmit={handleMagicEdit} className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-full pl-6 pr-2 py-2 shadow-xl">
                      <iconify-icon icon="solar:magic-stick-3-bold" className="text-indigo-500 mr-3" width="20"></iconify-icon>
                      <input 
                        type="text"
                        value={magicCommand}
                        onChange={(e) => setMagicCommand(e.target.value)}
                        placeholder="Magic Editor: 'Convert results to a table' or 'Fix citations'..."
                        className="bg-transparent border-none outline-none flex-1 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-500"
                      />
                      <button 
                        type="submit"
                        disabled={!magicCommand.trim() || isMagicLoading}
                        className="bg-indigo-600 text-white px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-50"
                      >
                        Apply
                      </button>
                    </div>
                  </form>
                </div>

                <div className="flex-1 overflow-y-auto custom-scroll editor-workspace">
                  <Editor 
                    content={activeFile.content} 
                    onChange={handleContentUpdate}
                    onUndo={undo}
                    onRedo={redo}
                    canUndo={past.length > 0}
                    canRedo={future.length > 0}
                  />
                </div>
              </div>
              
              {isPanelOpen && (
                <GeminiPanel theme={theme} onAppendToDoc={handleAppendContent} onClose={() => setIsPanelOpen(false)} />
              )}
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center animate-fade bg-slate-50 dark:bg-[#020412]">
              <div className="max-w-3xl w-full">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-3xl flex items-center justify-center mb-8 border border-indigo-500/20 mx-auto">
                  <iconify-icon icon="solar:stars-minimalistic-bold" width="32" className="text-indigo-500"></iconify-icon>
                </div>
                <h2 className="text-3xl font-bold mb-4 tracking-tight">Draft with AI Brain</h2>
                <p className="text-slate-500 mb-12 text-lg">Input your research topic and let our agent structure your first manuscript draft.</p>
                
                <form onSubmit={handleStartWithAI} className="relative mb-12 group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/50 via-cyan-400/50 to-indigo-500/50 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <div className="relative flex flex-col p-2 bg-white dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[2rem] shadow-2xl">
                    <textarea
                      value={initialDraftPrompt}
                      onChange={(e) => setInitialDraftPrompt(e.target.value)}
                      placeholder="e.g. 'Draft a literature review on the impact of microplastics on marine ecosystems...'"
                      className="w-full bg-transparent border-none outline-none p-6 text-lg text-slate-700 dark:text-slate-200 placeholder:text-slate-500 min-h-[120px] resize-none"
                    />
                    <div className="flex justify-between items-center px-4 pb-4">
                      <div className="flex gap-2">
                         <iconify-icon icon="solar:shield-check-bold" className="text-emerald-500" width="16"></iconify-icon>
                         <span className="text-[10px] font-bold uppercase text-slate-500">Academic Integrity Enabled</span>
                      </div>
                      <button 
                        type="submit"
                        disabled={!initialDraftPrompt.trim() || isProcessing}
                        className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20"
                      >
                        Generate Draft
                      </button>
                    </div>
                  </div>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button onClick={() => handleStartWithAI(undefined, "Write a formal abstract for a study on CRISPR efficiency in agriculture")} className="p-4 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 hover:bg-indigo-500/5 transition-all text-left group">
                    <span className="text-[10px] font-bold text-indigo-500 uppercase block mb-1">Suggested</span>
                    <span className="text-xs text-slate-500 group-hover:text-indigo-500 transition-colors">Draft Abstract</span>
                  </button>
                  <button onClick={() => handleStartWithAI(undefined, "Draft a detailed Methodology section for a qualitative psychology study")} className="p-4 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 hover:bg-indigo-500/5 transition-all text-left group">
                    <span className="text-[10px] font-bold text-indigo-500 uppercase block mb-1">Suggested</span>
                    <span className="text-xs text-slate-500 group-hover:text-indigo-500 transition-colors">Draft Methodology</span>
                  </button>
                  <div className="p-4 rounded-2xl border border-dashed border-slate-200 dark:border-white/10 flex flex-col items-center justify-center relative cursor-pointer hover:bg-slate-100 dark:hover:bg-white/5 transition-all bg-white dark:bg-transparent">
                    <iconify-icon icon="solar:file-send-linear" className="text-slate-400 mb-1"></iconify-icon>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Or Import .docx</span>
                    <input type="file" accept=".docx" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
