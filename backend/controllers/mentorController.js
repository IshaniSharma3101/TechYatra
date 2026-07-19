import MentorChat from '../models/MentorChat.js';

const generateMentorReply = (query, context = {}) => {
  const q = query.toLowerCase();
  const role = context?.role || context?.onboarding?.careerGoals?.[0] || 'Software Engineer';
  const weakness = context?.weakness || context?.onboarding?.weakness || 'DSA & Algorithms';
  const name = context?.profile?.name || 'Aspirant';
  const companies = context?.onboarding?.dreamCompanies?.join(', ') || 'MAANG & Tier-1 Companies';

  if (q.includes('amazon') || q.includes('google') || q.includes('microsoft') || q.includes('atlassian') || q.includes('adobe') || q.includes('company')) {
    return `### **Targeting ${companies}: Preparation Strategy**\n\n` +
      `Here is your strategic roadmap tailored for tier-1 tech hiring:\n\n` +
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
      `- **Technical Keyword Density**: Ensure core stack keywords appear in skills and projects.\n` +
      `- **Project Architecture**: Include GitHub repo links with live deployment badges and clear architectural diagrams.`;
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
      `- **R (Result)**: Quantify outcome (*e.g., delivered 2 weeks ahead of schedule*).`;
  }

  return `### **Personalized Career Insight for ${role}**\n\n` +
    `Hello **${name}**! I've analyzed your placement goals for **${companies}**.\n\n` +
    `To maximize your selection probability:\n` +
    `1. Strengthen your primary focus area (**${weakness}**).\n` +
    `2. Maintain a consistent daily streak in your **Study Planner**.\n` +
    `3. Ensure your resume highlights scalable engineering projects.\n\n` +
    `*Ask me about DSA strategies, resume tips, or company interview rounds!*`;
};

// @desc    Get logged in user's AI Mentor chat history
// @route   GET /api/mentor/history
// @access  Private
export const getChatHistory = async (req, res) => {
  try {
    let chat = await MentorChat.findOne({ userId: req.user.id });

    if (!chat) {
      chat = await MentorChat.create({
        userId: req.user.id,
        messages: [
          {
            id: 'welcome',
            sender: 'mentor',
            text: "Hi! I'm your AI Career Mentor. I've analyzed your TechYatra profile. How can I help you prepare today?",
            timestamp: new Date(),
          },
        ],
      });
    }

    res.status(200).json({ success: true, messages: chat.messages });
  } catch (error) {
    console.error('Get Chat History Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Send message to AI Mentor and save conversation
// @route   POST /api/mentor/message
// @access  Private
export const sendMentorMessage = async (req, res) => {
  try {
    const { text, context } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Message text is required' });
    }

    let chat = await MentorChat.findOne({ userId: req.user.id });

    if (!chat) {
      chat = new MentorChat({ userId: req.user.id, messages: [] });
    }

    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    chat.messages.push(userMsg);

    // Generate mentor reply
    const replyText = generateMentorReply(text, context);
    const mentorMsg = {
      id: (Date.now() + 1).toString(),
      sender: 'mentor',
      text: replyText,
      timestamp: new Date(),
    };
    chat.messages.push(mentorMsg);

    await chat.save();

    res.status(200).json({
      success: true,
      messages: chat.messages,
      reply: mentorMsg,
    });
  } catch (error) {
    console.error('Send Mentor Message Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Clear AI Mentor chat history
// @route   DELETE /api/mentor/history
// @access  Private
export const clearChatHistory = async (req, res) => {
  try {
    const welcomeMsg = {
      id: 'welcome',
      sender: 'mentor',
      text: "Hi! I'm your AI Career Mentor. I've analyzed your TechYatra profile. How can I help you prepare today?",
      timestamp: new Date(),
    };

    const chat = await MentorChat.findOneAndUpdate(
      { userId: req.user.id },
      { userId: req.user.id, messages: [welcomeMsg] },
      { new: true, upsert: true }
    );

    res.status(200).json({ success: true, messages: chat.messages });
  } catch (error) {
    console.error('Clear Chat History Error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
