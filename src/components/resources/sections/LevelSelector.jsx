import React from 'react';
import { motion } from 'framer-motion';
import { paths } from '../resourcesData';

const LevelCard = ({ p, onSelect }) => (
  <motion.div whileHover={{ y: -6 }} onClick={() => onSelect(p)} className="cursor-pointer rounded-2xl border border-slate-100 bg-white p-6 shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-lg font-semibold">{p.title}</p>
        <p className="mt-1 text-sm text-slate-500">{p.duration} • {p.resources} resources</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-slate-500">Difficulty</p>
        <p className="mt-1 font-semibold text-slate-900">{p.difficulty}</p>
      </div>
    </div>
    <div className="mt-4 h-3 w-full rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${p.completion}%` }} />
    </div>
  </motion.div>
);

const LevelSelector = ({ selectedCategory, onSelectPath = () => {} }) => {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Select your level — {selectedCategory?.name || 'Category'}</h2>
        <p className="text-sm text-slate-500">Choose a learning path</p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {paths.map((p) => (
          <LevelCard key={p.id} p={p} onSelect={onSelectPath} />
        ))}
      </div>
    </section>
  );
};

export default LevelSelector;
