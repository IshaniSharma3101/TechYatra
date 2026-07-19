import React from 'react';
import { motion } from 'framer-motion';
import { X, Star, Clock, BookOpen, CheckCircle } from 'lucide-react';
import { topicDetails, featuredResources } from '../roadmapsData';

const TopicDetailsPanel = ({ topic, onClose = () => {} }) => {
  const details = topicDetails.graphs; // Mock topic data
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-start justify-end bg-black/20">
      <motion.div initial={{ x: 400 }} animate={{ x: 0 }} className="h-screen w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <h2 className="text-2xl font-bold">{details.name}</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100"><X className="h-6 w-6" /></button>
        </div>

        <div className="space-y-8 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-purple-50 p-4">
              <p className="text-sm text-slate-600">Importance</p>
              <div className="mt-2 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < details.importance ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} />
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-pink-50 p-4">
              <p className="text-sm text-slate-600">Difficulty</p>
              <div className="mt-2 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < details.difficulty ? 'fill-orange-400 text-orange-400' : 'text-slate-300'}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm text-slate-600"><Clock className="h-4 w-4" /> Estimated Time</p>
              <p className="mt-2 text-lg font-bold">{details.time}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle className="h-4 w-4" /> Status</p>
              <p className="mt-2 text-lg font-bold text-purple-600">{details.status}</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Prerequisites</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {details.prerequisites.map((p) => (
                <div key={p} className="rounded-full bg-purple-50 px-3 py-1 text-sm text-purple-700">{p}</div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Recommended Resources</h3>
            <div className="mt-3 space-y-3">
              {featuredResources.map((r, i) => (
                <div key={i} className="rounded-lg border border-slate-100 p-4 hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{r.title}</p>
                      <p className="text-sm text-slate-500">{r.platform}</p>
                    </div>
                    <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-700">{r.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:brightness-105">Start Learning</button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TopicDetailsPanel;
