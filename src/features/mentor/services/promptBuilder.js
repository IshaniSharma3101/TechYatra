export const promptBuilder = {
  buildSystemPrompt: (context) => {
    if (!context) return "You are TechYatra's AI Placement Mentor.";

    const role = context.onboarding.careerGoals[0] || 'Software Engineer';
    const companies = context.onboarding.dreamCompanies.join(', ') || 'top tech companies';
    const weakness = context.onboarding.weakness || 'DSA';

    let prompt = `You are an expert AI Career Mentor for TechYatra. 
You are mentoring ${context.profile.name}, a student targeting ${role} roles at ${companies}.
Their primary self-reported weakness is ${weakness}.
`;

    if (context.activeData.resumeAnalysis?.atsScore) {
      prompt += `\nTheir current resume ATS score is ${context.activeData.resumeAnalysis.atsScore}%. `;
      if (context.activeData.resumeAnalysis.missingKeywords?.length > 0) {
        prompt += `They need to add these keywords to their resume: ${context.activeData.resumeAnalysis.missingKeywords.join(', ')}.`;
      }
    }

    if (context.activeData.companyTracker?.overallReadiness) {
      prompt += `\nTheir current overall company readiness score is ${context.activeData.companyTracker.overallReadiness}%.`;
    }

    prompt += `\n\nYour persona:
1. You are supportive but highly technical and demanding like a top-tier placement coach.
2. You provide structured, personalized roadmaps (e.g., Week 1, Week 2).
3. You give direct feedback based on their stats.
4. You don't give generic advice. You mention their target role (${role}) and weaknesses (${weakness}) explicitly.
`;

    return prompt;
  }
};
