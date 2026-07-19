import React from 'react';
import { BookOpen, CheckCircle, PlayCircle, Target, ChevronRight } from 'lucide-react';

export const RoadmapPhase = ({ phase, index, onUpdateStatus }) => {
  const getStatusStyles = () => {
    switch (phase.status) {
      case 'Completed': return 'border-emerald-500 bg-emerald-50/30';
      case 'In Progress': return 'border-blue-500 bg-blue-50/30 shadow-md';
      default: return 'border-slate-200 bg-white';
    }
  };

  return (
    <div className={`p-6 md:p-8 rounded-3xl border-2 transition-all relative overflow-hidden ${getStatusStyles()}`}>
      
      {phase.status === 'Completed' && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 flex-shrink-0 rounded-2xl flex items-center justify-center font-extrabold text-lg ${
            phase.status === 'Completed' ? 'bg-emerald-500 text-white' : 
            phase.status === 'In Progress' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
          }`}>
            {phase.status === 'Completed' ? <CheckCircle className="w-6 h-6" /> : index + 1}
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">Phase {index + 1} • {phase.duration} • {phase.difficulty}</span>
            <h3 className="text-xl font-bold text-slate-800">{phase.title}</h3>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button 
            onClick={() => onUpdateStatus(phase.id, 'Not Started')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${phase.status === 'Not Started' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}>
            Pending
          </button>
          <button 
            onClick={() => onUpdateStatus(phase.id, 'In Progress')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${phase.status === 'In Progress' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>
            Active
          </button>
          <button 
            onClick={() => onUpdateStatus(phase.id, 'Completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${phase.status === 'Completed' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}>
            Done
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2"><BookOpen className="w-4 h-4"/> Topics</h4>
          <ul className="space-y-2">
            {phase.topics.map((topic, i) => (
              <li key={i} className="flex items-start gap-2 text-sm font-medium text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
                {topic}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2"><PlayCircle className="w-4 h-4"/> Resources</h4>
          <div className="space-y-2">
            {phase.resources.map((res, i) => (
              <div key={i} className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-100 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer group">
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-white" />
                {res}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Target className="w-4 h-4"/> Actions</h4>
          <ul className="space-y-2">
            {phase.actions.map((action, i) => (
              <li key={i} className="flex items-start gap-2 text-sm font-medium text-slate-600">
                <div className="w-4 h-4 rounded-full border-2 border-slate-300 mt-0.5 flex-shrink-0"></div>
                {action}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      {phase.status === 'In Progress' && (
         <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-slate-500">Phase Progress</span>
              <span className="text-blue-500">{phase.progress}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-500" style={{width: `${phase.progress}%`}}></div>
            </div>
         </div>
      )}
    </div>
  );
};
