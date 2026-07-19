import React from 'react';
import { Briefcase, Building } from 'lucide-react';

export const CareerSummaryCard = ({ context }) => {
  if (!context) return null;

  const role = context.onboarding.careerGoals[0] || 'Software Engineer';
  const companies = context.onboarding.dreamCompanies || [];

  return (
    <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm mb-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
          <Briefcase className="w-6 h-6 text-blue-500" />
        </div>
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Targeting</h3>
          <p className="text-sm font-extrabold text-slate-800">{role}</p>
        </div>
      </div>
      
      {companies.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-50">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1">
            <Building className="w-3 h-3" /> Dream Companies
          </h3>
          <div className="flex flex-wrap gap-2">
            {companies.map(company => (
              <span key={company} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg border border-slate-100">
                {company}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
