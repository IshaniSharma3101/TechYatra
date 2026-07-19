export const resumeAnalyzerEngine = {
  // Mock parser that generates results based on the file name and onboarding profile
  analyzeResume: (fileName, onboardingData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const role = onboardingData?.careerGoals?.[0] || 'Software Engineer';
        const companies = onboardingData?.dreamCompanies || ['Amazon'];
        const userSkills = Object.keys(onboardingData?.skills || {});
        
        let targetSkills = ['DSA', 'Java', 'SQL', 'System Design'];
        if (role === 'Backend Developer') targetSkills = ['Java', 'Spring Boot', 'SQL', 'System Design', 'Microservices'];
        if (role === 'Frontend Developer') targetSkills = ['React', 'JavaScript', 'CSS', 'HTML', 'Redux', 'TypeScript'];
        if (role === 'Cloud Engineer') targetSkills = ['AWS', 'Docker', 'Kubernetes', 'Linux', 'Terraform'];

        const missingSkills = targetSkills.filter(skill => !userSkills.includes(skill) && Math.random() > 0.3);
        
        let atsScore = 65 + Math.floor(Math.random() * 20); // 65-85
        if (missingSkills.length === 0) atsScore += 10;
        
        resolve({
          fileName,
          analyzedAt: new Date().toISOString(),
          targetRole: role,
          atsScore: Math.min(100, atsScore),
          profileStrength: Math.min(100, atsScore + 5),
          missingSkills: missingSkills.length > 0 ? missingSkills : ['Testing frameworks (JUnit/Jest)', 'CI/CD Pipelines'],
          suggestions: [
            "Add quantitative metrics to your project achievements (e.g., 'Improved performance by 20%').",
            "Use strong action verbs (Developed, Architected, Spearheaded) instead of 'Worked on'.",
            `Ensure your resume explicitly mentions ${companies[0]} target keywords like 'Leadership' or 'Scalability'.`,
            missingSkills.length > 0 ? `Consider adding a project that highlights your ${missingSkills[0]} skills.` : "Your technical stack is solid, focus on impact."
          ]
        });
      }, 3000); // 3 second mock scanning delay
    });
  }
};
