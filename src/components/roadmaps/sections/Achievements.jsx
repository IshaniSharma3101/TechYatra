import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../roadmapsData';

const AchievementBadge = ({ achievement, idx }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: idx * 0.1 }}
    whileHover={{ scale: 1.05 }}
    className={`rounded-2xl p-6 text-center shadow-lg ${achievement.unlocked ? 'bg-gradient-to-br from-yellow-100 to-orange-100' : 'bg-slate-100'}`}
  >
    <div className="text-5xl">{achievement.emoji}</div>
    <p className="mt-3 font-bold text-slate-900">{achievement.title}</p>
    <p className="mt-1 text-sm text-slate-600">{achievement.desc}</p>
    {!achievement.unlocked && <p className="mt-3 text-xs text-slate-500">🔒 Locked</p>}
  </motion.div>
);

const Achievements = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold">Badges & Achievements</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {achievements.map((a, idx) => (
          <AchievementBadge key={a.id} achievement={a} idx={idx} />
        ))}
      </div>
    </section>
  );
};

export default Achievements;
