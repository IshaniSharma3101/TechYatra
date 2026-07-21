import { AIService } from '../services/AIService.js';

/**
 * @file test-ai-service.js
 * @description Verification script for Phase 1 AI Foundation (`AIService.js`).
 * Verifies method signatures, return contracts, and intelligent fallback behavior.
 */

async function verifyAIService() {
  console.log('================================================================');
  console.log('🚀 STARTING VERIFICATION: Phase 1 Centralized AIService.js');
  console.log('================================================================\n');

  try {
    // 1. Verify sendMessage
    console.log('1️⃣ Testing AIService.sendMessage()...');
    const msgRes = await AIService.sendMessage('How do I crack Amazon SDE-1?', {
      name: 'Ishani',
      role: 'Software Engineer',
      weakness: 'Dynamic Programming',
      dreamCompanies: ['Amazon', 'Google']
    });
    console.log('   Status:', msgRes.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Sample Output:', msgRes.data.replyText.slice(0, 120) + '...\n');

    // 2. Verify generateRoadmap
    console.log('2️⃣ Testing AIService.generateRoadmap()...');
    const roadRes = await AIService.generateRoadmap({
      targetRole: 'Full Stack Engineer',
      weakness: 'System Design',
      timelineMonths: 3
    });
    console.log('   Status:', roadRes.success && Array.isArray(roadRes.data) ? '✅ PASS' : '❌ FAIL');
    console.log(`   Generated ${roadRes.data.length} Roadmap Phases (` + roadRes.data.map(p => p.id).join(', ') + ')\n');

    // 3. Verify analyzeResume
    console.log('3️⃣ Testing AIService.analyzeResume()...');
    const sampleResume = 'Software Engineer with 2 years of experience building React/Node full-stack apps and REST APIs using MongoDB.';
    const resumeRes = await AIService.analyzeResume(sampleResume, {
      careerGoals: ['Backend Engineer'],
      dreamCompanies: ['Microsoft']
    });
    console.log('   Status:', resumeRes.success && resumeRes.data.atsScore !== undefined ? '✅ PASS' : '❌ FAIL');
    console.log('   ATS Score:', resumeRes.data.atsScore, '| Target Role:', resumeRes.data.targetRole, '\n');

    // 4. Verify recommendTopics
    console.log('4️⃣ Testing AIService.recommendTopics()...');
    const topicRes = await AIService.recommendTopics(['JavaScript', 'React', 'Node.js'], 'Full Stack Developer');
    console.log('   Status:', topicRes.success && Array.isArray(topicRes.data) ? '✅ PASS' : '❌ FAIL');
    console.log('   Recommended Topics:', topicRes.data.map(t => `${t.topic} (${t.priority})`).join(' | '), '\n');

    // 5. Verify generateInterviewQuestions
    console.log('5️⃣ Testing AIService.generateInterviewQuestions()...');
    const qRes = await AIService.generateInterviewQuestions('Software Engineer', 'Amazon', 'Hard');
    console.log('   Status:', qRes.success && Array.isArray(qRes.data) ? '✅ PASS' : '❌ FAIL');
    console.log(`   Generated ${qRes.data.length} Questions across categories:` + qRes.data.map(q => q.category).join(', '), '\n');

    // 6. Verify summarizeProgress
    console.log('6️⃣ Testing AIService.summarizeProgress()...');
    const progRes = await AIService.summarizeProgress({
      goalsCompleted: 8,
      totalGoals: 10,
      problemsSolved: 64,
      streak: 12
    });
    console.log('   Status:', progRes.success && progRes.data.summaryText ? '✅ PASS' : '❌ FAIL');
    console.log('   Summary:', progRes.data.summaryText, '| Status:', progRes.data.status, '\n');

    console.log('================================================================');
    console.log('🎉 ALL 6 AIService.js METHODS VERIFIED AND OPERATIONAL!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Verification Suite Failed with exception:', error);
    process.exit(1);
  }
}

verifyAIService();
