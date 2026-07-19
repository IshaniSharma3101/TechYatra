import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target, Flame } from 'lucide-react';
import { analytics } from '../roadmapsData';

const StatCard = ({ icon: Icon, label, value, subtext, gradient }) => (
  <motion.div whileHover={{ y: -4 }} className={`rounded-2xl bg-gradient-to-br ${gradient} p-6 text-white shadow-lg`}>
    <Icon className="h-8 w-8" />
    <p className="mt-3 text-sm text-white/80">{label}</p>
    <p className="mt-2 text-3xl font-bold">{value}</p>
    {subtext && <p className="mt-1 text-sm text-white/70">{subtext}</p>}
  </motion.div>
);

const Analytics = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold">Your Progress</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard icon={Target} label="Topics Completed" value={analytics.topicsCompleted} gradient="from-purple-600 to-pink-500" />
        <StatCard icon={TrendingUp} label="Topics Remaining" value={analytics.topicsRemaining} gradient="from-blue-600 to-cyan-500" />
        <StatCard icon={Zap} label="XP Earned" value={analytics.xpEarned} gradient="from-orange-400 to-rose-400" />
        <StatCard icon={Flame} label="Current Streak" value={`${analytics.currentStreak}d`} gradient="from-red-500 to-pink-500" />
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow">
          <p className="text-sm text-slate-600">Completion</p>
          <p className="mt-3 text-3xl font-bold text-purple-600">{analytics.completionPercentage}%</p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500" style={{ width: `${analytics.completionPercentage}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
