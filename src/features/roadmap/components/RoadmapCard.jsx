import React from 'react';
import { Map, Clock, Target } from 'lucide-react';

export const RoadmapCard = ({ roadmap }) => {
  if (!roadmap) return null;

  return (
    <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
          <Map className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Target Role</h3>
          <p className="text-xl font-extrabold text-slate-800">{roadmap.roleTarget}</p>
        </div>
      </div>
      
      <div className="flex gap-6">
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><Target className="w-3 h-3"/> Target Company</h3>
          <p className="text-base font-bold text-slate-700">{roadmap.companyTarget}</p>
        </div>
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><Clock className="w-3 h-3"/> Estimated Duration</h3>
          <p className="text-base font-bold text-slate-700">{roadmap.totalDuration}</p>
        </div>
      </div>
    </div>
  );
};
