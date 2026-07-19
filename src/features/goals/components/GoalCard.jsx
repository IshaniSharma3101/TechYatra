import React from 'react';
import { Check, Clock, Trash2, X, Play } from 'lucide-react';

export const GoalCard = ({ goal, onStatusChange, onDelete }) => {
  const getStatusColor = () => {
    switch (goal.status) {
      case 'Completed': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'In Progress': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'Skipped': return 'bg-slate-50 border-slate-200 text-slate-500 line-through';
      default: return 'bg-white border-slate-200 text-slate-800 hover:border-primary/40';
    }
  };

  return (
    <div className={`p-4 rounded-xl border transition-all flex flex-col gap-3 shadow-sm ${getStatusColor()}`}>
      <div className="flex justify-between items-start">
        <div className="flex-1 pr-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">{goal.type}</span>
          <h4 className="font-bold text-sm leading-tight">{goal.text}</h4>
        </div>
        <button onClick={() => onDelete(goal.id)} className="text-slate-400 hover:text-red-500 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-slate-100/50">
        <button 
          onClick={() => onStatusChange(goal.id, 'Completed')}
          className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${goal.status === 'Completed' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 hover:bg-emerald-100 hover:text-emerald-600'}`}>
          <Check className="w-4 h-4" />
        </button>
        <button 
          onClick={() => onStatusChange(goal.id, 'In Progress')}
          className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${goal.status === 'In Progress' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-400 hover:bg-blue-100 hover:text-blue-600'}`}>
          <Play className="w-4 h-4" />
        </button>
        <button 
          onClick={() => onStatusChange(goal.id, 'Skipped')}
          className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${goal.status === 'Skipped' ? 'bg-slate-400 text-white' : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600'}`}>
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
