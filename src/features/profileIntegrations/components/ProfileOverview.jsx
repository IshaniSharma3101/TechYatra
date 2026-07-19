import React from 'react';
import { Sparkles, Trophy, BrainCircuit, Activity } from 'lucide-react';

export const ProfileOverview = ({ intelligence }) => {
  if (!intelligence) return null;

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-xl mb-8">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="relative z-10">
        <h2 className="text-xl font-extrabold flex items-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-yellow-400" /> Unified Profile Intelligence
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><Activity className="w-3 h-3" /> Coding Activity</p>
            <p className="text-3xl font-black text-white">{intelligence.codingActivityScore}<span className="text-lg text-slate-500">/100</span></p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><Trophy className="w-3 h-3" /> Project Strength</p>
            <p className="text-3xl font-black text-white">{intelligence.projectStrengthScore}<span className="text-lg text-slate-500">/100</span></p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><BrainCircuit className="w-3 h-3" /> DSA Strength</p>
            <p className="text-3xl font-black text-white">{intelligence.dsaStrengthScore}<span className="text-lg text-slate-500">/100</span></p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Placement Boost</p>
            <div className="flex items-center gap-2">
              <div className="h-8 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-300 transition-all duration-1000" style={{ width: `${intelligence.placementReadinessBoost}%` }} />
              </div>
              <span className="font-bold text-emerald-400 text-sm">+{intelligence.placementReadinessBoost}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
