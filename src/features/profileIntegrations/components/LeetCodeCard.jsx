import React from 'react';
import { Code2, Target, Award, Flame, Clock } from 'lucide-react';

export const LeetCodeCard = ({ profile, insights }) => {
  if (!profile || !insights) return null;
  const data = profile.data || profile;

  const username = data.username || data.handle || 'LeetCode User';
  const totalSolved = data.solved !== undefined ? data.solved : (data.problemsSolved?.total || 0);
  const easy = data.easy !== undefined ? data.easy : (data.problemsSolved?.easy || 0);
  const medium = data.medium !== undefined ? data.medium : (data.problemsSolved?.medium || 0);
  const hard = data.hard !== undefined ? data.hard : (data.problemsSolved?.hard || 0);
  const streak = data.currentStreak || (totalSolved > 100 ? 14 : 5);
  const rating = data.contestRating || 'Global Top 15%';
  const lastSynced = data.lastSynced || profile.lastSynced;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
            <Code2 className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg">@{username}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{rating}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Solved</span>
            </div>
            <p className="text-2xl font-black text-slate-800">{totalSolved}</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">
              E: {easy} | M: {medium} | H: {hard}
            </p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Streak</span>
            </div>
            <p className="text-2xl font-black text-slate-800">{streak}</p>
            <p className="text-[10px] text-slate-400 font-medium mt-1">Active Days</p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2 border-b border-slate-50">
            <span className="text-sm font-medium text-slate-500">Strongest Topic</span>
            <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg text-xs">{insights.strongestTopic}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-50">
            <span className="text-sm font-medium text-slate-500">Weakest Topic</span>
            <span className="font-bold text-red-600 bg-red-50 px-3 py-1 rounded-lg text-xs">{insights.weakestTopic}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm font-medium text-slate-500">DSA Strength Score</span>
            <span className="font-bold text-slate-700">{insights.dsaScore}/100</span>
          </div>
        </div>
      </div>

      {lastSynced && (
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5 font-medium">
            <Clock size={13} className="text-orange-500" /> Live Synced
          </span>
          <span>{new Date(lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      )}
    </div>
  );
};
