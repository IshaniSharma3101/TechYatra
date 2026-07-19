import React from 'react';
import { Target } from 'lucide-react';

export const RoadmapProgress = ({ roadmap }) => {
  if (!roadmap) return null;

  const totalPhases = roadmap.phases.length;
  const completedPhases = roadmap.phases.filter(p => p.status === 'Completed').length;
  const percentage = totalPhases === 0 ? 0 : Math.round((completedPhases / totalPhases) * 100);

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-lg flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="relative z-10 flex items-center justify-between mb-6">
        <h3 className="font-extrabold text-lg flex items-center gap-2"><Target className="w-5 h-5 text-emerald-400" /> Roadmap Progress</h3>
        <span className="text-3xl font-extrabold text-emerald-400">{percentage}%</span>
      </div>
      
      <div className="relative z-10 space-y-4">
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            <span>Overall Completion</span>
            <span>{completedPhases} / {totalPhases} Phases</span>
          </div>
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};
