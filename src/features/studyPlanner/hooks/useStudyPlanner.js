import { useState, useEffect } from 'react';
import { studyPlannerService } from '../services/studyPlannerService';
import { studyPlannerEngine } from '../utils/studyPlannerEngine';

export const useStudyPlanner = (user, onboarding) => {
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const loadStudyPlan = async () => {
      // Set initial default plan from local engine immediately for responsive UI preview
      const defaultPlan = studyPlannerEngine.generatePlan(onboarding || {});
      setPlan(defaultPlan);

      if (!user?._id) return;

      try {
        const storedPlan = await studyPlannerService.getPlan();

        if (!storedPlan) {
          // 1. Attempt live AI weekly missions generation via backend endpoint (/api/ai/study-plan)
          let generated = await studyPlannerService.generateAIStudyPlan(onboarding || {});

          // 2. Fallback to offline engine if AI endpoint returns null/offline
          if (!generated || !Array.isArray(generated.schedule) || generated.schedule.length === 0) {
            generated = defaultPlan;
          }

          if (generated) {
            const saved = await studyPlannerService.savePlan(generated);
            setPlan(saved || generated);
          }
        } else {
          setPlan(storedPlan);
        }
      } catch (error) {
        console.error('Error loading study plan from API:', error);
      }
    };

    loadStudyPlan();
  }, [user, onboarding]);

  const toggleTask = async (dayId, taskId) => {
    try {
      const updatedPlan = await studyPlannerService.toggleTask(dayId, taskId);
      if (updatedPlan) {
        setPlan(updatedPlan);
      }
    } catch (error) {
      console.error('Error toggling study task:', error);
    }
  };

  const regeneratePlan = async () => {
    let generated = null;
    try {
      generated = await studyPlannerService.generateAIStudyPlan(onboarding || {});
    } catch (err) {
      console.warn('AI plan generation failed during reset, reverting to engine:', err.message);
    }

    if (!generated || !Array.isArray(generated.schedule) || generated.schedule.length === 0) {
      generated = studyPlannerEngine.generatePlan(onboarding || {});
    }

    if (generated) {
      setPlan(generated);
      if (user?._id) {
        try {
          const saved = await studyPlannerService.savePlan(generated);
          setPlan(saved || generated);
        } catch (error) {
          console.error('Error regenerating study plan:', error);
        }
      }
    }
  };

  return { plan, toggleTask, regeneratePlan };
};
