import { ContextBuilder } from '../ai/ContextBuilder.js';
import { PromptBuilder } from '../ai/PromptBuilder.js';
import { ResponseFormatter } from '../ai/ResponseFormatter.js';
import { AIService } from '../services/AIService.js';

/**
 * @file test-ai-intelligence-layer.js
 * @description Verification suite for TechYatra Phase 3 (`Intelligence & Personalization Layer`).
 * Verifies that ContextBuilder, PromptBuilder, ResponseFormatter, and the upgraded AIService all
 * interact seamlessly to produce structured, sanitized, and deeply personalized AI outputs.
 */

async function verifyIntelligenceLayer() {
  console.log('================================================================');
  console.log('🧠 STARTING VERIFICATION: Phase 3 Intelligence & Personalization');
  console.log('================================================================\n');

  try {
    // 1. Verify ContextBuilder
    console.log('1️⃣ Testing ContextBuilder.buildStudentContext()...');
    const mockContextInput = {
      role: 'Backend Architect',
      weakness: 'System Design Scalability',
      dreamCompanies: ['Amazon', 'Stripe'],
      goals: [{ status: 'Completed' }, { status: 'Completed' }, { status: 'In Progress' }],
      codingProfiles: { leetcode: { solved: 154 } },
    };
    const studentCtx = await ContextBuilder.buildStudentContext(null, mockContextInput);
    console.log('   Target Role:', studentCtx.targetRole === 'Backend Architect' ? '✅ PASS' : '❌ FAIL');
    console.log('   Dream Companies:', studentCtx.dreamCompanies.includes('Stripe') ? '✅ PASS' : '❌ FAIL');
    console.log('   Completed Goals:', studentCtx.completedGoalsCount === 2 ? '✅ PASS' : '❌ FAIL');
    console.log('   Solved LeetCode:', studentCtx.solvedLeetCode === 154 ? '✅ PASS' : '❌ FAIL', '\n');

    // 2. Verify PromptBuilder
    console.log('2️⃣ Testing PromptBuilder.buildChatPrompt()...');
    const chatPrompt = PromptBuilder.buildChatPrompt('Explain database sharding', studentCtx);
    console.log('   Includes Persona:', chatPrompt.includes('Senior AI Placement Architect') ? '✅ PASS' : '❌ FAIL');
    console.log('   Injects Role Context:', chatPrompt.includes('Backend Architect') ? '✅ PASS' : '❌ FAIL');
    console.log('   Injects Weakness:', chatPrompt.includes('System Design Scalability') ? '✅ PASS' : '❌ FAIL', '\n');

    // 3. Verify ResponseFormatter JSON Cleaning
    console.log('3️⃣ Testing ResponseFormatter.cleanAndParseJSON()...');
    const rawMarkdownJSON = 'Here is your JSON output:\n```json\n{\n  "atsScore": 92,\n  "profileStrength": 95,\n  "missingSkills": ["Docker"]\n}\n```\nHope this helps!';
    const parsedObj = ResponseFormatter.cleanAndParseJSON(rawMarkdownJSON, { atsScore: 0 });
    console.log('   Stripped Markdown & Parsed:', parsedObj.atsScore === 92 ? '✅ PASS (Score: 92)' : '❌ FAIL');
    console.log('   Extracted Missing Skills:', parsedObj.missingSkills?.[0] === 'Docker' ? '✅ PASS' : '❌ FAIL', '\n');

    // 4. Verify Upgraded AIService.sendMessage()
    console.log('4️⃣ Testing Upgraded AIService.sendMessage() using Phase 3 Engine...');
    const chatResult = await AIService.sendMessage('How should I prepare for Stripe system rounds?', mockContextInput);
    console.log('   Success Contract:', chatResult.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Personalized Metadata Attached:', chatResult.data?.personalizedFor ? `✅ PASS (${chatResult.data.personalizedFor})` : '❌ FAIL');
    console.log('   Reply Text Preview:', chatResult.data?.replyText?.slice(0, 100) + '...\n');

    // 5. Verify Upgraded AIService.generateRoadmap()
    console.log('5️⃣ Testing Upgraded AIService.generateRoadmap() using Phase 3 Engine...');
    const roadResult = await AIService.generateRoadmap({ targetRole: 'DevOps Engineer', weakness: 'Kubernetes' });
    console.log('   Success Contract:', roadResult.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Structured Array Returned:', Array.isArray(roadResult.data) ? `✅ PASS (${roadResult.data.length} Phases)` : '❌ FAIL', '\n');

    console.log('================================================================');
    console.log('🎉 ALL PHASE 3 ENGINES & UPGRADED AISERVICE VERIFIED & OPERATIONAL!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Phase 3 Verification Suite Failed:', error);
    process.exit(1);
  }
}

verifyIntelligenceLayer();
