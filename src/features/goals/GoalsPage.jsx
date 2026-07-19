import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useGoals } from './hooks/useGoals';
import { GoalCard } from './components/GoalCard';
import { GoalForm } from './components/GoalForm';
import { GoalProgress } from './components/GoalProgress';
import { GoalCalendar } from './components/GoalCalendar';
import { AchievementCard } from './components/AchievementCard';
import { StreakCard } from './components/StreakCard';

export const GoalsPage = () => {
  const { user, onboarding } = useOutletContext();
  const { goals, streaks, achievements, addGoal, updateGoalStatus, deleteGoal } = useGoals(user, onboarding);

  // Filter goals by frequency type
  const dailyGoals = goals.filter(g => g.type === 'Daily');
  const weeklyGoals = goals.filter(g => g.type === 'Weekly');
  const otherGoals = goals.filter(g => g.type !== 'Daily' && g.type !== 'Weekly');

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 mb-2">Personal Mission Control</h1>
        <p className="text-sm text-slate-500 font-medium">Manage your productivity and track your placement readiness.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Progress & Gamification */}
        <div className="space-y-6">
          <GoalProgress goals={goals} />
          <StreakCard streaks={streaks} />
          <GoalCalendar />
          <AchievementCard achievements={achievements} />
        </div>

        {/* Right Column: Goal Management */}
        <div className="lg:col-span-2 space-y-6">
          <GoalForm onAddGoal={addGoal} />
          
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-ui-border shadow-sm min-h-[500px]">
             
             {/* Daily Goals */}
             <div className="mb-8">
               <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between border-b border-slate-100 pb-2">
                 <span>Daily Goals</span>
                 <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">{dailyGoals.length}</span>
               </h3>
               {dailyGoals.length === 0 && <p className="text-xs text-slate-400 italic">No daily goals set.</p>}
               <div className="space-y-3">
                 {dailyGoals.map(g => (
                   <GoalCard key={g.id} goal={g} onStatusChange={updateGoalStatus} onDelete={deleteGoal} />
                 ))}
               </div>
             </div>

             {/* Weekly Goals */}
             <div className="mb-8">
               <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between border-b border-slate-100 pb-2">
                 <span>Weekly Goals</span>
                 <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">{weeklyGoals.length}</span>
               </h3>
               {weeklyGoals.length === 0 && <p className="text-xs text-slate-400 italic">No weekly goals set.</p>}
               <div className="space-y-3">
                 {weeklyGoals.map(g => (
                   <GoalCard key={g.id} goal={g} onStatusChange={updateGoalStatus} onDelete={deleteGoal} />
                 ))}
               </div>
             </div>

             {/* Monthly/Custom Goals */}
             <div>
               <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between border-b border-slate-100 pb-2">
                 <span>Long Term Goals</span>
                 <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">{otherGoals.length}</span>
               </h3>
               {otherGoals.length === 0 && <p className="text-xs text-slate-400 italic">No long term goals set.</p>}
               <div className="space-y-3">
                 {otherGoals.map(g => (
                   <GoalCard key={g.id} goal={g} onStatusChange={updateGoalStatus} onDelete={deleteGoal} />
                 ))}
               </div>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
};
