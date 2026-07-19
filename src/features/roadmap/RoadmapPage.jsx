import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useRoadmap } from './hooks/useRoadmap';
import { RoadmapCard } from './components/RoadmapCard';
import { RoadmapProgress } from './components/RoadmapProgress';
import { RoadmapTimeline } from './components/RoadmapTimeline';
import { RoadmapPhase } from './components/RoadmapPhase';
import { Loader2 } from 'lucide-react';

export const RoadmapPage = () => {
  const { user, onboarding } = useOutletContext();
  const { roadmap, updatePhase } = useRoadmap(user, onboarding);

  if (!roadmap) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
        <p className="font-bold">Generating your personalized roadmap...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800 mb-2">AI Roadmap</h1>
        <p className="text-sm text-slate-500 font-medium">Your personalized path to becoming a {roadmap.roleTarget}.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RoadmapCard roadmap={roadmap} />
        </div>
        <div>
          <RoadmapProgress roadmap={roadmap} />
        </div>
      </div>

      <RoadmapTimeline roadmap={roadmap} />

      <div className="mt-8">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Execution Phases</h2>
        <div className="space-y-6">
          {roadmap.phases.map((phase, index) => (
            <RoadmapPhase 
              key={phase.id} 
              phase={phase} 
              index={index} 
              onUpdateStatus={updatePhase} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};
