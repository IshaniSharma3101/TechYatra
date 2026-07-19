import React from 'react';
import { Search } from 'lucide-react';

export const KeywordAnalysis = ({ missingSkills }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm h-full">
      <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Search className="w-5 h-5 text-red-500" /> Missing Keywords
      </h3>
      
      {missingSkills.length === 0 ? (
        <div className="bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm font-medium">
          Great job! No major keywords missing for your target role.
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500 mb-4">Your resume is missing the following high-value ATS keywords for your target role:</p>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, i) => (
              <span key={i} className="bg-red-50 border border-red-100 text-red-600 text-xs font-bold px-3 py-1.5 rounded-lg">
                {skill}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
