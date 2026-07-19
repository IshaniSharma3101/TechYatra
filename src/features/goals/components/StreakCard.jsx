import React from 'react';
import { Flame } from 'lucide-react';

export const StreakCard = ({ streaks }) => {
  return (
    <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center">
          <Flame className="w-8 h-8 text-orange-500" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800">Current Streak</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Best: {streaks.best} Days</p>
        </div>
      </div>
      <div className="text-right">
        <span className="text-4xl font-extrabold text-orange-500">{streaks.current}</span>
        <span className="text-sm font-bold text-slate-500 ml-1">Days</span>
      </div>
    </div>
  );
};
