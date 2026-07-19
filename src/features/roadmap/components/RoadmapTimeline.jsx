import React from 'react';
import { Check } from 'lucide-react';

export const RoadmapTimeline = ({ roadmap }) => {
  if (!roadmap) return null;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm overflow-hidden">
      <h3 className="font-bold text-slate-800 mb-8">Roadmap Journey</h3>
      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0 hidden md:block"></div>
        <div className="grid grid-cols-1 md:grid-cols-auto-fit min-[768px]:flex min-[768px]:justify-between gap-8 md:gap-4 relative z-10">
          {roadmap.phases.map((phase, i) => (
            <div key={phase.id} className="flex flex-col items-center text-center relative flex-1">
              <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center mb-4 mx-auto bg-white transition-colors ${
                phase.status === 'Completed' ? 'border-emerald-500 text-emerald-500' : 
                phase.status === 'In Progress' ? 'border-blue-500 text-blue-500 shadow-md shadow-blue-500/20' : 
                'border-slate-200 text-slate-300'
              }`}>
                {phase.status === 'Completed' ? <Check className="w-5 h-5" /> : <span className="font-bold">{i+1}</span>}
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{phase.duration}</p>
              <h4 className="font-bold text-slate-700 text-xs leading-tight max-w-[120px]">{phase.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
