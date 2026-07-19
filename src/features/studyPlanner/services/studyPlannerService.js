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
  }
};
