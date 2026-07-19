import { useState, useEffect } from 'react';
import { goalService } from '../services/goalService';
import { goalEngine } from '../utils/goalEngine';

export const useGoals = (user, onboarding) => {
  const [goals, setGoals] = useState([]);
  const [streaks, setStreaks] = useState({ current: 0, best: 0, longest: 0, lastUpdate: null });
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    const loadGoals = async () => {
      if (!user?._id) return;
      try {
        const storedGoals = await goalService.getGoals();
        if (storedGoals.length === 0 && onboarding) {
          const smartGoals = goalEngine.generateSmartGoals(onboarding);
          const savedGoals = [];
          for (const g of smartGoals) {
            const saved = await goalService.createGoal({
              text: g.text,
              type: g.type,
              status: 'Not Started',
            });
            savedGoals.push(saved);
          }
          setGoals(savedGoals);
        } else {
          setGoals(storedGoals);
        }

        setStreaks(goalService.getStreaks(user._id));
        setAchievements(goalService.getAchievements(user._id));
      } catch (error) {
        console.error('Error loading goals from API:', error);
      }
    };

    loadGoals();
  }, [user, onboarding]);

  const addGoal = async (text, type) => {
    try {
      const created = await goalService.createGoal({
        text,
        type: type || 'Custom',
        status: 'Not Started',
      });
      setGoals((prev) => [...prev, created]);
    } catch (error) {
      console.error('Error creating goal:', error);
    }
  };

  const updateGoalStatus = async (id, newStatus) => {
    try {
      const updatedGoal = await goalService.updateGoal(id, { status: newStatus });
      const updatedGoals = goals.map((g) => (g.id === id || g._id === id ? updatedGoal : g));
      setGoals(updatedGoals);

      if (newStatus === 'Completed') {
        handleGoalCompletion(updatedGoals);
      }
    } catch (error) {
      console.error('Error updating goal status:', error);
    }
  };

  const deleteGoal = async (id) => {
    try {
      await goalService.deleteGoal(id);
      setGoals((prev) => prev.filter((g) => g.id !== id && g._id !== id));
    } catch (error) {
      console.error('Error deleting goal:', error);
    }
  };

  const handleGoalCompletion = (currentGoals) => {
    const newStreaks = { ...streaks };
    newStreaks.current += 1;
    if (newStreaks.current > newStreaks.best) newStreaks.best = newStreaks.current;
    if (newStreaks.current > newStreaks.longest) newStreaks.longest = newStreaks.current;
    newStreaks.lastUpdate = new Date().toISOString();

    setStreaks(newStreaks);
    goalService.saveStreaks(user._id, newStreaks);

    const newAchievements = goalEngine.checkAchievements(currentGoals, newStreaks, achievements);
    if (newAchievements.length > achievements.length) {
      setAchievements(newAchievements);
      goalService.saveAchievements(user._id, newAchievements);
    }
  };

  return { goals, streaks, achievements, addGoal, updateGoalStatus, deleteGoal };
};
