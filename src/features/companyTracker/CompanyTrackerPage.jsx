import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useCompanyTracker } from './hooks/useCompanyTracker';
import { CompanyCard } from './components/CompanyCard';
import { CompanyMetrics } from './components/CompanyMetrics';
import { Loader2 } from 'lucide-react';

export const CompanyTrackerPage = () => {
  const { user, onboarding } = useOutletContext();
  const { companyData, progress, toggleSkillCompletion } = useCompanyTracker(user, onboarding);

  if (!companyData || companyData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
        <p className="font-bold">Analyzing your company readiness...</p>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-800 mb-2">Company Tracker</h1>
        <p className="text-sm text-slate-500 font-medium">Your personalized readiness score for your dream companies.</p>
      </div>

      <CompanyMetrics companyData={companyData} />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {companyData.map((company, index) => (
          <CompanyCard 
            key={index} 
            company={company} 
            progress={progress[company.companyName]} 
            onToggleSkill={toggleSkillCompletion}
          />
        ))}
      </div>
    </div>
  );
};
