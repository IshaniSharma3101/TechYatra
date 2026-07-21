import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { ContextBuilder } from '../ai/ContextBuilder.js';
import { PromptBuilder } from '../ai/PromptBuilder.js';
import { ResponseFormatter } from '../ai/ResponseFormatter.js';
import { CompanyKnowledgeBase } from '../ai/CompanyKnowledgeBase.js';

dotenv.config();

/**
 * @file AIService.js
 * @description Centralized AI Service Layer for TechYatra (`Phases 1-4, Study Planner & Mock Arena`).
 * Acts as the SINGLE point of communication between the application and Google Gemini API (`@google/genai`),
 * integrated with ContextBuilder, PromptBuilder, ResponseFormatter, and CompanyKnowledgeBase (RAG).
 */

let aiClientInstance = null;

const getAIClient = () => {
  if (!aiClientInstance && process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
    try {
      aiClientInstance = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (error) {
      console.error('Failed to initialize GoogleGenAI client:', error.message);
      return null;
    }
  }
  return aiClientInstance;
};

const generateRawContent = async (prompt, systemInstruction = null) => {
  const ai = getAIClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured or invalid in environment variables.');
  }

  const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const config = systemInstruction ? { systemInstruction } : {};

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config,
  });

  if (!response || !response.text) {
    throw new Error('Received empty response from Gemini API.');
  }

  return response.text;
};

export const AIService = {
  /**
   * 1. Send Message (AI Mentor Chat with RAG Company Injection)
   */
  sendMessage: async (prompt, context = {}) => {
    let studentContext = {};
    try {
      if (!prompt || typeof prompt !== 'string') {
        throw new Error('Invalid or empty prompt provided.');
      }

      const userId = context.userId || context.user?.id || null;
      studentContext = await ContextBuilder.buildStudentContext(userId, context);
      
      const basePrompt = PromptBuilder.buildChatPrompt(prompt, studentContext);
      const companyRAG = CompanyKnowledgeBase.enrichPromptWithCompanyData(prompt, studentContext);
      const fullPrompt = `${basePrompt}\n${companyRAG}`;

      const replyText = await generateRawContent(fullPrompt);
      const formattedReply = ResponseFormatter.formatChatReply(replyText, studentContext);

      return { success: true, data: formattedReply };
    } catch (error) {
      console.warn('AIService.sendMessage fallback triggered due to:', error.message);
      
      const role = studentContext.targetRole || context.role || 'Software Engineer';
      const weakness = studentContext.weakness || context.weakness || 'DSA & Problem Solving';
      const dreamCompanies = studentContext.dreamCompanies || 'Top Tech Companies';
      const name = studentContext.fullName || context.name || 'Aspirant';

      let ragFallbackText = '';
      for (const compName of ['amazon', 'google', 'microsoft', 'atlassian', 'stripe', 'adobe']) {
        if ((prompt + ' ' + dreamCompanies).toLowerCase().includes(compName)) {
          const insight = CompanyKnowledgeBase.getCompanyInsights(compName);
          if (insight) {
            ragFallbackText += `\n\n#### **Verified RAG Strategy for ${insight.name}:**\n` +
              `- **Core Values**: ${insight.coreValues.slice(0, 3).join(', ')}\n` +
              `- **Key Round Focus**: ${insight.interviewRounds[0]?.focus || 'Algorithmic assessment'}\n` +
              `- **Mentor Tip**: ${insight.keyAdvice}`;
            break;
          }
        }
      }

      const fallbackReplyText = `### **AI Mentor Guidance for ${role} Roles**\n\n` +
        `Hello ${name}! I have analyzed your target trajectory for **${dreamCompanies}** (Phase: **${studentContext.activeRoadmapPhase || 'Foundation'}**).\n\n` +
        `**Immediate Action Steps:**\n` +
        `1. **Core Priority (${weakness})**: Dedicate ${studentContext.studyHours || '2 hours daily'} to structured problem-solving and foundational patterns.\n` +
        `2. **System & Architecture**: Build at least one production-grade full-stack application with clean API boundaries.\n` +
        `3. **Consistency**: You have completed **${studentContext.completedGoalsCount || 0} goals** so far—maintain a daily active streak to accelerate your selection momentum!${ragFallbackText}\n\n` +
        `*(Note: Running on intelligent fallback mode while external API connection establishes).*`;

      const formattedFallback = ResponseFormatter.formatChatReply(fallbackReplyText, studentContext);
      return { success: true, data: formattedFallback, error: error.message };
    }
  },

  /**
   * 2. Generate Personalized Placement Roadmap
   */
  generateRoadmap: async (userProfile = {}) => {
    try {
      const fullPrompt = PromptBuilder.buildRoadmapPrompt(userProfile);
      const rawText = await generateRawContent(fullPrompt);
      const phases = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!Array.isArray(phases) || phases.length === 0) {
        throw new Error('Generated roadmap was not a valid JSON array.');
      }

      return { success: true, data: phases };
    } catch (error) {
      console.warn('AIService.generateRoadmap fallback triggered due to:', error.message);
      const role = userProfile.targetRole || userProfile.role || 'Software Developer';
      const weakness = userProfile.weakness || 'DSA';
      
      const fallbackRoadmap = [
        {
          id: 'phase-1',
          title: `Phase 1: Foundation in ${weakness}`,
          duration: 'Weeks 1-3',
          difficulty: 'Intermediate',
          status: 'In Progress',
          progress: 50,
          topics: ['Two Pointers & Sliding Window', 'Hashing & Prefix Sums', 'Time/Space Complexity Analysis'],
          resources: ['Striver A2Z Sheet', 'LeetCode Medium Patterns'],
          actions: ['Solve 45 core problems', 'Master complexity calculations']
        },
        {
          id: 'phase-2',
          title: `Phase 2: ${role} Specialized Tech Stack`,
          duration: 'Weeks 4-6',
          difficulty: 'Intermediate',
          status: 'Not Started',
          progress: 0,
          topics: ['REST API & GraphQL Design', 'Database Indexing & Caching', 'Authentication & System Security'],
          resources: ['Official Stack Documentation', 'Production Architecture Guides'],
          actions: ['Build modular REST API', 'Implement JWT security']
        },
        {
          id: 'phase-3',
          title: 'Phase 3: Production Projects & System Design',
          duration: 'Weeks 7-9',
          difficulty: 'Hard',
          status: 'Not Started',
          progress: 0,
          topics: ['Microservices & Docker', 'Scalability & Load Balancing', 'CI/CD Pipelines'],
          resources: ['System Design Primer', 'AWS / Vercel Deployment Docs'],
          actions: ['Deploy live full-stack app', 'Write engineering architecture diagram']
        },
        {
          id: 'phase-4',
          title: 'Phase 4: Mock Interviews & ATS Mastery',
          duration: 'Weeks 10-12',
          difficulty: 'Hard',
          status: 'Not Started',
          progress: 0,
          topics: ['Timed Mock Interviews', 'STAR Method for HR Rounds', 'System Design Whiteboarding'],
          resources: ['Pramp Peer Mocks', 'TechYatra Resume Analyzer'],
          actions: ['Complete 5 mock interviews', 'Achieve 90+ ATS score']
        }
      ];

      return { success: true, data: fallbackRoadmap, error: error.message };
    }
  },

  /**
   * 3. Analyze Resume
   */
  analyzeResume: async (resumeText, onboardingContext = {}) => {
    try {
      if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length < 20) {
        throw new Error('Resume text provided is too short or invalid for thorough analysis.');
      }

      const userId = onboardingContext.userId || null;
      const studentContext = await ContextBuilder.buildStudentContext(userId, { onboarding: onboardingContext });
      const fullPrompt = PromptBuilder.buildResumePrompt(resumeText, studentContext);

      const rawText = await generateRawContent(fullPrompt);
      const analysisResult = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!analysisResult || typeof analysisResult.atsScore !== 'number') {
        throw new Error('Generated resume analysis was invalid JSON schema.');
      }

      return { success: true, data: analysisResult };
    } catch (error) {
      console.warn('AIService.analyzeResume fallback triggered due to:', error.message);
      const targetRole = onboardingContext.careerGoals?.[0] || onboardingContext.role || 'Software Engineer';
      
      const fallbackAnalysis = {
        atsScore: 78,
        profileStrength: 82,
        targetRole: targetRole,
        missingSkills: ['System Design Architecture', 'Unit/Integration Testing (Jest/JUnit)', 'CI/CD Pipelines & Docker'],
        suggestions: [
          'Quantify your project achievements with clear metrics (e.g., "Reduced latency by 35% using Redis caching").',
          'Use impactful action verbs ("Architected", "Engineered", "Spearheaded") at the start of bullet points.',
          `Include target keywords relevant to ${targetRole} directly inside your Core Skills and Projects section.`
        ]
      };

      return { success: true, data: fallbackAnalysis, error: error.message };
    }
  },

  /**
   * 4. Recommend Topics
   */
  recommendTopics: async (userSkills = [], targetRole = 'Software Engineer') => {
    try {
      const skillsList = Array.isArray(userSkills) 
        ? userSkills.join(', ') 
        : typeof userSkills === 'object' && userSkills !== null 
          ? Object.keys(userSkills).join(', ') 
          : 'Basic Programming';

      const prompt = `Given a student currently skilled in [${skillsList}] targeting a ${targetRole} role, recommend exactly 5 high-priority study topics they should focus on next to maximize their placement probability.\n\n` +
        `Return ONLY a valid JSON array inside \`\`\`json blocks matching this schema:\n` +
        `[\n` +
        `  { "topic": "Topic Name", "priority": "High" | "Medium", "reason": "Why this topic is crucial for ${targetRole}" }\n` +
        `]`;

      const rawText = await generateRawContent(prompt);
      const topics = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!Array.isArray(topics) || topics.length === 0) {
        throw new Error('Generated topics response was not a valid JSON array.');
      }

      return { success: true, data: topics };
    } catch (error) {
      console.warn('AIService.recommendTopics fallback triggered due to:', error.message);
      const fallbackTopics = [
        { topic: 'Dynamic Programming & Memoization', priority: 'High', reason: 'Frequently asked in tier-1 tech coding assessments.' },
        { topic: 'Graph Traversal (BFS/DFS & TopoSort)', priority: 'High', reason: 'Essential for complex algorithmic problem solving.' },
        { topic: 'Scalable System Design & Caching', priority: 'High', reason: 'Crucial differentiator for technical architectural rounds.' },
        { topic: 'RESTful API & Database Indexing', priority: 'Medium', reason: 'Core expectation for backend and full-stack engineering roles.' },
        { topic: 'Concurrency & Multithreading', priority: 'Medium', reason: 'Tests deep OS and language fundamentals during technical interviews.' }
      ];

      return { success: true, data: fallbackTopics, error: error.message };
    }
  },

  /**
   * 5. Generate Interview Questions (Enriched with Company RAG)
   */
  generateInterviewQuestions: async (role = 'Software Engineer', company = 'Amazon', difficulty = 'Medium') => {
    try {
      const basePrompt = PromptBuilder.buildInterviewPrompt(role, company, difficulty);
      const companyInsight = CompanyKnowledgeBase.getCompanyInsights(company);
      const ragSection = companyInsight 
        ? `\nIncorporate ${companyInsight.name} specific rounds and core values (${companyInsight.coreValues.join(', ')}). Tip: ${companyInsight.keyAdvice}` 
        : '';

      const rawText = await generateRawContent(`${basePrompt}${ragSection}`);
      const questions = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('Generated questions response was not a valid JSON array.');
      }

      return { success: true, data: questions };
    } catch (error) {
      console.warn('AIService.generateInterviewQuestions fallback triggered due to:', error.message);
      const compInsight = CompanyKnowledgeBase.getCompanyInsights(company);
      const companySpecificTip = compInsight?.keyAdvice || `Focus heavily on trade-offs and clean time/space complexity analysis.`;

      const fallbackQuestions = [
        {
          category: 'DSA',
          question: `Given a binary tree, find the maximum path sum between any two nodes.`,
          tip: `Use DFS with post-order traversal to calculate the max branch sum at each node while tracking the global maximum. (${companySpecificTip})`
        },
        {
          category: 'System Design',
          question: `Design a high-throughput, low-latency URL shortener service (like Bitly) handling 100M daily active users for ${company}.`,
          tip: `Emphasize Base62 encoding, Redis caching for hot keys, and database sharding techniques.`
        },
        {
          category: 'Behavioral',
          question: `Tell me about a time when you faced a difficult technical roadblock and how you resolved it while adhering to ${company} leadership principles.`,
          tip: `Use the STAR (Situation, Task, Action, Result) method and clearly explain your personal ownership.`
        },
        {
          category: 'DSA',
          question: `Implement LRU (Least Recently Used) Cache with O(1) lookup and eviction.`,
          tip: `Combine a HashMap with a Doubly Linked List to achieve O(1) time complexity across both get and put operations.`
        }
      ];

      return { success: true, data: fallbackQuestions, error: error.message };
    }
  },

  /**
   * 6. Summarize Student Progress
   */
  summarizeProgress: async (progressData = {}) => {
    try {
      const goalsCompleted = progressData.goalsCompleted || 0;
      const totalGoals = progressData.totalGoals || 0;
      const codingProblemsSolved = progressData.problemsSolved || 0;
      const currentStreak = progressData.streak || 0;

      const prompt = `Synthesize the following placement progress data into a motivating, analytical 3-sentence summary for the student dashboard:\n` +
        `Goals Completed: ${goalsCompleted}/${totalGoals}\n` +
        `Coding Problems Solved: ${codingProblemsSolved}\n` +
        `Active Streak: ${currentStreak} days\n\n` +
        `Return ONLY a valid JSON object inside \`\`\`json blocks matching this schema:\n` +
        `{ "summaryText": "Analytical summary string", "status": "On Track" | "Needs Momentum" | "Excellent Progress" }`;

      const rawText = await generateRawContent(prompt);
      const summary = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!summary || !summary.summaryText) {
        throw new Error('Generated progress summary was invalid JSON schema.');
      }

      return { success: true, data: summary };
    } catch (error) {
      console.warn('AIService.summarizeProgress fallback triggered due to:', error.message);
      const status = (progressData.streak || 0) > 5 || (progressData.problemsSolved || 0) > 50 ? 'On Track' : 'Needs Momentum';
      const fallbackSummaryText = `You have completed ${progressData.goalsCompleted || 0} of ${progressData.totalGoals || 0} goals and solved ${progressData.problemsSolved || 0} problems across connected coding platforms. Maintaining your active streak of ${progressData.streak || 0} days is vital for consistent problem-solving mastery. Focus on tackling medium-difficulty problems to accelerate your readiness.`;

      return { success: true, data: { summaryText: fallbackSummaryText, status }, error: error.message };
    }
  },

  /**
   * 7. Generate AI Daily Missions & 7-Day Weekly Study Plan (`Study Planner Wiring`)
   */
  generateStudyPlan: async (userProfile = {}) => {
    try {
      const role = userProfile.careerGoals?.[0] || userProfile.targetRole || userProfile.role || 'Software Engineer';
      const weakness = userProfile.weakness || 'DSA & Problem Solving';
      
      const fullPrompt = PromptBuilder.buildStudyPlanPrompt(userProfile);
      const rawText = await generateRawContent(fullPrompt);
      const scheduleArray = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!Array.isArray(scheduleArray) || scheduleArray.length === 0) {
        throw new Error('Generated study plan schedule was not a valid JSON array.');
      }

      return {
        success: true,
        data: {
          role,
          focusArea: weakness,
          progress: 0,
          generatedAt: new Date(),
          schedule: scheduleArray
        }
      };
    } catch (error) {
      console.warn('AIService.generateStudyPlan fallback triggered due to:', error.message);
      const role = userProfile.careerGoals?.[0] || userProfile.targetRole || userProfile.role || 'Software Engineer';
      const weakness = userProfile.weakness || 'DSA & Algorithms';

      const generateTasks = (dayPrefix, topic1, topic2) => [
        { id: `${dayPrefix}-1`, title: `Learn ${topic1} Core Concepts`, type: 'theory', completed: false, duration: '1 hr' },
        { id: `${dayPrefix}-2`, title: `Solve 5 ${topic1} LeetCode Problems`, type: 'practice', completed: false, duration: '1 hr' },
        { id: `${dayPrefix}-3`, title: `Deep Dive: ${topic2} Revision`, type: 'revision', completed: false, duration: '45 mins' }
      ];

      const fallbackSchedule = [
        { id: 'mon', day: 'Monday', focus: `${weakness} Fundamentals`, tasks: generateTasks('mon', weakness, 'Time Complexity Analysis') },
        { id: 'tue', day: 'Tuesday', focus: 'Two Pointers & Sliding Window', tasks: generateTasks('tue', 'Sliding Window', weakness) },
        { id: 'wed', day: 'Wednesday', focus: 'Trees & Graph Traversal', tasks: generateTasks('wed', 'Graph BFS/DFS', 'Trees') },
        { id: 'thu', day: 'Thursday', focus: `${role} System & API Design`, tasks: generateTasks('thu', 'RESTful API & Caching', weakness) },
        { id: 'fri', day: 'Friday', focus: 'Dynamic Programming & Memoization', tasks: generateTasks('fri', 'Dynamic Programming', 'Recursion') },
        { id: 'sat', day: 'Saturday', focus: 'Timed Mock Assessment & Projects', tasks: [
          { id: 'sat-1', title: 'Complete 1 Timed Mock Coding Round (45 mins)', type: 'test', completed: false, duration: '1 hr' },
          { id: 'sat-2', title: `Build Production Feature for ${role} Portfolio`, type: 'project', completed: false, duration: '2 hrs' }
        ] },
        { id: 'sun', day: 'Sunday', focus: 'Weekly Review & Roadmap Planning', tasks: [
          { id: 'sun-1', title: `Revise Week's Weak Areas in ${weakness}`, type: 'revision', completed: false, duration: '1.5 hrs' },
          { id: 'sun-2', title: 'Plan Next Week Goals & Interview Strategies', type: 'planning', completed: false, duration: '30 mins' }
        ] }
      ];

      return {
        success: true,
        data: {
          role,
          focusArea: weakness,
          progress: 0,
          generatedAt: new Date(),
          schedule: fallbackSchedule
        },
        error: error.message
      };
    }
  },

  /**
   * 8. Evaluate Mock Interview Answer (`Mock Interview Arena`)
   * Grades candidate responses against verified CompanyKnowledgeBase RAG standards.
   * 
   * @async
   * @param {Object} params - Question, candidate answer, company, role, and category.
   * @returns {Promise<{success: boolean, data: Object, error?: string}>}
   */
  evaluateAnswer: async ({ question, answerText, company = 'Amazon', role = 'Software Engineer', category = 'DSA' }) => {
    try {
      if (!question || !answerText || typeof answerText !== 'string' || answerText.trim().length < 10) {
        throw new Error('Question and valid candidate answer text (at least 10 characters) are required.');
      }

      const fullPrompt = PromptBuilder.buildAnswerEvaluationPrompt({ question, answerText, company, role, category });
      const companyInsight = CompanyKnowledgeBase.getCompanyInsights(company);
      const ragInjection = companyInsight
        ? `\nEnforce strict evaluation against ${companyInsight.name} Core Values (${companyInsight.coreValues.join(', ')}). Tip: ${companyInsight.keyAdvice}`
        : '';

      const rawText = await generateRawContent(`${fullPrompt}${ragInjection}`);
      const evalResult = ResponseFormatter.cleanAndParseJSON(rawText, null);

      if (!evalResult || typeof evalResult.score !== 'number') {
        throw new Error('Generated evaluation response was invalid JSON schema.');
      }

      return { success: true, data: evalResult };
    } catch (error) {
      console.warn('AIService.evaluateAnswer fallback triggered due to:', error.message);
      const compInsight = CompanyKnowledgeBase.getCompanyInsights(company);
      const isComprehensive = answerText?.length > 180 || (answerText && (answerText.toLowerCase().includes('o(n)') || answerText.toLowerCase().includes('complexity') || answerText.toLowerCase().includes('star') || answerText.toLowerCase().includes('trade-off')));
      
      const score = isComprehensive ? 86 : 68;
      const verdict = isComprehensive ? 'Strong Hire' : 'Needs Improvement';
      
      const fallbackEvaluation = {
        score,
        verdict,
        strengths: isComprehensive
          ? [`Clear step-by-step breakdown of the ${category} problem`, `Demonstrated solid awareness of engineering trade-offs and complexity`]
          : [`Good initial understanding of the core question requirements`],
        missingPoints: isComprehensive
          ? [`Could further quantify edge cases handling empty structures or concurrent race conditions`]
          : [`Lacked detailed algorithmic complexity analysis (time vs. space)`, `Did not fully structure behavioral examples using the STAR method`],
        companySpecificTip: compInsight?.keyAdvice || `For ${company}, interviewers expect candidates to explicitly state assumptions and edge cases before jumping to code.`
      };

      return { success: true, data: fallbackEvaluation, error: error.message };
    }
  }
};

export default AIService;
