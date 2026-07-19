import React from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, BookOpen, Star, Layers } from 'lucide-react';

const Hero = ({ stats = [], onSearch = () => {} }) => {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 p-10 lg:p-16 shadow-2xl shadow-primary/5">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between relative z-10">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wide uppercase mb-6">
            <BookOpen className="w-4 h-4" /> Resources Hub
          </p>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            Master your skills with<br/>
            <span className="text-gradient">Premium Resources.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
            AI-powered recommendations, premium collections, and guided learning paths tailored for engineering students.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row w-full items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                onKeyDown={(e) => e.key === 'Enter' && onSearch(e.target.value)} 
                placeholder="Search topics, DSA, System Design..." 
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-14 pr-5 py-4 text-slate-900 font-medium shadow-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
              />
            </div>
            <button className="w-full sm:w-auto rounded-2xl bg-primary px-8 py-4 font-bold text-white shadow-lg shadow-primary/30 transition hover:brightness-110">
              Explore
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            {stats.map((s, idx) => (
              <div key={s.label} className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
                <div className={`p-2 rounded-xl ${idx === 0 ? 'bg-primary/10 text-primary' : idx === 1 ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
                  {idx === 0 ? <Layers className="w-5 h-5"/> : idx === 1 ? <Compass className="w-5 h-5"/> : <Star className="w-5 h-5"/>}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg leading-tight">{s.value}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="hidden lg:flex flex-none items-center justify-center relative">
          <div className="absolute w-72 h-72 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-pulse" />
          <div className="w-64 h-64 bg-white rounded-[2rem] shadow-2xl shadow-primary/20 flex flex-col items-center justify-center border border-slate-100 relative z-10 floating-card p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 mb-6 text-white">
              <BookOpen className="w-10 h-10" />
            </div>
            <p className="text-xl font-extrabold text-slate-900">100+ Topics</p>
            <p className="text-sm font-medium text-slate-500 mt-2">Curated for excellence</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
