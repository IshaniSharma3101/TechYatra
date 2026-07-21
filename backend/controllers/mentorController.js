import MentorChat from '../models/MentorChat.js';
import Goal from '../models/Goal.js';
import Roadmap from '../models/Roadmap.js';
import StudyPlan from '../models/StudyPlan.js';
import CompanyProgress from '../models/CompanyProgress.js';
import CodingProfile from '../models/CodingProfile.js';
import User from '../models/User.js';
import { AIService } from '../services/AIService.js';

const generateMentorReply = (query, context = {}) => {
  const q = query.toLowerCase();
  const role = context?.role || context?.onboarding?.careerGoals?.[0] || 'Software Engineer';
  const weakness = context?.weakness || context?.onboarding?.weakness || 'DSA & Algorithms';
  const name = context?.profile?.name || 'Aspirant';
  const companies = context?.onboarding?.dreamCompanies?.join(', ') || 'MAANG & Tier-1 Companies';

  const completedGoalsCount = Array.isArray(context.goals) ? context.goals.filter(g => g.status === 'Completed' || g.completed).length : (context.activeData?.goals?.activeMissions || 0);
  const activeRoadmapPhase = context.roadmap?.phases?.find(p => p.status === 'In Progress')?.title || context.roadmap?.roleTarget || role;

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
      `> **💡 Mentor Tip**: Spend 70% of your time strengthening **${weakness}** during your daily study hours! You currently have completed **${completedGoalsCount} missions**!`;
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
    `Hello **${name}**! I've analyzed your placement goals for **${companies}** (Current Roadmap Phase: **${activeRoadmapPhase}**).\n\n` +
    `To maximize your selection probability:\n` +
    `1. Strengthen your primary focus area (**${weakness}**).\n` +
    `2. Maintain a consistent daily streak in your **Study Planner**.\n` +
    `3. You have successfully completed **${completedGoalsCount} missions** so far—keep building momentum!\n\n` +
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

    // Fetch live user data from MongoDB to ensure 100% accurate server-side context
    const [userDoc, goals, roadmap, studyPlan, companyTracker, codingProfiles] = await Promise.all([
      User.findById(req.user.id),
      Goal.find({ userId: req.user.id }),
      Roadmap.findOne({ userId: req.user.id }),
      StudyPlan.findOne({ userId: req.user.id }),
      CompanyProgress.findOne({ userId: req.user.id }),
      CodingProfile.findOne({ userId: req.user.id }),
    ]);

    const enrichedContext = {
      ...context,
      user: userDoc ? { fullName: userDoc.fullName, email: userDoc.email } : context?.user,
      onboarding: userDoc?.onboardingData || context?.onboarding,
      goals: goals || [],
      roadmap: roadmap || null,
      studyPlan: studyPlan || null,
      companyTracker: companyTracker?.progress || null,
      codingProfiles: codingProfiles?.profiles || null,
    };

    // Generate mentor reply via centralized AIService with enriched context
    let replyText;
    try {
      const aiResponse = await AIService.sendMessage(text, enrichedContext);
      if (aiResponse.success && aiResponse.data?.replyText) {
        replyText = aiResponse.data.replyText;
      } else {
        replyText = generateMentorReply(text, enrichedContext);
      }
    } catch (err) {
      console.warn('AIService error in sendMentorMessage, falling back to local logic:', err.message);
      replyText = generateMentorReply(text, enrichedContext);
    }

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
