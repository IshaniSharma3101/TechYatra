import React from 'react';
import { Github, GitFork, Star, GitCommit } from 'lucide-react';

export const GitHubCard = ({ profile, insights }) => {
  if (!profile?.data || !insights) return null;
  const { data } = profile;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm h-full">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center">
          <Github className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 text-lg">@{data.username}</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{insights.mostUsedLanguage} Expert</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Stars</span>
          </div>
          <p className="text-2xl font-black text-slate-800">{data.totalStars}</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <GitCommit className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Commits</span>
          </div>
          <p className="text-2xl font-black text-slate-800">{data.contributionsLastYear}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-slate-50">
          <span className="text-sm font-medium text-slate-500">Public Repositories</span>
          <span className="font-bold text-slate-700">{data.repositories}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-slate-50">
          <span className="text-sm font-medium text-slate-500">Open Source Activity</span>
          <span className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg text-xs">{data.openSourceActivity}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-sm font-medium text-slate-500">Project Quality</span>
          <span className="font-bold text-slate-700">{insights.projectQuality}/100</span>
        </div>
      </div>
    </div>
  );
};
