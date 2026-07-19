import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useResumeAnalyzer } from './hooks/useResumeAnalyzer';
import { ResumeUploader } from './components/ResumeUploader';
import { ResumeInsights } from './components/ResumeInsights';
import { RefreshCw } from 'lucide-react';

export const ResumeAnalyzerPage = () => {
  const { user, onboarding } = useOutletContext();
  const { analysis, isScanning, handleFileUpload, clearAnalysis } = useResumeAnalyzer(user, onboarding);

  return (
    <div className="pb-20 max-w-5xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 mb-2">Resume Analyzer</h1>
          <p className="text-sm text-slate-500 font-medium">Get instant ATS feedback and target role recommendations.</p>
        </div>
        {analysis && (
          <button 
            onClick={clearAnalysis}
            className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-700 transition-colors">
            <RefreshCw className="w-4 h-4" /> Scan Another
          </button>
        )}
      </div>

      {!analysis ? (
        <ResumeUploader onUpload={handleFileUpload} isScanning={isScanning} />
      ) : (
        <ResumeInsights analysis={analysis} />
      )}
    </div>
  );
};
