import React from 'react';
import { BookOpen, CheckCircle, Code, Clock, BrainCircuit, Play, Target } from 'lucide-react';

export const DailyTaskCard = ({ dayData, onToggleTask }) => {
  
  const getIconForType = (type) => {
    switch (type) {
      case 'theory': return <BookOpen className="w-4 h-4 text-blue-500" />;
      case 'practice': return <Code className="w-4 h-4 text-emerald-500" />;
      case 'revision': return <BrainCircuit className="w-4 h-4 text-purple-500" />;
      case 'test': return <Target className="w-4 h-4 text-red-500" />;
      default: return <Play className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors shadow-sm">
      <div className="flex justify-between items-start mb-4 border-b border-slate-50 pb-3">
        <div>
          <h4 className="font-extrabold text-slate-800 text-lg">{dayData.day}</h4>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mt-0.5">Focus: {dayData.focus}</span>
        </div>
        <span className="text-xs font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-lg">{dayData.tasks.length} Tasks</span>
      </div>

      <div className="space-y-3">
        {dayData.tasks.map(task => (
          <label key={task.id} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
            task.completed ? 'bg-emerald-50/50 border-emerald-100' : 'bg-white border-slate-100 hover:border-primary/30 hover:shadow-sm'
          }`}>
            <div className="mt-0.5" onClick={() => onToggleTask(dayData.id, task.id)}>
              {task.completed ? (
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              ) : (
                <div className="w-5 h-5 rounded border-2 border-slate-200 hover:border-primary transition-colors"></div>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {getIconForType(task.type)}
                <span className={`text-[10px] font-bold uppercase tracking-wider ${task.completed ? 'text-emerald-600' : 'text-slate-500'}`}>
                  {task.type}
                </span>
              </div>
              <h5 className={`text-sm font-bold leading-tight ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                {task.title}
              </h5>
              <p className="text-[10px] font-medium text-slate-400 flex items-center gap-1 mt-1.5">
                <Clock className="w-3 h-3" /> {task.duration}
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};
