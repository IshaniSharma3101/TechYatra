import React from 'react';
import { Calendar, Target } from 'lucide-react';

export const StudyPlanCard = ({ plan }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between h-full">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
          <Calendar className="w-8 h-8 text-blue-500" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Target Role Schedule</h3>
          <p className="text-xl font-extrabold text-slate-800">{plan.role}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
          <Target className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current Focus Area</h3>
          <p className="text-base font-bold text-slate-700">{plan.focusArea}</p>
        </div>
      </div>
    </div>
  );
};
