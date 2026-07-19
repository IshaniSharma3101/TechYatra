import { companyProfiles } from './companyProfiles';

export const companyEngine = {
  calculateReadiness: (onboardingData = {}) => {
    const userCompanies = onboardingData?.dreamCompanies?.length > 0
      ? onboardingData.dreamCompanies
      : ['Amazon', 'Google', 'Microsoft', 'Flipkart', 'Infosys'];
    const userSkills = onboardingData?.skills || {};
    const userWeakness = onboardingData?.weakness || 'DSA';

    // Calculate base user score out of 100
    const mapLevelToScore = (lvl) => {
      if (lvl === 'Advanced') return 100;
      if (lvl === 'Intermediate') return 60;
      return 20;
    };

    const results = [];

    userCompanies.forEach(company => {
      const profile = companyProfiles[company];
      if (!profile) {
        // Fallback for custom or unsupported companies
        results.push({
          companyName: company,
          readinessScore: 50,
          missingSkills: [userWeakness || 'DSA'],
          strengths: [],
          recommendedTopics: ['General Programming', 'Aptitude'],
          resources: ['General Interview Prep'],
          difficulty: 'Medium'
        });
        return;
      }

      // 1. Analyze Skills
      const missingSkills = [];
      const strengths = [];
      let totalSkillScore = 0;

      profile.requiredSkills.forEach(reqSkill => {
        const userLvl = userSkills[reqSkill] || 'Beginner';
        const score = mapLevelToScore(userLvl);
        totalSkillScore += score;

        if (score < 60) {
          missingSkills.push(reqSkill.toUpperCase());
        } else if (score === 100) {
          strengths.push(reqSkill.toUpperCase());
        }
      });

      let avgSkillScore = totalSkillScore / profile.requiredSkills.length;

      // 2. Adjust for Weakness
      if (missingSkills.includes(userWeakness.toUpperCase())) {
        avgSkillScore -= 10;
      }

      // 3. Difficulty Scaling
      if (profile.difficulty === 'Very Hard') avgSkillScore *= 0.8;
      if (profile.difficulty === 'Hard') avgSkillScore *= 0.9;
      if (profile.difficulty === 'Medium') avgSkillScore *= 1.1;

      // 4. Cap and Round
      const finalScore = Math.min(100, Math.max(10, Math.round(avgSkillScore)));

      // 5. Generate Recommendations
      results.push({
        companyName: company,
        readinessScore: finalScore,
        missingSkills: missingSkills.length > 0 ? missingSkills : ['System Design'],
        strengths: strengths.length > 0 ? strengths : ['Basics'],
        recommendedTopics: profile.coreTopics,
        resources: profile.resources,
        difficulty: profile.difficulty
      });
    });

    return results;
  }
};
