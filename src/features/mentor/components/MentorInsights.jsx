import React from 'react';
import { Target, TrendingUp, AlertCircle, Zap } from 'lucide-react';

export const MentorInsights = ({ context }) => {
  if (!context) return null;

  const role = context.onboarding.careerGoals[0] || 'Software Engineer';
  const readiness = context.activeData.companyTracker?.overallReadiness || 0;
  const weakness = context.onboarding.weakness || 'DSA';

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-xl mb-6">
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="relative z-10 mb-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Target Profile</h3>
        <p className="text-xl font-extrabold">{role}</p>
      </div>

      <div className="space-y-6 relative z-10">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Target className="w-3 h-3" /> Readiness</span>
            <span className="font-bold text-emerald-400">{readiness}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${readiness}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
            <AlertCircle className="w-5 h-5 text-red-400 mb-2" />
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Top Weakness</h4>
            <p className="font-bold text-sm text-slate-200">{weakness}</p>
          </div>
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
            <Zap className="w-5 h-5 text-yellow-400 mb-2" />
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Daily Target</h4>
            <p className="font-bold text-sm text-slate-200">{context.onboarding.studyHours || '2-4 hours'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
