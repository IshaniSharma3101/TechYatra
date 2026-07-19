import React from 'react';
import { Building2, TrendingUp, AlertTriangle } from 'lucide-react';

export const CompanyMetrics = ({ companyData }) => {
  if (!companyData || companyData.length === 0) return null;

  const averageReadiness = Math.round(
    companyData.reduce((acc, curr) => acc + curr.readinessScore, 0) / companyData.length
  );

  const allMissingSkills = [...new Set(companyData.flatMap(c => c.missingSkills))];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="relative z-10 flex items-center gap-4 mb-4">
           <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
             <TrendingUp className="text-emerald-400 w-6 h-6" />
           </div>
           <div>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Avg Readiness</h3>
             <p className="text-3xl font-extrabold text-emerald-400">{averageReadiness}%</p>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm flex items-center gap-4">
         <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
           <Building2 className="text-blue-500 w-6 h-6" />
         </div>
         <div>
           <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Companies</h3>
           <p className="text-2xl font-extrabold text-slate-800">{companyData.length}</p>
         </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm flex items-center gap-4">
         <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
           <AlertTriangle className="text-red-500 w-6 h-6" />
         </div>
         <div>
           <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Common Skill Gaps</h3>
           <p className="text-2xl font-extrabold text-slate-800">{allMissingSkills.length}</p>
         </div>
      </div>
    </div>
  );
};
