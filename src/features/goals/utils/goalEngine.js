export const goalEngine = {
  generateSmartGoals: (onboardingData) => {
    if (!onboardingData) return [];

    const generated = [];
    const role = onboardingData.careerGoals?.[0] || 'Software Engineer';
    const weakness = onboardingData.weakness || 'DSA';
    const company = onboardingData.dreamCompanies?.[0] || 'Target Company';

    // Daily Goals
    generated.push({
      id: Math.random().toString(36).substring(7),
      text: `Solve 3 ${weakness} Problems`,
      type: 'Daily',
      status: 'Not Started',
      createdAt: new Date().toISOString()
    });

    // Weekly Goals
    generated.push({
      id: Math.random().toString(36).substring(7),
      text: `Complete core ${weakness} fundamentals`,
      type: 'Weekly',
      status: 'Not Started',
      createdAt: new Date().toISOString()
    });
    
    generated.push({
      id: Math.random().toString(36).substring(7),
      text: `Mock Interview for ${role}`,
      type: 'Weekly',
      status: 'Not Started',
      createdAt: new Date().toISOString()
    });

    // Monthly Goals
    generated.push({
      id: Math.random().toString(36).substring(7),
      text: `Complete Top 50 ${company} Questions`,
      type: 'Monthly',
      status: 'Not Started',
      createdAt: new Date().toISOString()
    });

    return generated;
  },

  checkAchievements: (goals, currentStreaks, currentAchievements) => {
    const newAchievements = [...currentAchievements];
    const completedGoals = goals.filter(g => g.status === 'Completed').length;
    
    const checkAndAdd = (id, title, description, icon) => {
      if (!newAchievements.find(a => a.id === id)) {
        newAchievements.push({ id, title, description, icon, date: new Date().toISOString() });
      }
    };

    if (completedGoals >= 1) checkAndAdd('first_goal', 'First Goal Completed', 'You completed your first step!', '🎯');
    if (completedGoals >= 10) checkAndAdd('ten_goals', '10 Goals Completed', 'Consistency is key.', '🏅');
    if (currentStreaks.current >= 7) checkAndAdd('seven_day', '7 Day Streak', 'A full week of progress!', '🔥');
    if (currentStreaks.current >= 30) checkAndAdd('thirty_day', '30 Day Streak', 'Unstoppable momentum.', '🚀');

    return newAchievements;
  }
};
