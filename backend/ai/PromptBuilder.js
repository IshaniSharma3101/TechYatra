import { PromptTemplates } from './PromptTemplates.js';

/**
 * @file PromptBuilder.js
 * @description Dynamic prompt generator for TechYatra (`Phases 3-4, Study Planner & Mock Interview Arena`).
 * Merges system personas from `PromptTemplates.js` with the student's live context snapshot from `ContextBuilder.js`.
 */

export const PromptBuilder = {
  /**
   * Build a complete, contextualized prompt for the AI Mentor Chatbot.
   */
  buildChatPrompt(userMessage, studentContext = {}) {
    const { fullName, targetRole, dreamCompanies, weakness, studyHours, completedGoalsCount, activeRoadmapPhase, solvedLeetCode, githubRepos, codeforcesRating } = studentContext;

    return `${PromptTemplates.SYSTEM_MENTOR_PERSONA}

### Student Context Snapshot
- Name: ${fullName || 'Aspirant'}
- Target Role: ${targetRole || 'Software Engineer'}
- Dream Companies: ${dreamCompanies || 'Top Tech Companies'}
- Primary Weakness / Focus Area: ${weakness || 'DSA & Algorithms'}
- Daily Study Allocation: ${studyHours || '2-4 hours/day'}
- Current Roadmap Phase: ${activeRoadmapPhase || 'Foundation Phase'}
- Completed Missions / Goals: ${completedGoalsCount || 0}
- Solved LeetCode Problems: ${solvedLeetCode || 0}
- GitHub Public Repositories: ${githubRepos || 0}
- Codeforces Rating / Rank: ${codeforcesRating || 'Not Synced'}

### Student Query
"${userMessage}"

Provide strategic, well-formatted markdown advice directly answering the student's query. Incorporate their profile context gently to make the response deeply personal and motivating.`;
  },

  /**
   * Build a prompt for generating structured JSON roadmap phases.
   */
  buildRoadmapPrompt(userProfile = {}) {
    const role = userProfile.roleTarget || userProfile.targetRole || userProfile.careerGoals?.[0] || 'Software Engineer';
    const weakness = userProfile.weakness || 'DSA & Algorithms';
    const company = userProfile.companyTarget || userProfile.dreamCompanies?.[0] || 'MAANG';
    const timeline = userProfile.timelineMonths || 4;

    return `${PromptTemplates.SYSTEM_MENTOR_PERSONA}

You are generating a customized ${timeline}-month placement preparation roadmap for an engineering student targeting **${role}** roles at **${company}**, with a specific focus on mastering **${weakness}**.

${PromptTemplates.ROADMAP_JSON_SCHEMA}

Generate 4 logical preparation phases tailored specifically to the ${role} stack and ${company} hiring standards. Ensure valid JSON output only.`;
  },

  /**
   * Build a prompt for analyzing resume text and computing ATS metrics.
   */
  buildResumePrompt(resumeText, studentContext = {}) {
    const role = studentContext.targetRole || 'Software Engineer';
    const companies = studentContext.dreamCompanies || 'Top Tech Companies';

    return `${PromptTemplates.SYSTEM_MENTOR_PERSONA}

Analyze the following resume text for a candidate targeting **${role}** roles at **${companies}**.
Evaluate technical keyword density, quantifiable impact, and ATS readability.

### Resume Text
"""
${resumeText}
"""

${PromptTemplates.RESUME_JSON_SCHEMA}

Return only valid JSON.`;
  },

  /**
   * Build a prompt for generating custom interview questions.
   */
  buildInterviewPrompt(role = 'Software Engineer', company = 'Amazon', difficulty = 'Medium') {
    return `${PromptTemplates.SYSTEM_MENTOR_PERSONA}

Generate 4 high-yield, company-specific mock interview questions for a **${role}** targeting **${company}** at **${difficulty}** difficulty. Include at least 1 DSA problem, 1 System Design or Architecture question, and 1 Behavioral/Company-culture question.

${PromptTemplates.INTERVIEW_JSON_SCHEMA}

Return only valid JSON.`;
  },

  /**
   * Build a prompt for generating a customized 7-day weekly study plan and daily placement missions.
   */
  buildStudyPlanPrompt(userProfile = {}) {
    const role = userProfile.careerGoals?.[0] || userProfile.targetRole || userProfile.role || 'Software Engineer';
    const weakness = userProfile.weakness || 'DSA & Problem Solving';
    const hours = userProfile.studyHours || '2-4 Hours';

    return `${PromptTemplates.SYSTEM_MENTOR_PERSONA}

You are generating a customized 7-day weekly study schedule and daily placement missions for an engineering student targeting **${role}** positions, who currently needs to conquer **${weakness}** with a daily study allocation of **${hours}**.

${PromptTemplates.STUDY_PLAN_JSON_SCHEMA}

Generate exactly 7 day objects (mon to sun) with 3-4 actionable daily tasks per day. Ensure valid JSON output only.`;
  },

  /**
   * Build a prompt for evaluating a candidate's submitted answer in the Mock Interview Arena.
   * @param {Object} params - Question, candidate answer, target company, role, and category.
   * @returns {string} Enriched grading rubric prompt string
   */
  buildAnswerEvaluationPrompt({ question, answerText, company = 'Amazon', role = 'Software Engineer', category = 'DSA' }) {
    return `${PromptTemplates.SYSTEM_MENTOR_PERSONA}

You are acting as a Senior Principal Interviewer at **${company}** evaluating a candidate for a **${role}** position during a **${category}** interview round.

### Question Prompt
"${question}"

### Candidate's Submitted Answer
"""
${answerText}
"""

Evaluate the candidate's answer based strictly on ${company}'s bar raiser and technical excellence expectations. Assess algorithmic complexity, architectural trade-offs, edge cases, and clarity of communication.

${PromptTemplates.EVALUATE_ANSWER_JSON_SCHEMA}

Return only valid JSON.`;
  }
};
