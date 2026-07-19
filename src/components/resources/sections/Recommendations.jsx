import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Star, Clock } from 'lucide-react';
import { recommendations } from '../resourcesData';

const Card = ({ r, index }) => (
  <motion.div whileHover={{ y: -8 }} className="min-w-[20rem] max-w-sm rounded-[2rem] bg-white p-5 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col cursor-pointer transition-all">
    <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center group">
      <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${index % 2 === 0 ? 'from-primary to-secondary' : 'from-accent to-secondary'}`} />
      <div className="relative z-10 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-slate-700 group-hover:scale-110 group-hover:text-primary transition-transform">
        <PlayCircle className="w-6 h-6" />
      </div>
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        <span className="text-xs font-bold text-slate-700">{r.rating}</span>
      </div>
    </div>
    
    <div className="mt-5 flex-1">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md">
          {r.difficulty}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
          <Clock className="w-3.5 h-3.5" /> {r.duration}
        </span>
      </div>
      <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1">{r.name}</h3>
      <p className="text-sm font-medium text-slate-500">By {r.author}</p>
    </div>
  </motion.div>
);

const Recommendations = ({ category, path }) => {
  return (
    <section className="mt-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-secondary mb-1">Curated for you</p>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Recommended {category ? `for ${category.name}` : 'Paths'}</h2>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-8 snap-x pt-2 px-2 -mx-2">
        {recommendations.map((r, idx) => (
          <div key={r.id} className="snap-start">
            <Card r={r} index={idx} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recommendations;
