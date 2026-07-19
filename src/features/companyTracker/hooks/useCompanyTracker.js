import { useState, useEffect } from 'react';
import { companyService } from '../services/companyService';
import { companyEngine } from '../utils/companyEngine';

export const useCompanyTracker = (user, onboarding) => {
  const [companyData, setCompanyData] = useState([]);
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const loadCompanyData = async () => {
      const data = companyEngine.calculateReadiness(onboarding || {});
      setCompanyData(data);

      if (!user?._id) return;

      try {
        const loadedProgress = await companyService.getCompanyProgress();
        setProgress(loadedProgress || {});
      } catch (error) {
        console.error('Error loading company progress from API:', error);
      }
    };

    loadCompanyData();
  }, [user, onboarding]);

  const toggleSkillCompletion = async (companyName, skillId) => {
    const isCurrentlyCompleted = progress[companyName]?.completedSkills?.includes(skillId);
    try {
      const updatedProgress = await companyService.updateSkillStatus(companyName, skillId, !isCurrentlyCompleted);
      setProgress(updatedProgress || {});
    } catch (error) {
      console.error('Error toggling skill completion:', error);
    }
  };

  return { companyData, progress, toggleSkillCompletion };
};
