import React from 'react';
import { motion } from 'framer-motion';
import { roadmapTopics } from '../roadmapsData';

const getNodeColor = (status) => {
  if (status === 'completed') return 'bg-emerald-500 shadow-lg shadow-emerald-500/40';
  if (status === 'in-progress') return 'bg-purple-600 shadow-lg shadow-purple-600/40';
  return 'bg-slate-300';
};

const getNodeBorder = (status) => {
  if (status === 'completed') return 'ring-4 ring-emerald-200';
  if (status === 'in-progress') return 'ring-4 ring-purple-200';
  return 'ring-4 ring-slate-200';
};

const TopicNode = ({ topic, onClick }) => (
  <motion.div whileHover={{ scale: 1.1 }} onClick={() => onClick(topic)} className="flex flex-col items-center gap-4">
    <div className={`h-16 w-16 rounded-full ${getNodeColor(topic.status)} ${getNodeBorder(topic.status)} flex items-center justify-center cursor-pointer shadow-xl transition`}>
      <p className="text-center text-xs font-bold text-white px-2">{topic.name}</p>
    </div>
  </motion.div>
);

const JourneyView = ({ roadmapId, onSelectTopic = () => {} }) => {
  const topics = roadmapTopics[roadmapId] || [];
  const completed = topics.filter((t) => t.status === 'completed').length;
  const inProgress = topics.filter((t) => t.status === 'in-progress').length;

  return (
    <section>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Your Learning Journey</h2>
          <p className="mt-2 text-sm text-slate-600">{completed} completed • {inProgress} in progress • {topics.length - completed - inProgress} locked</p>
        </div>
        <div className="flex gap-6 text-sm">
          <div className="flex items-center gap-2"><div className="h-4 w-4 rounded-full bg-emerald-500" /><span>Completed</span></div>
          <div className="flex items-center gap-2"><div className="h-4 w-4 rounded-full bg-purple-600" /><span>In Progress</span></div>
          <div className="flex items-center gap-2"><div className="h-4 w-4 rounded-full bg-slate-300" /><span>Locked</span></div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-8 shadow">
        <div className="flex flex-col items-center gap-6">
          {topics.map((topic, idx) => (
            <div key={topic.id} className="flex flex-col items-center gap-6 w-full">
              <TopicNode topic={topic} onClick={onSelectTopic} />
              {idx < topics.length - 1 && (
                <div className="h-12 w-1 bg-gradient-to-b from-purple-200 to-slate-100" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneyView;
