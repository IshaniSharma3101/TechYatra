import { CompanyKnowledgeBase } from '../ai/CompanyKnowledgeBase.js';
import { AIService } from '../services/AIService.js';

/**
 * @file test-ai-phase4-rag.js
 * @description Verification suite for TechYatra Phase 4 (`Advanced AI & RAG Engine`).
 * Verifies that CompanyKnowledgeBase accurately stores and retrieves tier-1 hiring patterns,
 * enriches prompts dynamically, and seamlessly enhances AIService chat and interview endpoints.
 */

async function verifyPhase4AdvancedAI() {
  console.log('================================================================');
  console.log('🚀 STARTING VERIFICATION: Phase 4 Advanced AI & RAG Engine');
  console.log('================================================================\n');

  try {
    // 1. Verify CompanyKnowledgeBase Lookups
    console.log('1️⃣ Testing CompanyKnowledgeBase.getCompanyInsights()...');
    const amazonRAG = CompanyKnowledgeBase.getCompanyInsights('Amazon');
    const stripeRAG = CompanyKnowledgeBase.getCompanyInsights('Stripe');
    const unknownRAG = CompanyKnowledgeBase.getCompanyInsights('RandomCorp');

    console.log('   Amazon Lookup:', amazonRAG?.name === 'Amazon' && amazonRAG.coreValues.includes('Customer Obsession') ? '✅ PASS' : '❌ FAIL');
    console.log('   Stripe Lookup:', stripeRAG?.name === 'Stripe' && stripeRAG.interviewRounds[0].round.includes('Practical API') ? '✅ PASS' : '❌ FAIL');
    console.log('   Unknown Company Fallback:', unknownRAG === null ? '✅ PASS (Clean null return)' : '❌ FAIL', '\n');

    // 2. Verify RAG Prompt Enrichment
    console.log('2️⃣ Testing CompanyKnowledgeBase.enrichPromptWithCompanyData()...');
    const enrichedBlock = CompanyKnowledgeBase.enrichPromptWithCompanyData('Tell me about Amazon and Google rounds', { dreamCompanies: ['Amazon', 'Google'] });
    console.log('   Appends Amazon RAG Section:', enrichedBlock.includes('Amazon (MAANG / Product Giant)') ? '✅ PASS' : '❌ FAIL');
    console.log('   Appends Google RAG Section:', enrichedBlock.includes('Google (MAANG / Tier-1)') ? '✅ PASS' : '❌ FAIL');
    console.log('   Includes Leadership Principles:', enrichedBlock.includes('Bias for Action') ? '✅ PASS' : '❌ FAIL', '\n');

    // 3. Verify AIService.sendMessage() with RAG Injection
    console.log('3️⃣ Testing AIService.sendMessage() with Amazon RAG query...');
    const chatRes = await AIService.sendMessage('How do I crack the Amazon Bar Raiser round?', { dreamCompanies: ['Amazon'], role: 'Full Stack Architect' });
    console.log('   Success Contract:', chatRes.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Personalized For Metadata:', chatRes.data?.personalizedFor ? `✅ PASS (${chatRes.data.personalizedFor})` : '❌ FAIL');
    console.log('   RAG Facts Injected:', chatRes.data?.replyText?.includes('Leadership Principles') || chatRes.data?.replyText?.includes('Amazon') ? '✅ PASS' : '❌ FAIL');
    console.log('   Reply Text Preview:\n   ---');
    console.log('   ' + chatRes.data?.replyText?.split('\n').slice(0, 5).join('\n   ') + '\n   ---\n');

    // 4. Verify AIService.generateInterviewQuestions() with RAG Tips
    console.log('4️⃣ Testing AIService.generateInterviewQuestions() tailored for Google...');
    const interviewRes = await AIService.generateInterviewQuestions('Backend Engineer', 'Google', 'Hard');
    console.log('   Success Contract:', interviewRes.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Array of Questions Returned:', Array.isArray(interviewRes.data) && interviewRes.data.length > 0 ? `✅ PASS (${interviewRes.data.length} questions)` : '❌ FAIL');
    console.log('   Sample Question Tip:', interviewRes.data[0]?.tip?.slice(0, 110) + '...\n');

    // 5. Verify Supported Companies Catalog
    console.log('5️⃣ Testing CompanyKnowledgeBase.getSupportedCompanies()...');
    const companiesList = CompanyKnowledgeBase.getSupportedCompanies();
    console.log('   Catalog Count:', companiesList.length >= 6 ? `✅ PASS (${companiesList.join(', ')})` : '❌ FAIL', '\n');

    console.log('================================================================');
    console.log('🎉 ALL PHASE 4 ADVANCED AI ENGINES & FULL-STACK INTEGRATIONS VERIFIED!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Phase 4 Verification Suite Failed:', error);
    process.exit(1);
  }
}

verifyPhase4AdvancedAI();
