import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Code, UserCheck, Folder, BookOpen, Map, FileText, ChevronRight
} from 'lucide-react';

const ProgressBar = ({ label, value, max, colorClass, icon: Icon }) => {
  const percentage = Math.min(100, Math.round((value / max) * 100));
  
  return (
    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-slate-500" />
          <span className="text-sm font-bold text-slate-700">{label}</span>
        </div>
        <span className="text-sm font-bold text-slate-900">{value} / {max}</span>
      </div>
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: `${percentage}%` }} 
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full ${colorClass}`}
        />
      </div>
      <p className="text-right text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-wider">{percentage}% Complete</p>
    </div>
  );
};

const ProgressTracker = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Progress Tracker</h1>
          <p className="text-slate-500 mt-1">Deep analytics on your preparation journey.</p>
        </div>
        <div className="bg-slate-100 p-1 rounded-xl flex text-sm font-bold">
          <button className="px-4 py-1.5 bg-white shadow-sm rounded-lg text-slate-900">Weekly</button>
          <button className="px-4 py-1.5 text-slate-500 hover:text-slate-900 rounded-lg">Monthly</button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Core Metrics */}
        <section className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Core Metrics
          </h2>
          <div className="space-y-4">
            <ProgressBar label="DSA Problems Solved" value={145} max={300} icon={Code} colorClass="bg-primary" />
            <ProgressBar label="Mock Interviews" value={4} max={10} icon={UserCheck} colorClass="bg-secondary" />
            <ProgressBar label="Projects Completed" value={3} max={5} icon={Folder} colorClass="bg-accent" />
          </div>
        </section>

        {/* Learning Journey */}
        <section className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-500" /> Learning Journey
          </h2>
          <div className="space-y-4">
            <ProgressBar label="Roadmaps Progress" value={2} max={3} icon={Map} colorClass="bg-emerald-500" />
            <ProgressBar label="Resources Completed" value={45} max={100} icon={BookOpen} colorClass="bg-blue-500" />
            <ProgressBar label="Resume Updates" value={1} max={3} icon={FileText} colorClass="bg-fuchsia-500" />
          </div>
        </section>
      </div>

      {/* Analytics Chart Placeholder */}
      <section className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/20 to-secondary/20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold">Activity Heatmap</h2>
            <p className="text-slate-400 mt-1 text-sm">Your learning consistency over time.</p>
          </div>
          <p className="text-3xl font-black text-emerald-400">14 Day Streak! 🔥</p>
        </div>
        
        <div className="relative z-10 h-48 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center backdrop-blur-sm">
          <p className="text-slate-400 font-bold tracking-widest uppercase">Analytics Chart Rendering...</p>
        </div>
      </section>
    </div>
  );
};

export default ProgressTracker;
