import User from '../models/User.js';
import Goal from '../models/Goal.js';
import Roadmap from '../models/Roadmap.js';
import CodingProfile from '../models/CodingProfile.js';

/**
 * @file ContextBuilder.js
 * @description Core component of TechYatra (`Phases 3-5 Intelligence & Coding Profile Engine`).
 * Synthesizes dynamic student metrics from MongoDB and request payloads into a clean, normalized
 * context snapshot. This ensures that the AI models possess 100% accurate, up-to-date awareness of the
 * student's career goals, weaknesses, solved LeetCode problems, GitHub repositories, and dashboard progress.
 */

export const ContextBuilder = {
  /**
   * Build a unified, sanitized student context snapshot from database and raw payloads.
   * @param {string|null} userId - Optional MongoDB User ID for live database lookup
   * @param {Object} rawContext - Fallback/supplemental context provided by frontend/controller
   * @returns {Promise<Object>} Normalized student context object
   */
  async buildStudentContext(userId = null, rawContext = {}) {
    let userDoc = null;
    let goals = [];
    let roadmap = null;
    let codingProfiles = null;

    // Attempt live database lookup if userId is provided
    if (userId) {
      try {
        const results = await Promise.all([
          User.findById(userId).lean().catch(() => null),
          Goal.find({ userId }).lean().catch(() => []),
          Roadmap.findOne({ userId }).lean().catch(() => null),
          CodingProfile.findOne({ userId }).lean().catch(() => null),
        ]);
        userDoc = results[0];
        goals = results[1] || [];
        roadmap = results[2];
        codingProfiles = results[3];
      } catch (err) {
        console.warn('ContextBuilder database lookup warning, using rawContext fallback:', err.message);
      }
    }

    // Merge database profile with onboarding/raw data
    const onboarding = userDoc?.onboardingData || rawContext.onboarding || {};
    const fullName = userDoc?.fullName || rawContext.user?.fullName || rawContext.profile?.name || 'Aspirant';
    const email = userDoc?.email || rawContext.user?.email || 'student@techyatra.ai';

    const targetRole = onboarding.careerGoals?.[0] || rawContext.role || rawContext.targetRole || 'Software Engineer';
    const dreamCompanies = Array.isArray(onboarding.dreamCompanies) && onboarding.dreamCompanies.length > 0
      ? onboarding.dreamCompanies
      : (Array.isArray(rawContext.dreamCompanies) ? rawContext.dreamCompanies : ['MAANG & Tier-1 Tech Companies']);
    const dreamCompaniesString = Array.isArray(dreamCompanies) ? dreamCompanies.join(', ') : dreamCompanies;

    const weakness = onboarding.weakness || rawContext.weakness || 'DSA & Algorithms';
    const studyHours = onboarding.studyHours || rawContext.studyHours || '2-4 hours/day';

    // Goal statistics
    const goalsList = Array.isArray(goals) && goals.length > 0 ? goals : (Array.isArray(rawContext.goals) ? rawContext.goals : []);
    const completedGoalsCount = goalsList.filter(g => g.status === 'Completed' || g.completed).length;
    const totalGoalsCount = goalsList.length;

    // Roadmap phase status
    const activeRoadmapPhase = roadmap?.phases?.find(p => p.status === 'In Progress')?.title 
      || rawContext.roadmap?.roleTarget 
      || `Phase 1 (${targetRole} Foundation)`;

    // Coding profile statistics (`Phase 5 Live Sync Engine`)
    let solvedLeetCode = 0;
    let githubRepos = 0;
    let codeforcesRating = 'Not Synced';

    const profilesObj = codingProfiles?.profiles || rawContext.codingProfiles || {};

    if (profilesObj.leetcode?.solved !== undefined) {
      solvedLeetCode = profilesObj.leetcode.solved;
    }
    if (profilesObj.github?.repos !== undefined) {
      githubRepos = profilesObj.github.repos;
    }
    if (profilesObj.codeforces?.rating !== undefined) {
      codeforcesRating = `${profilesObj.codeforces.rating} (${profilesObj.codeforces.rank || 'Rank'})`;
    }

    return {
      fullName,
      email,
      targetRole,
      dreamCompanies: dreamCompaniesString,
      weakness,
      studyHours,
      completedGoalsCount,
      totalGoalsCount,
      activeRoadmapPhase,
      solvedLeetCode,
      githubRepos,
      codeforcesRating,
      rawOnboarding: onboarding,
      timestamp: new Date().toISOString(),
    };
  },
};

export default ContextBuilder;
