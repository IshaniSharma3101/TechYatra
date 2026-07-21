import api from '../../../services/api';

export const roadmapService = {
  getRoadmap: async () => {
    const { data } = await api.get('/roadmap');
    return data.roadmap;
  },

  saveRoadmap: async (roadmapData) => {
    const { data } = await api.post('/roadmap', roadmapData);
    return data.roadmap;
  },

  updatePhaseProgress: async (phaseId, status) => {
    const { data } = await api.put('/roadmap/phase', { phaseId, status });
    return data.roadmap;
  },

  /**
   * Request custom multi-phase placement roadmap from Gemini AI (`Phase 4 AI Integration`).
   * @param {Object} userProfile - Student profile containing targetRole, weakness, and dreamCompanies
   * @returns {Promise<Object>} Complete roadmap object containing roleTarget and generated phases
   */
  generateAIRoadmap: async (userProfile = {}) => {
    try {
      const { data } = await api.post('/ai/roadmap', userProfile);
      return {
        roleTarget: userProfile.careerGoals?.[0] || userProfile.roleTarget || userProfile.targetRole || 'Software Engineer',
        companyTarget: Array.isArray(userProfile.dreamCompanies) ? userProfile.dreamCompanies.join(', ') : 'MAANG & Top Tech',
        phases: data.phases || []
      };
    } catch (error) {
      console.warn('API /ai/roadmap call failed or fallback active:', error.message);
      return null;
    }
  }
};
