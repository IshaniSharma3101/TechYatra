import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../resourcesData';
import { Zap, Database, Cpu, Share2, Box, Globe, Layers, Cpu as Cpu2 } from 'lucide-react';

const iconMap = {
  Zap: Zap,
  Database: Database,
  Cpu: Cpu,
  Share2: Share2,
  Box: Box,
  Globe: Globe,
  Layers: Layers,
};

const Card = ({ c, onClick, selected }) => {
  const Icon = iconMap[c.icon] || Zap;
  return (
    <motion.div whileHover={{ y: -6 }} onClick={() => onClick(c)} className={`cursor-pointer rounded-2xl p-5 shadow-lg text-white ${selected ? 'ring-2 ring-primary/50' : ''}`} style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}>
      <div className={`inline-flex items-center gap-3 rounded-xl px-3 py-2 bg-white/10`}> 
        <Icon className="h-5 w-5" />
        <p className="font-semibold">{c.name}</p>
      </div>
      <p className="mt-3 text-sm text-white/90">{c.desc}</p>
    </motion.div>
  );
};

const CategorySelector = ({ onSelect = () => {}, selected }) => {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">What are you preparing for?</h2>
        <p className="text-sm text-slate-500">Choose a category to personalise recommendations</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((c) => (
          <Card key={c.id} c={c} onClick={() => onSelect(c)} selected={selected?.id === c.id} />
        ))}
      </div>
    </section>
  );
};

export default CategorySelector;
