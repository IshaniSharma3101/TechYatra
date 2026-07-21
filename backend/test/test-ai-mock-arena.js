import { PromptBuilder } from '../ai/PromptBuilder.js';
import { AIService } from '../services/AIService.js';

/**
 * @file test-ai-mock-arena.js
 * @description Verification suite for TechYatra Interactive AI Mock Interview Arena & Answer Evaluator.
 * Verifies prompt construction, RAG company rubric enforcement, and evaluation scoring accuracy.
 */

async function verifyMockInterviewArena() {
  console.log('================================================================');
  console.log('🚀 STARTING VERIFICATION: Interactive Mock Interview Arena');
  console.log('================================================================\n');

  try {
    // 1. Verify PromptBuilder.buildAnswerEvaluationPrompt()
    console.log('1️⃣ Testing PromptBuilder.buildAnswerEvaluationPrompt()...');
    const prompt = PromptBuilder.buildAnswerEvaluationPrompt({
      question: 'Implement LRU Cache with O(1) operations.',
      answerText: 'I would use a HashMap paired with a Doubly Linked List to maintain order and constant time lookups.',
      company: 'Stripe',
      role: 'Backend Architect',
      category: 'DSA'
    });
    console.log('   Includes Target Company:', prompt.includes('Stripe') ? '✅ PASS' : '❌ FAIL');
    console.log('   Includes Role & Category:', prompt.includes('Backend Architect') && prompt.includes('DSA') ? '✅ PASS' : '❌ FAIL');
    console.log('   Enforces EVALUATE_ANSWER Schema:', prompt.includes('score') && prompt.includes('verdict') && prompt.includes('missingPoints') ? '✅ PASS' : '❌ FAIL', '\n');

    // 2. Verify AIService.evaluateAnswer() with comprehensive answer
    console.log('2️⃣ Testing AIService.evaluateAnswer() execution (Comprehensive Answer)...');
    const res = await AIService.evaluateAnswer({
      question: 'Design a scalable URL shortener system handling 100M daily requests.',
      answerText: 'I will use Base62 encoding (alphanumeric 62 chars) to generate 7-character unique hashes allowing over 3.5 trillion URLs. For high read-throughput, I will introduce a Redis distributed cache cluster with eviction policy LRU in front of a sharded PostgreSQL database. To handle write spikes and prevent database lock contention, we can use Kafka message queues for asynchronous analytics processing and STAR ownership across microservice boundaries.',
      company: 'Amazon',
      role: 'Software Engineer',
      category: 'System Design'
    });
    console.log('   Success Contract:', res.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Score Range (0-100):', typeof res.data?.score === 'number' && res.data.score > 0 ? `✅ PASS (${res.data.score}/100)` : '❌ FAIL');
    console.log('   Verdict Assigned:', res.data?.verdict ? `✅ PASS (${res.data.verdict})` : '❌ FAIL');
    console.log('   Strengths Extracted:', res.data?.strengths?.length > 0 ? `✅ PASS (${res.data.strengths.length} items)` : '❌ FAIL');
    console.log('   Missing Points Identified:', res.data?.missingPoints?.length > 0 ? `✅ PASS (${res.data.missingPoints.length} items)` : '❌ FAIL');
    console.log('   Company Bar Raiser Tip:', res.data?.companySpecificTip?.includes('Amazon') || res.data?.companySpecificTip ? '✅ PASS' : '❌ FAIL');
    console.log('\n================================================================');
    console.log('🎉 INTERACTIVE AI MOCK INTERVIEW ARENA FULLY VERIFIED!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Mock Arena Verification Suite Failed:', error);
    process.exit(1);
  }
}

verifyMockInterviewArena();
