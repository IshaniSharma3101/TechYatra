import { githubService } from './githubService';
import { leetcodeService } from './leetcodeService';
import { codeforcesService } from './codeforcesService';
import { profileAnalyzer } from '../utils/profileAnalyzer';
import api from '../../../services/api';

export const profileAggregationService = {
  getStoredProfiles: async () => {
    try {
      const { data } = await api.get('/coding-profiles');
      return data.profiles || { github: null, leetcode: null, codeforces: null };
    } catch (error) {
      console.warn('Error fetching coding profiles from backend, returning empty object:', error.message);
      return { github: null, leetcode: null, codeforces: null };
    }
  },

  saveProfiles: async (profiles) => {
    const { data } = await api.post('/coding-profiles', { profiles });
    return data.profiles;
  },

  aggregateIntelligence: (profiles) => {
    if (!profiles) return null;
    const ghInsights = profileAnalyzer.analyzeGitHub(profiles.github);
    const lcInsights = profileAnalyzer.analyzeLeetCode(profiles.leetcode);
    const cfInsights = profileAnalyzer.analyzeCodeforces(profiles.codeforces);

    let codingScore = 0;
    let projectScore = 0;
    let dsaScore = 0;
    let consistencyScore = 0;
    let components = 0;

    if (ghInsights) {
      projectScore = ghInsights.projectQuality;
      consistencyScore += ghInsights.consistencyScore;
      codingScore += ghInsights.activityScore;
      components++;
    }

    if (lcInsights) {
      dsaScore = lcInsights.dsaScore;
      consistencyScore += lcInsights.practiceConsistency;
      codingScore += lcInsights.dsaScore;
      components++;
    }

    if (cfInsights) {
      dsaScore = Math.max(dsaScore, cfInsights.cpScore);
      codingScore += cfInsights.cpScore;
      components++;
    }

    if (components > 0) {
      codingScore = Math.round(codingScore / components);
      consistencyScore = Math.round(consistencyScore / components);
    }

    return {
      codingActivityScore: codingScore || 65,
      projectStrengthScore: projectScore || 70,
      dsaStrengthScore: dsaScore || 75,
      consistencyScore: consistencyScore || 70,
      placementReadinessBoost: Math.round((codingScore + projectScore + dsaScore) / 3) || 72,
      insights: {
        github: ghInsights,
        leetcode: lcInsights,
        codeforces: cfInsights
      }
    };
  },

  connectPlatform: async (userId, platform, url) => {
    try {
      // Phase 5: Call live backend sync engine targeting POST /api/coding-profiles/sync
      const { data } = await api.post('/coding-profiles/sync', {
        platform: platform,
        handleOrUrl: url
      });

      if (data.success && data.profiles) {
        const intelligence = profileAggregationService.aggregateIntelligence(data.profiles);
        return { success: true, profiles: data.profiles, intelligence };
      }
      return { success: false, error: data.message || 'Failed to sync platform profile' };
    } catch (error) {
      console.warn(`[Phase 5] Backend sync API fallback for ${platform}:`, error.message);
      // Fallback to local service if offline or server unreachable
      const profiles = await profileAggregationService.getStoredProfiles();
      let result = null;
      if (platform === 'github') result = await githubService.fetchProfile(url);
      if (platform === 'leetcode') result = await leetcodeService.fetchProfile(url);
      if (platform === 'codeforces') result = await codeforcesService.fetchProfile(url);

      if (result) {
        profiles[platform] = result;
        const intelligence = profileAggregationService.aggregateIntelligence(profiles);
        return { success: true, profiles, intelligence };
      }
      return { success: false, error: 'Failed to connect profile' };
    }
  }
};
