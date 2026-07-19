import { useState, useEffect } from 'react';
import { studyPlannerService } from '../services/studyPlannerService';
import { studyPlannerEngine } from '../utils/studyPlannerEngine';

export const useStudyPlanner = (user, onboarding) => {
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const loadStudyPlan = async () => {
      const defaultPlan = studyPlannerEngine.generatePlan(onboarding || {});
      setPlan(defaultPlan);

      if (!user?._id) return;

      try {
        const storedPlan = await studyPlannerService.getPlan();

        if (!storedPlan) {
          if (defaultPlan) {
            const saved = await studyPlannerService.savePlan(defaultPlan);
            setPlan(saved || defaultPlan);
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
    const generated = studyPlannerEngine.generatePlan(onboarding || {});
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
