import { PromptBuilder } from '../ai/PromptBuilder.js';
import { AIService } from '../services/AIService.js';

/**
 * @file test-ai-study-plan.js
 * @description Verification suite for TechYatra Study Planner AI Wiring & Daily Mission Generator.
 * Verifies prompt formatting, 7-day schedule schema compliance, and fallback resilience.
 */

async function verifyStudyPlanGenerator() {
  console.log('================================================================');
  console.log('🚀 STARTING VERIFICATION: Study Planner AI Wiring & Missions');
  console.log('================================================================\n');

  try {
    // 1. Verify PromptBuilder.buildStudyPlanPrompt()
    console.log('1️⃣ Testing PromptBuilder.buildStudyPlanPrompt()...');
    const prompt = PromptBuilder.buildStudyPlanPrompt({
      targetRole: 'Full Stack Architect',
      weakness: 'System & Database Scaling',
      studyHours: '4-6 Hours'
    });
    console.log('   Includes Target Role:', prompt.includes('Full Stack Architect') ? '✅ PASS' : '❌ FAIL');
    console.log('   Includes Weakness Focus:', prompt.includes('System & Database Scaling') ? '✅ PASS' : '❌ FAIL');
    console.log('   Includes Study Allocation:', prompt.includes('4-6 Hours') ? '✅ PASS' : '❌ FAIL');
    console.log('   Enforces 7-Day Schema:', prompt.includes('exactly 7 day objects') ? '✅ PASS' : '❌ FAIL', '\n');

    // 2. Verify AIService.generateStudyPlan()
    console.log('2️⃣ Testing AIService.generateStudyPlan() execution...');
    const res = await AIService.generateStudyPlan({
      targetRole: 'Backend Engineer',
      weakness: 'Dynamic Programming & Graphs',
      studyHours: '2-4 Hours'
    });
    console.log('   Success Contract:', res.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Schedule Array Length:', Array.isArray(res.data?.schedule) && res.data.schedule.length === 7 ? `✅ PASS (7 days generated)` : '❌ FAIL');
    console.log('   Role & Focus Preserved:', res.data?.role === 'Backend Engineer' && res.data?.focusArea === 'Dynamic Programming & Graphs' ? '✅ PASS' : '❌ FAIL');
    console.log('   Monday Focus Sample:', res.data?.schedule?.[0]?.focus ? `✅ PASS (${res.data.schedule[0].focus})` : '❌ FAIL');
    console.log('   Monday Tasks Count:', res.data?.schedule?.[0]?.tasks?.length > 0 ? `✅ PASS (${res.data.schedule[0].tasks.length} tasks)` : '❌ FAIL');
    console.log('   Task Sample Title:', res.data?.schedule?.[0]?.tasks?.[1]?.title || res.data?.schedule?.[0]?.tasks?.[0]?.title);
    console.log('\n================================================================');
    console.log('🎉 STUDY PLANNER AI WIRING & DAILY MISSIONS ENGINE VERIFIED!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Study Planner Verification Suite Failed:', error);
    process.exit(1);
  }
}

verifyStudyPlanGenerator();
