import React from 'react';
import { Target } from 'lucide-react';

export const GoalProgress = ({ goals }) => {
  const total = goals.length;
  const completed = goals.filter(g => g.status === 'Completed').length;
  const inProgress = goals.filter(g => g.status === 'In Progress').length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-lg h-full flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="relative z-10 flex items-center justify-between mb-6">
        <h3 className="font-extrabold text-lg flex items-center gap-2"><Target className="w-5 h-5 text-emerald-400" /> Goal Progress</h3>
        <span className="text-3xl font-extrabold text-emerald-400">{percentage}%</span>
      </div>
      
      <div className="relative z-10 space-y-4">
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            <span>Completion Rate</span>
            <span>{completed} / {total}</span>
          </div>
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">In Progress</p>
            <p className="text-xl font-bold text-blue-400">{inProgress}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Total Goals</p>
            <p className="text-xl font-bold">{total}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
