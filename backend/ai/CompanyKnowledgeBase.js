/**
 * @file CompanyKnowledgeBase.js
 * @description Retrieval-Augmented Generation (`RAG`) Knowledge Base for TechYatra Phase 4 (`Advanced AI`).
 * Stores factual hiring patterns, interview structures, and behavioral culture criteria across tier-1
 * technology organizations. Prevents AI hallucination and ensures mentor advice is strictly grounded in reality.
 */

const COMPANY_RAG_DATA = {
  amazon: {
    name: 'Amazon',
    tier: 'MAANG / Product Giant',
    coreValues: [
      'Customer Obsession',
      'Ownership',
      'Bias for Action',
      'Have Backbone; Disagree and Commit',
      'Deliver Results',
      'Dive Deep'
    ],
    interviewRounds: [
      { round: 'Online Assessment (OA)', focus: '2 DSA problems (Medium/Hard) + Leadership Principles questionnaire.' },
      { round: 'Technical Rounds (2-3 rounds)', focus: 'Graphs, Trees, DP + 20 minutes dedicated to Leadership Principles.' },
      { round: 'Bar Raiser Round', focus: 'Deep behavioral dive checking culture fit and long-term trajectory.' }
    ],
    keyAdvice: 'Amazon heavily prioritizes the STAR method tailored to Leadership Principles. Even with perfect DSA code, candidates fail if their behavioral examples lack quantifiable metrics or ownership.'
  },
  google: {
    name: 'Google',
    tier: 'MAANG / Tier-1',
    coreValues: [
      'Googleyness (Thriving in ambiguity, humility, user focus)',
      'Cognitive Ability & Problem Solving Craft',
      'Engineering Excellence'
    ],
    interviewRounds: [
      { round: 'Phone Screen / OA', focus: '1-2 high-speed algorithmic problems testing clean code and edge cases.' },
      { round: 'Onsite Technical (3-4 rounds)', focus: 'Dynamic Programming, Graph Traversal, Segment Trees, and rigorous time/space optimization.' },
      { round: 'Googleyness & Leadership', focus: 'Situational ethics, cross-team conflict resolution, and handling ambiguous engineering requirements.' }
    ],
    keyAdvice: 'Always communicate your brute force thought process out loud before coding optimal solutions. Google interviewers evaluate how you respond to hints and incremental requirement shifts.'
  },
  microsoft: {
    name: 'Microsoft',
    tier: 'MAANG / Product Giant',
    coreValues: [
      'Growth Mindset',
      'Diversity & Inclusion',
      'One Microsoft (Collaboration over competition)'
    ],
    interviewRounds: [
      { round: 'Online Assessment', focus: 'Codility assessment featuring 2-3 algorithmic and string manipulation tasks.' },
      { round: 'Technical / LLD Rounds', focus: 'Low Level Design (LLD), Object-Oriented Design patterns, and clean modular structures.' },
      { round: 'AA (As Appropriate) Partner Round', focus: 'Senior Director round evaluating architectural maturity and deep passion for Microsoft products.' }
    ],
    keyAdvice: 'Be prepared to write clean Object-Oriented classes (e.g., designing an elevator or parking lot system) alongside standard LeetCode medium problems.'
  },
  atlassian: {
    name: 'Atlassian',
    tier: 'Top-Tier SaaS Product',
    coreValues: [
      'Open Company, No Bullshit',
      'Play, as a Team',
      'Be the Change You Seek'
    ],
    interviewRounds: [
      { round: 'Code Design / Refactoring Round', focus: 'Practical coding assessment testing refactoring, modularity, and handling changing API contracts.' },
      { round: 'System Design Round', focus: 'Designing collaborative real-time systems (like Jira or Confluence) with high concurrency.' },
      { round: 'Values & Management Round', focus: 'Strict alignment check with Atlassian core values.' }
    ],
    keyAdvice: 'Unlike standard competitive programming, Atlassian tests whether your code is clean, readable, maintainable, and well-tested under realistic engineering scenarios.'
  },
  stripe: {
    name: 'Stripe',
    tier: 'Top-Tier Fintech Product',
    coreValues: [
      'Users First',
      'Move with Urgency and Focus',
      'Be Curious and Rigorous'
    ],
    interviewRounds: [
      { round: 'Practical API / Debugging Round', focus: 'Writing clean code to parse HTTP logs, process financial transactions, or interact with REST APIs.' },
      { round: 'Integration & Bug Hunt Round', focus: 'Navigating a large existing codebase to identify race conditions or fix broken test suites.' },
      { round: 'System Architecture', focus: 'Designing highly reliable, idempotent payment pipelines requiring 99.999% uptime.' }
    ],
    keyAdvice: 'Stripe rarely asks tricky LeetCode brainteasers. They focus on practical software engineering: writing production-ready code with strong error handling and idempotency guarantees.'
  },
  adobe: {
    name: 'Adobe',
    tier: 'Product Giant',
    coreValues: [
      'Genuine, Exceptional, Innovative, Involved',
      'Creativity & Craftsmanship'
    ],
    interviewRounds: [
      { round: 'Technical Screening', focus: 'Core data structures (Trees, HashMaps) and operating system / memory management concepts.' },
      { round: 'System Design & Scalability', focus: 'Designing cloud rendering engines, asset synchronization, and high-performance document processing.' },
      { round: 'Manager / HR Round', focus: 'Long-term career aspirations, product passion, and cross-functional empathy.' }
    ],
    keyAdvice: 'Demonstrate deep understanding of language internals (memory management in C++ or JVM mechanics in Java) alongside solid algorithmic foundations.'
  }
};

export const CompanyKnowledgeBase = {
  /**
   * Retrieve structured RAG knowledge for a specific company name.
   * @param {string} companyName - Name of the target company
   * @returns {Object|null} Structured company insights object or null if not found
   */
  getCompanyInsights(companyName = '') {
    if (!companyName || typeof companyName !== 'string') return null;
    const normalized = companyName.toLowerCase().trim();

    for (const [key, data] of Object.entries(COMPANY_RAG_DATA)) {
      if (normalized.includes(key) || key.includes(normalized)) {
        return data;
      }
    }
    return null;
  },

  /**
   * Scan student query and target profile to inject relevant RAG facts into the prompt.
   * @param {string} userQuery - Student's question
   * @param {Object} studentContext - Normalized snapshot from ContextBuilder
   * @returns {string} Formatted RAG context block to append to the system prompt
   */
  enrichPromptWithCompanyData(userQuery = '', studentContext = {}) {
    const combinedText = `${userQuery} ${studentContext.dreamCompanies || ''}`.toLowerCase();
    const matchedCompanies = [];

    for (const [key, data] of Object.entries(COMPANY_RAG_DATA)) {
      if (combinedText.includes(key)) {
        matchedCompanies.push(data);
      }
    }

    if (matchedCompanies.length === 0) {
      return '';
    }

    const ragSummaries = matchedCompanies.map(c => `
#### **${c.name} (${c.tier}) — Verified RAG Knowledge**
- **Core Cultural Principles**: ${c.coreValues.join(', ')}
- **Interview Rounds**:
${c.interviewRounds.map(r => `  * ${r.round}: ${r.focus}`).join('\n')}
- **Architectural Advice**: ${c.keyAdvice}
`).join('\n');

    return `\n### Verified RAG Company Knowledge Base\nIncorporate the following verified company hiring facts directly into your guidance:\n${ragSummaries}\n`;
  },

  /**
   * Return a list of all supported RAG companies.
   * @returns {Array<string>} List of company names
   */
  getSupportedCompanies() {
    return Object.values(COMPANY_RAG_DATA).map(c => c.name);
  }
};
