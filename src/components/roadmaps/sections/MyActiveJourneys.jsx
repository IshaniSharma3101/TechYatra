import React from 'react';
import { motion } from 'framer-motion';
import { activeJourneys } from '../roadmapsData';

const JourneyCard = ({ j, onClick }) => (
  <motion.div whileHover={{ y: -4 }} className="rounded-2xl border border-slate-100 bg-white p-6 shadow">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-xl font-bold">{j.title}</h3>
        <p className="mt-1 text-sm text-slate-500">Next: {j.nextTopic}</p>
      </div>
      <div className="text-right">
        <p className="text-3xl font-bold text-purple-600">{j.progress}%</p>
        <p className="text-xs text-slate-500">{j.topicsCompleted}/{j.topicsTotal} topics</p>
      </div>
    </div>
    <div className="mt-4 h-3 rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500" style={{ width: `${j.progress}%` }} />
    </div>
    <button onClick={() => onClick(j.id)} className="mt-4 w-full rounded-lg bg-purple-50 py-2 text-purple-700 hover:bg-purple-100">Continue Journey →</button>
  </motion.div>
);

const MyActiveJourneys = ({ onContinue = () => {} }) => {
  return (
    <section>
      <h2 className="text-2xl font-bold">My Active Journeys</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {activeJourneys.map((j) => (
          <JourneyCard key={j.id} j={j} onClick={onContinue} />
        ))}
      </div>
    </section>
  );
};

export default MyActiveJourneys;
