import React from 'react';
import { Lightbulb, ChevronRight } from 'lucide-react';

export const ImprovementSuggestions = ({ suggestions }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm h-full">
      <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-amber-500" /> Actionable Advice
      </h3>
      
      <div className="space-y-4">
        {suggestions.map((suggestion, i) => (
          <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <ChevronRight className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-sm font-medium text-slate-700 leading-relaxed">{suggestion}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
