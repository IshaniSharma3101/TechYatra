import React from 'react';
import { motion } from 'framer-motion';
import { Map, Clock, PlayCircle, CheckCircle2 } from 'lucide-react';

const RoadmapCard = ({ title, progress, currentTopic, estCompletion }) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all">
    <div className="flex items-start justify-between mb-6">
      <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
        <Map className="w-7 h-7" />
      </div>
      <div className="text-right">
        <p className="text-3xl font-extrabold text-slate-900">{progress}%</p>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Completed</p>
      </div>
    </div>
    
    <h3 className="text-2xl font-bold text-slate-900 mb-6">{title}</h3>
    
    <div className="space-y-4 mb-8">
      <div>
        <div className="flex justify-between text-sm font-semibold mb-2">
          <span className="text-slate-700">Overall Progress</span>
          <span className="text-primary">{progress}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: `${progress}%` }} 
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-primary rounded-full"
          />
        </div>
      </div>
    </div>

    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mb-8">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Current Topic</p>
      <div className="flex items-center gap-3">
        <PlayCircle className="w-5 h-5 text-accent" />
        <span className="font-semibold text-slate-800">{currentTopic}</span>
      </div>
    </div>

    <div className="flex items-center justify-between border-t border-slate-100 pt-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
        <Clock className="w-4 h-4" /> Est. {estCompletion}
      </div>
      <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-colors">
        Continue Journey
      </button>
    </div>
  </motion.div>
);

const MyRoadmaps = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Roadmaps</h1>
          <p className="text-slate-500 mt-1">Pick up right where you left off on your learning journey.</p>
        </div>
        <button className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors">
          Browse All Roadmaps
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <RoadmapCard 
          title="Amazon SDE Roadmap" 
          progress={72} 
          currentTopic="Graph Traversal (BFS & DFS)" 
          estCompletion="14 Days"
        />
        <RoadmapCard 
          title="Full Stack Developer Prep" 
          progress={45} 
          currentTopic="React Performance Hooks" 
          estCompletion="30 Days"
        />
        <RoadmapCard 
          title="Placement Ready CS Core" 
          progress={88} 
          currentTopic="OS Memory Management" 
          estCompletion="3 Days"
        />
      </div>
    </div>
  );
};

export default MyRoadmaps;
