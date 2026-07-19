import React from 'react';
import { Code2, Target, Award, Flame } from 'lucide-react';

export const LeetCodeCard = ({ profile, insights }) => {
  if (!profile?.data || !insights) return null;
  const { data } = profile;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm h-full">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
          <Code2 className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 text-lg">@{data.username}</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{data.contestRating} Rating</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Solved</span>
          </div>
          <p className="text-2xl font-black text-slate-800">{data.problemsSolved.total}</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Streak</span>
          </div>
          <p className="text-2xl font-black text-slate-800">{data.currentStreak}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-slate-50">
          <span className="text-sm font-medium text-slate-500">Strongest Topic</span>
          <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg text-xs">{insights.strongestTopic}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-slate-50">
          <span className="text-sm font-medium text-slate-500">Weakest Topic</span>
          <span className="font-bold text-red-600 bg-red-50 px-3 py-1 rounded-lg text-xs">{insights.weakestTopic}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-sm font-medium text-slate-500">DSA Strength</span>
          <span className="font-bold text-slate-700">{insights.dsaScore}/100</span>
        </div>
      </div>
    </div>
  );
};
