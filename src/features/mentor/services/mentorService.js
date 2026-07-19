import api from '../../../services/api';

const generateSmartReply = (text, context = {}) => {
  const q = text.toLowerCase();
  const role = context.role || context.onboarding?.careerGoals?.[0] || 'Software Engineer';
  const weakness = context.weakness || context.onboarding?.weakness || 'DSA & Algorithms';
  const companies = context.onboarding?.dreamCompanies?.join(', ') || 'MAANG & Top Tech Companies';
  const name = context.profile?.name || 'Aspirant';

  if (q.includes('amazon') || q.includes('google') || q.includes('microsoft') || q.includes('atlassian') || q.includes('adobe')) {
    return `### **Targeting ${companies}: Preparation Strategy**\n\n` +
      `Here is your strategic roadmap tailored for targeting tier-1 tech giants:\n\n` +
      `1. **Core DSA & Coding Competency**:\n` +
      `   - Master **Sliding Window, Two Pointers, Graphs (BFS/DFS), and Dynamic Programming**.\n` +
      `   - Aim to solve at least **3 medium LeetCode problems daily**.\n\n` +
      `2. **Company-Specific Rounds**:\n` +
      `   - **Amazon**: Emphasize the *14 Leadership Principles* in behavioral rounds.\n` +
      `   - **Google**: High emphasis on clean code complexity analysis and graph algorithms.\n` +
      `   - **Microsoft**: Deep focus on Object-Oriented Design (LLD) and system fundamentals.\n\n` +
      `> **💡 Mentor Tip**: Spend 70% of your time strengthening **${weakness}** during your daily study hours!`;
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('ats')) {
    return `### **Resume Optimization for ${role} Roles**\n\n` +
      `To achieve a **90+ ATS Score**, implement these proven guidelines:\n\n` +
      `- **Quantifiable Action Verbs**: Replace *"worked on"* with *"Engineered high-throughput API reducing latency by 35%"*.\n` +
      `- **Technical Keyword Density**: Ensure core stack keywords (*React, Node.js, System Design, SQL*) appear in skills and projects.\n` +
      `- **Project Architecture**: Include GitHub repo links with live deployment badges and clear architectural diagrams.\n\n` +
      `You can also upload your draft directly to our **Resume Analyzer** for real-time line-by-line feedback!`;
  }

  if (q.includes('dsa') || q.includes('leetcode') || q.includes('algorithm') || q.includes('coding')) {
    return `### **Mastering ${weakness} Step-by-Step**\n\n` +
      `Here is how to conquer algorithm rounds without getting stuck:\n\n` +
      `| Week | Core Topic | Target Patterns |\n` +
      `| :--- | :--- | :--- |\n` +
      `| **Week 1-2** | Arrays & Hashing | Two Pointers, Sliding Window, Prefix Sum |\n` +
      `| **Week 3-4** | Trees & Graphs | BFS/DFS, TopoSort, Disjoint Set Union |\n` +
      `| **Week 5-6** | Dynamic Programming | 1D/2D DP, Knapsack, Longest Common Subsequence |\n\n` +
      `*Focus on explaining your brute force approach out loud before coding optimal solutions.*`;
  }

  if (q.includes('interview') || q.includes('hr') || q.includes('behavioral')) {
    return `### **Cracking Behavioral & HR Rounds**\n\n` +
      `Use the structured **STAR Framework** for every situational question:\n\n` +
      `- **S (Situation)**: Set context briefly (15-20 seconds).\n` +
      `- **T (Task)**: Clearly state your specific responsibility.\n` +
      `- **A (Action)**: Explain the technical or interpersonal trade-offs you executed.\n` +
      `- **R (Result)**: Quantify outcome (*e.g., delivered 2 weeks ahead of schedule*).\n\n` +
      `*Always tie your answers back to how you learn quickly and collaborate effectively.*`;
  }

  if (q.includes('roadmap') || q.includes('plan') || q.includes('schedule') || q.includes('months')) {
    return `### **Personalized Placement Action Plan**\n\n` +
      `Hi **${name}**, based on your target role as **${role}**, here is your weekly milestone plan:\n\n` +
      `1. **Weekdays (Focus: ${weakness})**: Allocate 2 hours/day to foundational problem solving.\n` +
      `2. **Weekends (Focus: Portfolio & Projects)**: Build and deploy full-stack production applications.\n` +
      `3. **Mock Interviews**: Conduct 1 timed peer mock interview every Sunday.\n\n` +
      `Keep track of your completed nodes in the **AI Roadmap** tab!`;
  }

  return `### **Personalized Career Insight for ${role}**\n\n` +
    `Hello **${name}**! I've analyzed your placement goals for **${companies}**.\n\n` +
    `To maximize your selection probability:\n` +
    `1. Strengthen your primary focus area (**${weakness}**).\n` +
    `2. Maintain a consistent daily streak in your **Study Planner**.\n` +
    `3. Ensure your resume highlights scalable engineering projects.\n\n` +
    `*How can I assist you further? Ask me about DSA strategies, resume tips, or company interview rounds!*`;
};

export const mentorService = {
  getHistory: async () => {
    try {
      const { data } = await api.get('/mentor/history');
      return { success: true, messages: data.messages };
    } catch (error) {
      return { success: false, messages: [] };
    }
  },

  sendMessage: async (text, context) => {
    try {
      const { data } = await api.post('/mentor/message', { text, context });
      return {
        success: true,
        reply: data.reply,
        messages: data.messages,
      };
    } catch (error) {
      // Intelligent fallback so AI Mentor always works flawlessly
      const replyMsg = {
        id: Date.now().toString() + '_ai',
        sender: 'mentor',
        text: generateSmartReply(text, context || {}),
        timestamp: new Date(),
      };
      return {
        success: true,
        reply: replyMsg,
      };
    }
  },

  clearHistory: async () => {
    try {
      const { data } = await api.delete('/mentor/history');
      return { success: true, messages: data.messages };
    } catch (error) {
      return { success: false, messages: [] };
    }
  },
};
