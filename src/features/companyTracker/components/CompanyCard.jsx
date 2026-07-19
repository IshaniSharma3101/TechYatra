import React from 'react';
import { Target, AlertCircle, BookOpen, CheckCircle, ChevronRight } from 'lucide-react';

export const CompanyCard = ({ company, progress, onToggleSkill }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-500 bg-emerald-50';
    if (score >= 50) return 'text-orange-500 bg-orange-50';
    return 'text-red-500 bg-red-50';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const scoreTheme = getScoreColor(company.readinessScore);
  const scoreBarBg = getScoreBg(company.readinessScore);

  const completedCount = progress?.completedSkills?.length || 0;
  const totalTasks = company.missingSkills.length + company.recommendedTopics.length;
  const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm flex flex-col h-full">
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-extrabold text-slate-800">{company.companyName}</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Difficulty: {company.difficulty}</p>
        </div>
        <div className={`px-4 py-2 rounded-xl flex flex-col items-center justify-center ${scoreTheme}`}>
          <span className="text-2xl font-black leading-none">{company.readinessScore}%</span>
          <span className="text-[8px] font-bold uppercase tracking-widest mt-1 opacity-70">Readiness</span>
        </div>
      </div>

      <div className="space-y-6 flex-grow">
        
        {/* Missing Skills Warning */}
        {company.missingSkills.length > 0 && (
          <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4">
            <h4 className="text-xs font-bold text-red-800 uppercase tracking-widest mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500" /> Critical Gaps
            </h4>
            <div className="space-y-2">
              {company.missingSkills.map((skill, idx) => {
                const skillId = `missing-${idx}`;
                const isChecked = progress?.completedSkills?.includes(skillId);
                return (
                  <label key={idx} className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-colors ${isChecked ? 'bg-red-50 opacity-50' : 'hover:bg-red-50'}`}>
                    <div className="mt-0.5" onClick={() => onToggleSkill(company.companyName, skillId)}>
                      {isChecked ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded border-2 border-red-200"></div>}
                    </div>
                    <span className={`text-sm font-medium ${isChecked ? 'text-slate-500 line-through' : 'text-red-900'}`}>Improve {skill} proficiency</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Recommended Topics */}
        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Key Focus Areas
          </h4>
          <div className="space-y-2">
            {company.recommendedTopics.map((topic, idx) => {
              const skillId = `topic-${idx}`;
              const isChecked = progress?.completedSkills?.includes(skillId);
              return (
                 <label key={idx} className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-colors ${isChecked ? 'bg-slate-50 opacity-50' : 'hover:bg-slate-50'}`}>
                    <div className="mt-0.5" onClick={() => onToggleSkill(company.companyName, skillId)}>
                      {isChecked ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded border-2 border-slate-200"></div>}
                    </div>
                    <span className={`text-sm font-medium ${isChecked ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{topic}</span>
                  </label>
              );
            })}
          </div>
        </div>
        
        {/* Resources */}
        <div>
           <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-500" /> Target Resources
          </h4>
          <div className="flex flex-wrap gap-2">
            {company.resources.map((res, idx) => (
              <span key={idx} className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer hover:bg-blue-100 transition-colors">
                {res} <ChevronRight className="w-3 h-3 opacity-50" />
              </span>
            ))}
          </div>
        </div>

      </div>

      <div className="mt-8 pt-6 border-t border-slate-100">
         <div className="flex justify-between text-xs font-bold mb-2">
            <span className="text-slate-500">Preparation Tasks Completed</span>
            <span className="text-slate-700">{completedCount} / {totalTasks}</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-500 ${scoreBarBg}`} style={{width: `${progressPercentage}%`}}></div>
          </div>
      </div>
    </div>
  );
};
