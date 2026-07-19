import api from '../../../services/api';

// Local Storage keys for streaks & achievements
const STREAKS_KEY = (userId) => `techyatra_streaks_${userId}`;
const ACHIEVEMENTS_KEY = (userId) => `techyatra_achievements_${userId}`;

export const goalService = {
  // Goals via MongoDB Backend API
  getGoals: async () => {
    const { data } = await api.get('/goals');
    return data.goals || [];
  },

  createGoal: async (goalData) => {
    const { data } = await api.post('/goals', goalData);
    return data.goal;
  },

  updateGoal: async (id, updates) => {
    const { data } = await api.put(`/goals/${id}`, updates);
    return data.goal;
  },

  deleteGoal: async (id) => {
    const { data } = await api.delete(`/goals/${id}`);
    return data;
  },

  // Streaks
  getStreaks: (userId) => {
    const data = localStorage.getItem(STREAKS_KEY(userId));
    return data ? JSON.parse(data) : { current: 0, best: 0, longest: 0, lastUpdate: null };
  },

  saveStreaks: (userId, streaks) => {
    localStorage.setItem(STREAKS_KEY(userId), JSON.stringify(streaks));
  },

  // Achievements
  getAchievements: (userId) => {
    const data = localStorage.getItem(ACHIEVEMENTS_KEY(userId));
    return data ? JSON.parse(data) : [];
  },

  saveAchievements: (userId, achievements) => {
    localStorage.setItem(ACHIEVEMENTS_KEY(userId), JSON.stringify(achievements));
  }
};
