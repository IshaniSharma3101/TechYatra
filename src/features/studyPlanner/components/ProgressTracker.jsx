import React from 'react';
import { Target } from 'lucide-react';

export const ProgressTracker = ({ progress }) => {
  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-lg h-full flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="relative z-10 flex items-center justify-between mb-6">
        <h3 className="font-extrabold text-lg flex items-center gap-2"><Target className="w-5 h-5 text-emerald-400" /> Weekly Completion</h3>
        <span className="text-3xl font-extrabold text-emerald-400">{progress}%</span>
      </div>
      
      <div className="relative z-10">
        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="text-xs text-slate-400 mt-3 font-medium text-center">Complete your daily tasks to maintain your study streak!</p>
      </div>
    </div>
  );
};
