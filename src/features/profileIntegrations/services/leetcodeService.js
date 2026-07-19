export const leetcodeService = {
  fetchProfile: async (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          platform: 'LeetCode',
          url,
          connected: true,
          data: {
            username: url.split('/').pop() || 'coder',
            problemsSolved: {
              easy: 150,
              medium: 220,
              hard: 50,
              total: 420
            },
            contestRating: 1680,
            acceptanceRate: '62.4%',
            currentStreak: 12,
            topicDistribution: {
              'Arrays': 45,
              'Dynamic Programming': 35,
              'Graphs': 20,
              'Trees': 30
            }
          }
        });
      }, 1200);
    });
  }
};
