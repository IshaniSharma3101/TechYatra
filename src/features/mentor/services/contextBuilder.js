export const contextBuilder = {
  buildContext: (user, onboarding) => {
    const safeUser = user || {};
    const userId = safeUser._id || safeUser.id || 'guest';
    
    // Fetch all module data securely from local storage
    const getStored = (key) => {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      } catch {
        return null;
      }
    };

    const goals = getStored(`techyatra_goals_${userId}`);
    const roadmap = getStored(`techyatra_roadmap_${userId}`);
    const companyTracker = getStored(`techyatra_company_tracker_${userId}`);
    const studyPlan = getStored(`techyatra_study_plan_${userId}`);
    const resumeAnalysis = getStored(`techyatra_resume_analysis_${userId}`);
    const codingProfiles = getStored(`techyatra_unified_profile_${userId}`);

    const weakness = onboarding?.weakness || safeUser.onboardingData?.weakness || 'DSA & System Design';
    const role = onboarding?.careerGoals?.[0] || safeUser.onboardingData?.careerGoals?.[0] || 'Software Engineer';

    return {
      role,
      weakness,
      profile: {
        name: safeUser.fullName || safeUser.name || 'Placement Aspirant',
        email: safeUser.email || '',
        college: safeUser.collegeName || safeUser.college || 'Top Engineering Institute',
        graduationYear: safeUser.graduationYear || '2026',
        branch: safeUser.branch || 'Computer Science'
      },
      onboarding: {
        careerGoals: onboarding?.careerGoals || safeUser.onboardingData?.careerGoals || [role],
        studyHours: onboarding?.studyHours || safeUser.onboardingData?.studyHours || 3,
        weakness: weakness,
        dreamCompanies: onboarding?.dreamCompanies || safeUser.onboardingData?.dreamCompanies || ['Google', 'Microsoft', 'Amazon']
      },
      activeData: {
        goals: goals ? { activeMissions: goals.missions?.length || 0, placementScore: goals.placementScore } : null,
        roadmap: roadmap ? { phase: roadmap.currentPhase, completed: roadmap.completedNodes?.length || 0 } : null,
        companyTracker: companyTracker ? { targetRole: companyTracker.targetRole, overallReadiness: companyTracker.overallReadiness } : null,
        studyPlan: studyPlan ? { focusArea: studyPlan.focusArea, progress: studyPlan.progress } : null,
        resumeAnalysis: resumeAnalysis ? { atsScore: resumeAnalysis.atsScore, missingKeywords: resumeAnalysis.missingKeywords } : null,
        codingProfiles: codingProfiles ? { 
          hasGithub: !!codingProfiles.github,
          hasLeetcode: !!codingProfiles.leetcode,
          hasCodeforces: !!codingProfiles.codeforces
        } : null
      }
    };
  }
};
