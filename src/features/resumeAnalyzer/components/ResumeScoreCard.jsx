import React from 'react';
import { FileCheck, ShieldAlert } from 'lucide-react';

export const ResumeScoreCard = ({ analysis }) => {
  const isGood = analysis.atsScore >= 75;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className={`rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-sm border ${isGood ? 'bg-emerald-900 text-white border-emerald-800' : 'bg-orange-50 border-orange-200'}`}>
        <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none ${isGood ? 'bg-emerald-500/20' : 'bg-orange-500/10'}`} />
        
        <h3 className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${isGood ? 'text-emerald-400' : 'text-orange-500'}`}>
          ATS Match Score
        </h3>
        
        <div className="flex items-end gap-3">
          <span className={`text-6xl font-black tracking-tighter ${isGood ? 'text-white' : 'text-orange-600'}`}>{analysis.atsScore}</span>
          <span className={`text-xl font-bold pb-2 ${isGood ? 'text-emerald-400/50' : 'text-orange-400/50'}`}>/100</span>
        </div>
        
        <p className={`mt-4 text-sm font-medium flex items-center gap-2 ${isGood ? 'text-emerald-100' : 'text-orange-800'}`}>
          {isGood ? <FileCheck className="w-5 h-5 text-emerald-400" /> : <ShieldAlert className="w-5 h-5 text-orange-500" />}
          {isGood ? 'Your resume is highly optimized!' : 'Your resume needs critical improvements.'}
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm flex flex-col justify-center">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Target Profile</h3>
        <p className="text-2xl font-extrabold text-slate-800 mb-2">{analysis.targetRole}</p>
        <p className="text-sm font-medium text-slate-500">Profile Strength: <span className="font-bold text-slate-700">{analysis.profileStrength}%</span></p>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-4">
            <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${analysis.profileStrength}%` }}></div>
        </div>
      </div>
    </div>
  );
};
