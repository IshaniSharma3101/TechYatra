import api from '../../../services/api';

export const companyService = {
  getCompanyProgress: async () => {
    const { data } = await api.get('/company-tracker');
    return data.progress || {};
  },

  saveCompanyProgress: async (progress) => {
    const { data } = await api.post('/company-tracker', { progress });
    return data.progress || {};
  },

  updateSkillStatus: async (companyName, skillId, isCompleted) => {
    const { data } = await api.put('/company-tracker/skill', { companyName, skillId, isCompleted });
    return data.progress || {};
  }
};
