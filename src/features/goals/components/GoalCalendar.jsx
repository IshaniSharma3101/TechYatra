import React from 'react';
import { Calendar } from 'lucide-react';

export const GoalCalendar = () => {
  // Simple weekly timeline for visualization
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

  return (
    <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-800 flex items-center gap-2"><Calendar className="text-primary w-5 h-5" /> Weekly Progress</h3>
      </div>
      
      <div className="flex justify-between items-center">
        {days.map((day, i) => (
          <div key={day} className="flex flex-col items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${i === todayIndex ? 'text-primary' : 'text-slate-400'}`}>{day}</span>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              i < todayIndex ? 'bg-emerald-100 text-emerald-500' : 
              i === todayIndex ? 'bg-primary text-white shadow-md' : 
              'bg-slate-50 text-slate-300'
            }`}>
               {i < todayIndex ? '✓' : (i + 1)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
