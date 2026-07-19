import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useStudyPlanner } from './hooks/useStudyPlanner';
import { StudyPlanCard } from './components/StudyPlanCard';
import { ProgressTracker } from './components/ProgressTracker';
import { WeeklyPlanner } from './components/WeeklyPlanner';
import { Loader2, RefreshCw } from 'lucide-react';

export const StudyPlannerPage = () => {
  const { user, onboarding } = useOutletContext();
  const { plan, toggleTask, regeneratePlan } = useStudyPlanner(user, onboarding);

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
        <p className="font-bold">Generating your personalized study plan...</p>
      </div>
    );
  }

  return (
    <div className="pb-20 max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 mb-2">Study Planner</h1>
          <p className="text-sm text-slate-500 font-medium">Your personalized weekly schedule based on your target role and goals.</p>
        </div>
        <button 
          onClick={regeneratePlan}
          className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-700 transition-colors bg-white px-4 py-2 rounded-xl border shadow-sm">
          <RefreshCw className="w-4 h-4" /> Reset Plan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <StudyPlanCard plan={plan} />
        </div>
        <div>
          <ProgressTracker progress={plan.progress} />
        </div>
      </div>

      <WeeklyPlanner schedule={plan.schedule} onToggleTask={toggleTask} />
    </div>
  );
};
