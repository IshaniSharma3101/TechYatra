import api from '../../../services/api';

export const studyPlannerService = {
  getPlan: async () => {
    const { data } = await api.get('/study-planner');
    return data.plan;
  },

  savePlan: async (planData) => {
    const { data } = await api.post('/study-planner', planData);
    return data.plan;
  },

  toggleTask: async (dayId, taskId) => {
    const { data } = await api.put('/study-planner/task', { dayId, taskId });
    return data.plan;
  },

  /**
   * Request live AI generation of 7-day weekly schedule & daily missions (`Study Planner Wiring`).
   * @param {Object} userProfile - Student profile containing targetRole, weakness, and studyHours
   * @returns {Promise<Object>} Generated study plan object with schedule array
   */
  generateAIStudyPlan: async (userProfile = {}) => {
    try {
      const { data } = await api.post('/ai/study-plan', userProfile);
      return data.data || data;
    } catch (error) {
      console.warn('API /ai/study-plan call failed or fallback active:', error.message);
      return null;
    }
  }
};
