import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Bookmark, Play, Video, FileText, ChevronRight } from 'lucide-react';

const ResourceCard = ({ type, title, duration, author, isSaved }) => (
  <motion.div whileHover={{ y: -4 }} className="group flex flex-col justify-between bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-lg transition-all h-full">
    <div>
      <div className="relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 mb-4 overflow-hidden border border-slate-100 flex items-center justify-center">
        <Play className="w-10 h-10 text-white/90 drop-shadow-lg group-hover:scale-110 group-hover:text-primary transition-all duration-300" fill="currentColor" />
        <div className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-sm text-primary">
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </div>
      </div>
      <div className="flex items-center gap-2 mb-2">
        {type === 'Video' ? <Video className="w-4 h-4 text-accent" /> : <FileText className="w-4 h-4 text-blue-500" />}
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{type}</span>
      </div>
      <h3 className="font-bold text-slate-900 leading-snug line-clamp-2">{title}</h3>
    </div>
    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-slate-200" />
        <span className="text-xs font-semibold text-slate-600">{author}</span>
      </div>
      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{duration}</span>
    </div>
  </motion.div>
);

const MyResources = () => {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Resources</h1>
          <p className="text-slate-500 mt-1">Your saved tutorials, guides, and practice materials.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-full">
          <button className="px-5 py-2 rounded-full text-sm font-bold bg-white shadow-sm text-slate-900">Saved</button>
          <button className="px-5 py-2 rounded-full text-sm font-bold text-slate-500 hover:text-slate-900">History</button>
        </div>
      </div>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary fill-current" /> Bookmarked & Saved
          </h2>
          <button className="text-sm font-bold text-primary hover:text-secondary flex items-center">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ResourceCard type="Video" title="Mastering Graph Algorithms in 2 Hours" duration="2h 15m" author="Striver" isSaved={true} />
          <ResourceCard type="Article" title="Amazon Leadership Principles Deep Dive" duration="15m read" author="TechYatra AI" isSaved={true} />
          <ResourceCard type="Video" title="System Design: Rate Limiter" duration="45m" author="Gaurav Sen" isSaved={true} />
          <ResourceCard type="Article" title="Top 50 Operating System Interview Qs" duration="30m read" author="TechYatra" isSaved={true} />
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-accent" /> Recently Viewed
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 opacity-80 hover:opacity-100 transition-opacity">
          <ResourceCard type="Video" title="Dynamic Programming: 1D to 2D" duration="1h 20m" author="Aditya Verma" isSaved={false} />
          <ResourceCard type="Article" title="How to Answer Behavioral Questions" duration="10m read" author="TechYatra" isSaved={false} />
        </div>
      </section>
    </div>
  );
};

export default MyResources;
