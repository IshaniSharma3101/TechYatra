import api from '../../../services/api';

export const resumeAnalyzerService = {
  getAnalysis: async () => {
    const { data } = await api.get('/resume-analyzer');
    return data.analysis;
  },

  saveAnalysis: async (analysis) => {
    const { data } = await api.post('/resume-analyzer', { analysis });
    return data.analysis;
  }
};
