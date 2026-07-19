import React from 'react';
import { ResumeScoreCard } from './ResumeScoreCard';
import { KeywordAnalysis } from './KeywordAnalysis';
import { ImprovementSuggestions } from './ImprovementSuggestions';

export const ResumeInsights = ({ analysis }) => {
  if (!analysis) return null;

  return (
    <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <ResumeScoreCard analysis={analysis} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <KeywordAnalysis missingSkills={analysis.missingSkills} />
        <ImprovementSuggestions suggestions={analysis.suggestions} />
      </div>
    </div>
  );
};
