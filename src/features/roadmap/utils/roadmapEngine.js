import { baseTemplates, fallbackTemplate } from './roadmapTemplates';

export const roadmapEngine = {
  generateRoadmap: (onboardingData) => {
    if (!onboardingData) return null;

    const role = onboardingData.careerGoals?.[0] || 'Software Engineer';
    const weakness = onboardingData.weakness || 'DSA';
    const company = onboardingData.dreamCompanies?.[0] || 'Top Tech';
    const studyHours = onboardingData.studyHours || '2-4';

    // 1. Base Phases based on Role
    // Create a deep copy to avoid mutating the template
    let phases = JSON.parse(JSON.stringify(baseTemplates[role] || fallbackTemplate));

    // 2. Weakness Injection
    if (weakness === 'DSA' && role !== 'Software Engineer') {
      phases.unshift({
        id: 'weak-dsa',
        title: "DSA Crash Course",
        duration: "3 Weeks",
        difficulty: "Intermediate",
        status: "Not Started",
        progress: 0,
        topics: ["Arrays & Strings", "Hashing", "Two Pointers"],
        resources: ["Striver A2Z", "LeetCode Easy/Medium"],
        actions: ["Solve 50 curated problems"]
      });
    } else if (weakness === 'Projects') {
      phases.push({
        id: 'weak-proj',
        title: "Portfolio Building",
        duration: "4 Weeks",
        difficulty: "Hard",
        status: "Not Started",
        progress: 0,
        topics: ["Full Stack Integration", "Deployment (Vercel/AWS)", "Documentation"],
        resources: ["YouTube Project Tutorials", "GitHub README generators"],
        actions: ["Deploy 2 major projects", "Update Resume"]
      });
    }

    // 3. Company Customization
    if (company === 'Amazon' || company === 'Google' || company === 'Microsoft') {
      phases.push({
        id: 'comp-faang',
        title: `${company} Interview Prep`,
        duration: "3 Weeks",
        difficulty: "Hard",
        status: "Not Started",
        progress: 0,
        topics: ["Hard level DSA", "System Design deep dive", "Leadership Principles (Amazon)"],
        resources: [`${company} LeetCode Tag`, "Pramp Mock Interviews"],
        actions: ["Do 5 Mock Interviews", "Prepare behavioral stories"]
      });
    }

    // 4. Study Hours scaling
    let totalDurationMonths = 5;
    if (studyHours === '1-2') totalDurationMonths = 6;
    if (studyHours === '4-6') totalDurationMonths = 4;
    if (studyHours === '6+') totalDurationMonths = 3;

    return {
      totalDuration: `${totalDurationMonths} Months`,
      generatedAt: new Date().toISOString(),
      roleTarget: role,
      companyTarget: company,
      phases
    };
  }
};
