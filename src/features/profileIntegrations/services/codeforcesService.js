export const codeforcesService = {
  fetchProfile: async (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          platform: 'Codeforces',
          url,
          connected: true,
          data: {
            username: url.split('/').pop() || 'competitor',
            rating: 1350,
            maxRating: 1420,
            rank: 'pupil',
            problemsSolved: 125,
            contestHistory: 14,
            growthTrend: 'Improving'
          }
        });
      }, 1500);
    });
  }
};
