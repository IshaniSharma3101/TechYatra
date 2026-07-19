export const githubService = {
  fetchProfile: async (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Extract username from URL for real API later
        resolve({
          platform: 'GitHub',
          url,
          connected: true,
          data: {
            username: url.split('/').pop() || 'developer',
            repositories: 18,
            followers: 42,
            following: 15,
            totalStars: 120,
            languages: {
              'JavaScript': 45,
              'React': 25,
              'Python': 15,
              'Java': 15
            },
            contributionsLastYear: 342,
            openSourceActivity: 'High'
          }
        });
      }, 1000);
    });
  }
};
