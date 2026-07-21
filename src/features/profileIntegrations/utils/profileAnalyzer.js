export const profileAnalyzer = {
  analyzeGitHub: (dataOrProfile) => {
    if (!dataOrProfile) return null;
    const data = dataOrProfile.data || dataOrProfile;
    const repos = data.repositories || data.repos || 0;
    const stars = data.totalStars || data.followers * 2 || 25;
    const contributions = data.contributionsLastYear || repos * 15 || 180;
    
    let mostUsedLanguage = 'JavaScript';
    if (data.languages && typeof data.languages === 'object') {
      let max = 0;
      for (const [lang, percent] of Object.entries(data.languages)) {
        if (percent > max) {
          max = percent;
          mostUsedLanguage = lang;
        }
      }
    }

    return {
      mostUsedLanguage,
      repositoryCount: repos,
      openSourceActivity: data.openSourceActivity || (repos > 10 ? 'High' : 'Active'),
      projectQuality: Math.min(100, Math.round((stars * 0.5) + (repos * 2.5))),
      activityScore: Math.min(100, Math.round(contributions / 5)),
      consistencyScore: contributions > 150 ? 85 : 60
    };
  },

  analyzeLeetCode: (dataOrProfile) => {
    if (!dataOrProfile) return null;
    const data = dataOrProfile.data || dataOrProfile;
    
    const totalSolved = data.solved || (data.problemsSolved?.total) || 0;
    const medium = data.medium || (data.problemsSolved?.medium) || Math.round(totalSolved * 0.45);
    const hard = data.hard || (data.problemsSolved?.hard) || Math.round(totalSolved * 0.15);
    const streak = data.currentStreak || (totalSolved > 100 ? 14 : 5);

    let strongest = 'Dynamic Programming';
    let weakest = 'Graph Theory';
    if (data.topicDistribution) {
      const sortedTopics = Object.entries(data.topicDistribution).sort((a, b) => b[1] - a[1]);
      if (sortedTopics.length > 0) strongest = sortedTopics[0][0];
      if (sortedTopics.length > 1) weakest = sortedTopics[sortedTopics.length - 1][0];
    }

    const dsaScore = Math.min(100, Math.round((medium * 1.5 + hard * 3) / 8));

    return {
      strongestTopic: strongest,
      weakestTopic: weakest,
      interviewReadiness: dsaScore > 75 ? 'High' : (dsaScore > 50 ? 'Medium' : 'Developing'),
      dsaScore: dsaScore || 70,
      practiceConsistency: streak > 10 ? 85 : 55
    };
  },

  analyzeCodeforces: (dataOrProfile) => {
    if (!dataOrProfile) return null;
    const data = dataOrProfile.data || dataOrProfile;
    const rating = data.rating || 1200;
    
    let cpScore = 55;
    if (rating > 1400) cpScore = 75;
    if (rating > 1600) cpScore = 90;

    return {
      cpScore,
      problemSolvingStrength: cpScore > 70 ? 'Advanced' : 'Intermediate',
      growthTrend: data.growthTrend || 'Upward Momentum'
    };
  }
};
