import { githubService } from './githubService';
import { leetcodeService } from './leetcodeService';
import { codeforcesService } from './codeforcesService';
import { profileAnalyzer } from '../utils/profileAnalyzer';
import api from '../../../services/api';

export const profileAggregationService = {
  getStoredProfiles: async () => {
    const { data } = await api.get('/coding-profiles');
    return data.profiles || { github: null, leetcode: null, codeforces: null };
  },

  saveProfiles: async (profiles) => {
    const { data } = await api.post('/coding-profiles', { profiles });
    return data.profiles;
  },

  aggregateIntelligence: (profiles) => {
    const ghInsights = profileAnalyzer.analyzeGitHub(profiles.github?.data);
    const lcInsights = profileAnalyzer.analyzeLeetCode(profiles.leetcode?.data);
    const cfInsights = profileAnalyzer.analyzeCodeforces(profiles.codeforces?.data);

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
      dsaScore = Math.max(dsaScore, cfInsights.cpScore); // Take the better of LeetCode or CF
      codingScore += cfInsights.cpScore;
      components++;
    }

    if (components > 0) {
      codingScore = Math.round(codingScore / components);
      consistencyScore = Math.round(consistencyScore / components);
    }

    return {
      codingActivityScore: codingScore,
      projectStrengthScore: projectScore,
      dsaStrengthScore: dsaScore,
      consistencyScore: consistencyScore,
      placementReadinessBoost: Math.round((codingScore + projectScore + dsaScore) / 3),
      insights: {
        github: ghInsights,
        leetcode: lcInsights,
        codeforces: cfInsights
      }
    };
  },

  connectPlatform: async (userId, platform, url) => {
    const profiles = await profileAggregationService.getStoredProfiles();
    let result = null;

    try {
      if (platform === 'github') result = await githubService.fetchProfile(url);
      if (platform === 'leetcode') result = await leetcodeService.fetchProfile(url);
      if (platform === 'codeforces') result = await codeforcesService.fetchProfile(url);

      if (result) {
        profiles[platform] = result;
        await profileAggregationService.saveProfiles(profiles);
        return { success: true, profiles, intelligence: profileAggregationService.aggregateIntelligence(profiles) };
      }
    } catch (error) {
      console.error(`Failed to connect ${platform}:`, error);
      return { success: false, error: 'Failed to connect profile' };
    }
  }
};
