import api from '../../../services/api';

export const resumeAnalyzerService = {
  getAnalysis: async () => {
    const { data } = await api.get('/resume-analyzer');
    return data.analysis;
  },

  saveAnalysis: async (analysis) => {
    const { data } = await api.post('/resume-analyzer', { analysis });
    return data.analysis;
  },

  /**
   * Request live AI analysis of resume text targeting student onboarding goals (`Phase 4 AI Integration`).
   * @param {string} resumeText - Raw resume text or file name summary
   * @param {Object} onboardingContext - Student career goals and focus areas
   * @returns {Promise<Object>} ATS evaluation object (`atsScore`, `missingSkills`, `suggestions`)
   */
  analyzeAI: async (resumeText, onboardingContext = {}) => {
    try {
      const { data } = await api.post('/ai/resume', { resumeText, onboardingContext });
      return data.analysis;
    } catch (error) {
      console.warn('API /ai/resume call failed or fallback active:', error.message);
      return null;
    }
  }
};
