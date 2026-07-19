import React from 'react';
import { Award } from 'lucide-react';

export const AchievementCard = ({ achievements }) => {
  return (
    <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-800 flex items-center gap-2"><Award className="text-primary w-5 h-5" /> Achievements</h3>
        <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">{achievements.length} Unlocked</span>
      </div>
      
      {achievements.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
             <Award className="w-8 h-8 text-slate-300" />
          </div>
          <p className="text-sm font-medium text-slate-400">Complete goals to unlock badges!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {achievements.map(a => (
            <div key={a.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
              <span className="text-2xl">{a.icon}</span>
              <div>
                <h4 className="text-xs font-bold text-slate-800 leading-tight">{a.title}</h4>
                <p className="text-[10px] font-medium text-slate-500 mt-0.5">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
