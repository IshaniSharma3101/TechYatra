export const profileAnalyzer = {
  analyzeGitHub: (data) => {
    if (!data) return null;
    let mostUsedLanguage = 'Unknown';
    let max = 0;
    for (const [lang, percent] of Object.entries(data.languages)) {
      if (percent > max) {
        max = percent;
        mostUsedLanguage = lang;
      }
    }
    
    return {
      mostUsedLanguage,
      repositoryCount: data.repositories,
      openSourceActivity: data.openSourceActivity,
      projectQuality: Math.min(100, (data.totalStars * 0.5) + (data.repositories * 2)),
      activityScore: Math.min(100, Math.round(data.contributionsLastYear / 10)),
      consistencyScore: data.contributionsLastYear > 200 ? 85 : 50
    };
  },

  analyzeLeetCode: (data) => {
    if (!data) return null;
    const sortedTopics = Object.entries(data.topicDistribution).sort((a, b) => b[1] - a[1]);
    const strongest = sortedTopics.length > 0 ? sortedTopics[0][0] : 'None';
    const weakest = sortedTopics.length > 1 ? sortedTopics[sortedTopics.length - 1][0] : 'None';

    const dsaScore = Math.min(100, Math.round((data.problemsSolved.medium * 1.5 + data.problemsSolved.hard * 3) / 10));

    return {
      strongestTopic: strongest,
      weakestTopic: weakest,
      interviewReadiness: dsaScore > 75 ? 'High' : 'Medium',
      dsaScore,
      practiceConsistency: data.currentStreak > 10 ? 80 : 40
    };
  },

  analyzeCodeforces: (data) => {
    if (!data) return null;
    
    let cpScore = 50;
    if (data.rating > 1400) cpScore = 75;
    if (data.rating > 1600) cpScore = 90;

    return {
      cpScore,
      problemSolvingStrength: cpScore > 70 ? 'Advanced' : 'Intermediate',
      growthTrend: data.growthTrend
    };
  }
};
