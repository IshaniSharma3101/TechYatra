import React from 'react';
import { motion } from 'framer-motion';
import { featuredResources } from '../roadmapsData';

const ResourceCard = ({ r }) => (
  <motion.div whileHover={{ y: -4 }} className="rounded-xl border border-slate-100 bg-white p-4 shadow">
    <div className="flex items-start justify-between">
      <div>
        <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-700">{r.type}</span>
        <p className="mt-3 font-semibold text-slate-900">{r.title}</p>
        <p className="text-sm text-slate-500">{r.platform}</p>
      </div>
    </div>
    <p className="mt-3 text-xs text-slate-600">{r.duration}</p>
  </motion.div>
);

const FeaturedResources = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold">Featured Resources</h2>
      <p className="mt-2 text-slate-600">Best resources for your current topic</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {featuredResources.map((r, i) => (
          <ResourceCard key={i} r={r} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedResources;
