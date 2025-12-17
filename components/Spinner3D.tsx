
import React from 'react';

const Spinner3D: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="spinner-3d-container relative">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="absolute inset-0 m-auto w-6 h-6 bg-indigo-500 rounded-full blur-md animate-[pulse-inner_2s_infinite]"></div>
        <div className="absolute inset-0 m-auto w-3 h-3 bg-white rounded-full"></div>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-sm font-bold text-white tracking-[0.3em] uppercase opacity-80">Processing Manuscript</span>
        <span className="text-[10px] text-indigo-400 font-medium animate-pulse mt-1">Applying AI Logic...</span>
      </div>
    </div>
  );
};

export default Spinner3D;
