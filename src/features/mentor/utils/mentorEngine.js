export const mentorEngine = {
  generateResponse: async (query, context) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerQuery = query.toLowerCase();
        const role = context.onboarding?.careerGoals?.[0] || 'Software Engineer';
        const weakness = context.onboarding?.weakness || 'DSA';
        const companies = context.onboarding?.dreamCompanies?.join(', ') || 'top tech companies';

        // 1. 30 Day DSA Plan (Quick Action)
        if (lowerQuery.includes('30 day dsa plan') || lowerQuery.includes('30-day dsa plan')) {
          resolve(`Based on your profile:
Target Role: **${role}**
Self-Reported Weakness: **${weakness}**

Here is your highly personalized 30-Day ${weakness} Plan to crack ${companies}:

**Week 1: Fundamentals & Patterns**
- Day 1-3: Arrays & Hashing (Two Pointers, Sliding Window)
- Day 4-5: Strings (Anagrams, Palindromes)
- Day 6-7: Mock Assessment 1

**Week 2: Advanced Data Structures**
- Day 8-10: Linked Lists & Stacks
- Day 11-12: Trees (BST, Traversals)
- Day 13-14: Mock Assessment 2

**Week 3: Algorithms**
- Day 15-18: Graphs (BFS/DFS, Topological Sort)
- Day 19-21: Dynamic Programming (1D & 2D)

**Week 4: Company Specific & Revision**
- Day 22-25: Top 50 questions for ${companies}
- Day 26-30: Daily Mock Interviews and System Design basics.

Stay consistent! Your current study commitment is ${context.onboarding?.studyHours || '2-4 hours'}/day.`);
          return;
        }

        // 2. Analyze My Weaknesses (Quick Action)
        if (lowerQuery.includes('analyze my weaknesses') || lowerQuery.includes('what should i improve')) {
          const atsScore = context.activeData.resumeAnalysis?.atsScore || 'N/A';
          resolve(`I've analyzed your TechYatra profile data:

**1. Self-Reported Weakness:** You mentioned **${weakness}** is your biggest struggle. We need to prioritize this in your daily study plan.
**2. Resume ATS Score:** Your resume score is currently **${atsScore}%**. You need to ensure your resume explicitly highlights projects relevant to a ${role}.
**3. Coding Profiles:** ${context.activeData.codingProfiles?.hasLeetcode ? 'You have connected LeetCode. Ensure your streak stays active!' : 'You haven\'t connected LeetCode yet. Connect it so I can analyze your problem-solving patterns.'}

**Immediate Action Item:** Go to the Study Planner and complete today's tasks focusing on ${weakness}.`);
          return;
        }

        // 3. Review Company Readiness
        if (lowerQuery.includes('company readiness')) {
          resolve(`Your overall company readiness score across your target companies (${companies}) is currently **${context.activeData.companyTracker?.overallReadiness || 0}%**.
          
To improve this, you need to:
1. Complete the missing skill modules for ${role}.
2. Add at least one more major project to your portfolio.
3. Keep practicing mock interviews.`);
          return;
        }

        // Generic fallback simulating an AI answering
        resolve(`That's a great question about preparing for **${role}** roles at **${companies}**. 

While I am currently operating in hybrid mode (Phase 1), I have registered your query: "${query}". 

To give you the best advice right now, I highly recommend focusing on your weakness (**${weakness}**) and ensuring you dedicate your planned **${context.onboarding?.studyHours || '2-4 hours'}** today. Use the Quick Actions below for specific, generated plans!`);
      }, 1500); // Simulate API latency
    });
  }
};
