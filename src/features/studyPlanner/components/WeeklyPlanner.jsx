import React from 'react';
import { DailyTaskCard } from './DailyTaskCard';
import { Target } from 'lucide-react';

export const WeeklyPlanner = ({ schedule, onToggleTask }) => {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Target className="w-5 h-5 text-primary" /> This Week's Plan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {schedule.map(dayData => (
          <DailyTaskCard 
            key={dayData.id} 
            dayData={dayData} 
            onToggleTask={onToggleTask} 
          />
        ))}
      </div>
    </div>
  );
};
