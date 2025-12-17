
import React, { useRef, useEffect } from 'react';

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

interface EditorProps {
  content: string;
  onChange: (content: string) => void;
  onUndo?: () => void;
  onRedo?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
}

const Editor: React.FC<EditorProps> = ({ content, onChange, onUndo, onRedo, canUndo, canRedo }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  // Sync content with the editor ref when content changes from outside
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content;
    }
  }, [content]);

  // Handle user input and propagate changes to the parent
  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  // Helper for document exec commands
  const exec = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Floating Toolbar - Scholar-style Precision */}
      <div className="editor-toolbar sticky top-8 z-40 flex items-center gap-1 p-1 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/10 rounded-full shadow-2xl mb-12 backdrop-blur-md ring-1 ring-black/5 animate-fade">
        <div className="flex px-1 gap-1">
          {/* Undo/Redo Group */}
          <button 
            onClick={onUndo} 
            disabled={!canUndo}
            className={`p-2.5 rounded-full transition-colors ${canUndo ? 'hover:bg-indigo-500/10 text-slate-800 dark:text-slate-100' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'}`} 
            title="Undo"
          >
            <iconify-icon icon="solar:undo-left-round-linear" width="18"></iconify-icon>
          </button>
          <button 
            onClick={onRedo} 
            disabled={!canRedo}
            className={`p-2.5 rounded-full transition-colors ${canRedo ? 'hover:bg-indigo-500/10 text-slate-800 dark:text-slate-100' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'}`} 
            title="Redo"
          >
            <iconify-icon icon="solar:undo-right-round-linear" width="18"></iconify-icon>
          </button>
          
          <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-1 self-center"></div>

          <button onClick={() => exec('bold')} className="p-2.5 hover:bg-indigo-500/10 rounded-full text-slate-800 dark:text-slate-100 transition-colors" title="Bold">
            <iconify-icon icon="solar:text-bold-linear" width="18"></iconify-icon>
          </button>
          <button onClick={() => exec('italic')} className="p-2.5 hover:bg-indigo-500/10 rounded-full text-slate-800 dark:text-slate-100 transition-colors" title="Italic">
            <iconify-icon icon="solar:text-italic-linear" width="18"></iconify-icon>
          </button>
          <button onClick={() => exec('underline')} className="p-2.5 hover:bg-indigo-500/10 rounded-full text-slate-800 dark:text-slate-100 transition-colors" title="Underline">
            <iconify-icon icon="solar:text-underline-linear" width="18"></iconify-icon>
          </button>
          
          <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-1 self-center"></div>
          
          <button onClick={() => exec('insertUnorderedList')} className="p-2.5 hover:bg-indigo-500/10 rounded-full text-slate-800 dark:text-slate-100 transition-colors" title="Bullet List">
            <iconify-icon icon="solar:list-ul-linear" width="18"></iconify-icon>
          </button>
          <button onClick={() => exec('insertOrderedList')} className="p-2.5 hover:bg-indigo-500/10 rounded-full text-slate-800 dark:text-slate-100 transition-colors" title="Numbered List">
            <iconify-icon icon="solar:list-ol-linear" width="18"></iconify-icon>
          </button>
        </div>
      </div>

      {/* Main Editing Surface - Using paper-editor class for infinite A4 logic */}
      <div 
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        spellCheck="false"
        className="paper-editor focus:outline-none mb-20 animate-fade"
      />
    </div>
  );
};

export default Editor;
