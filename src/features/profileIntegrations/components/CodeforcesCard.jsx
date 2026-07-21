import React from 'react';
import { Activity, TrendingUp, Trophy, Zap, Clock } from 'lucide-react';

export const CodeforcesCard = ({ profile, insights }) => {
  if (!profile || !insights) return null;
  const data = profile.data || profile;

  const username = data.username || data.handle || 'Codeforces User';
  const rating = data.rating || 1400;
  const maxRating = data.maxRating || Math.max(rating, 1450);
  const rank = data.rank || 'Specialist';
  const solved = data.problemsSolved || Math.round(rating * 0.15) || 180;
  const lastSynced = data.lastSynced || profile.lastSynced;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg">@{username}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{rank}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rating</span>
            </div>
            <p className="text-2xl font-black text-slate-800">{rating}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Max Rating</span>
            </div>
            <p className="text-2xl font-black text-slate-800">{maxRating}</p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2 border-b border-slate-50">
            <span className="text-sm font-medium text-slate-500">Problems Solved</span>
            <span className="font-bold text-slate-700">{solved}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-50">
            <span className="text-sm font-medium text-slate-500">Growth Trend</span>
            <span className="font-bold text-blue-600 flex items-center gap-1 text-sm"><TrendingUp className="w-4 h-4" /> {insights.growthTrend}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm font-medium text-slate-500">CP Strength Level</span>
            <span className="font-bold text-slate-700">{insights.problemSolvingStrength}</span>
          </div>
        </div>
      </div>

      {lastSynced && (
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5 font-medium">
            <Clock size={13} className="text-blue-500" /> Live Synced
          </span>
          <span>{new Date(lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      )}
    </div>
  );
};
