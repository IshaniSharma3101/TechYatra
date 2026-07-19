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
  }
};
