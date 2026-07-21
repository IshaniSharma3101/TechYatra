import { useState, useEffect } from 'react';
import { roadmapService } from '../services/roadmapService';
import { roadmapEngine } from '../utils/roadmapEngine';

export const useRoadmap = (user, onboarding) => {
  const [roadmap, setRoadmap] = useState(null);

  useEffect(() => {
    const loadRoadmap = async () => {
      if (!user?._id) return;
      try {
        const storedRoadmap = await roadmapService.getRoadmap();

        if (!storedRoadmap && onboarding) {
          // 1. Attempt live AI roadmap generation via backend endpoint (/api/ai/roadmap)
          let generated = await roadmapService.generateAIRoadmap(onboarding);

          // 2. Fallback to offline engine if AI endpoint returns null/offline
          if (!generated || !Array.isArray(generated.phases) || generated.phases.length === 0) {
            generated = roadmapEngine.generateRoadmap(onboarding);
          }

          if (generated) {
            const saved = await roadmapService.saveRoadmap(generated);
            setRoadmap(saved);
          }
        } else if (storedRoadmap) {
          setRoadmap(storedRoadmap);
        }
      } catch (error) {
        console.error('Error loading roadmap from API:', error);
      }
    };

    loadRoadmap();
  }, [user, onboarding]);

  const updatePhase = async (phaseId, status) => {
    try {
      const updated = await roadmapService.updatePhaseProgress(phaseId, status);
      if (updated) {
        setRoadmap(updated);
      }
    } catch (error) {
      console.error('Error updating phase progress:', error);
    }
  };

  return { roadmap, updatePhase };
};
