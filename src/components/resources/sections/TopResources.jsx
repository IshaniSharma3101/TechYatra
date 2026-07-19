import React from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Play } from 'lucide-react';
import { topResources } from '../resourcesData';

const Card = ({ r }) => (
  <motion.div whileHover={{ y: -6 }} className="relative w-full max-w-md rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-lg font-semibold">{r.name}</p>
        <p className="mt-1 text-sm text-slate-500">{r.author} • {r.platform}</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-slate-500">{r.duration}</p>
        <p className="mt-2 font-semibold text-slate-900">{r.difficulty}</p>
      </div>
    </div>

    <div className="mt-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">{r.rating}/10</div>
        <div className="text-sm text-slate-500">{r.bestFor}</div>
      </div>
      <div className="flex gap-2">
        <button className="rounded-full bg-slate-50 border border-slate-100 p-2 shadow-sm hover:bg-slate-100 transition-colors"><Bookmark className="h-4 w-4 text-slate-700"/></button>
        <button className="rounded-full bg-primary p-2 text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105"><Play className="h-4 w-4"/></button>
      </div>
    </div>
  </motion.div>
);

const TopResources = ({ onStart = () => {} }) => {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Top Resources — Beginner & Placement Focused</h2>
        <p className="text-sm text-slate-500">Hand-picked for impact</p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {topResources.map((r) => (
          <Card key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
};

export default TopResources;
