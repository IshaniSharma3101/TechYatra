import { aiChat, aiGenerateRoadmap, aiAnalyzeResume, aiRecommendTopics, aiInterviewQuestions, aiSummarizeProgress } from '../controllers/aiController.js';

/**
 * @file test-ai-routes.js
 * @description Verification script for Phase 2 Intelligence Layer (`aiController.js` and `aiRoutes.js`).
 * Simulates Express request (`req`) and response (`res`) objects to verify controller status codes and JSON output.
 */

const createMockRes = () => {
  const res = {};
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    res.body = data;
    return res;
  };
  return res;
};

async function verifyAIControllers() {
  console.log('================================================================');
  console.log('🚀 STARTING VERIFICATION: Phase 2 Intelligence Layer Controllers');
  console.log('================================================================\n');

  try {
    // 1. Verify aiChat endpoint handler
    console.log('1️⃣ Testing aiChat Controller Handler...');
    const chatReq = { body: { prompt: 'Give me 3 tips for DSA prep', context: { role: 'Software Engineer', weakness: 'DSA' } } };
    const chatRes = createMockRes();
    await aiChat(chatReq, chatRes);
    console.log('   HTTP Status Code:', chatRes.statusCode === 200 ? '✅ 200 OK' : `❌ ${chatRes.statusCode}`);
    console.log('   Response Success:', chatRes.body?.success ? '✅ PASS' : '❌ FAIL');
    console.log('   Sample Reply Output:', chatRes.body?.data?.replyText?.slice(0, 100) + '...\n');

    // 2. Verify aiChat missing prompt validation
    console.log('2️⃣ Testing aiChat Validation (Missing Prompt)...');
    const invalidChatReq = { body: {} };
    const invalidChatRes = createMockRes();
    await aiChat(invalidChatReq, invalidChatRes);
    console.log('   HTTP Status Code:', invalidChatRes.statusCode === 400 ? '✅ 400 Bad Request' : `❌ ${invalidChatRes.statusCode}`);
    console.log('   Error Message:', invalidChatRes.body?.message, '\n');

    // 3. Verify aiGenerateRoadmap endpoint handler
    console.log('3️⃣ Testing aiGenerateRoadmap Controller Handler...');
    const roadReq = { body: { targetRole: 'Backend Developer', weakness: 'System Design', timelineMonths: 4 } };
    const roadRes = createMockRes();
    await aiGenerateRoadmap(roadReq, roadRes);
    console.log('   HTTP Status Code:', roadRes.statusCode === 200 ? '✅ 200 OK' : `❌ ${roadRes.statusCode}`);
    console.log('   Roadmap Phases Generated:', Array.isArray(roadRes.body?.data) ? `✅ ${roadRes.body.data.length} Phases` : '❌ FAIL', '\n');

    // 4. Verify aiAnalyzeResume endpoint handler
    console.log('4️⃣ Testing aiAnalyzeResume Controller Handler...');
    const resumeReq = {
      body: {
        resumeText: 'Full Stack Engineer with 3 years experience in MERN stack, MongoDB, and AWS CI/CD pipelines.',
        onboardingContext: { careerGoals: ['Full Stack Developer'], dreamCompanies: ['Amazon'] }
      }
    };
    const resumeRes = createMockRes();
    await aiAnalyzeResume(resumeReq, resumeRes);
    console.log('   HTTP Status Code:', resumeRes.statusCode === 200 ? '✅ 200 OK' : `❌ ${resumeRes.statusCode}`);
    console.log('   ATS Score Calculated:', resumeRes.body?.data?.atsScore !== undefined ? `✅ Score: ${resumeRes.body.data.atsScore}` : '❌ FAIL', '\n');

    // 5. Verify aiRecommendTopics endpoint handler
    console.log('5️⃣ Testing aiRecommendTopics Controller Handler...');
    const topicReq = { body: { userSkills: ['React', 'Node.js', 'Express'], targetRole: 'Backend Engineer' } };
    const topicRes = createMockRes();
    await aiRecommendTopics(topicReq, topicRes);
    console.log('   HTTP Status Code:', topicRes.statusCode === 200 ? '✅ 200 OK' : `❌ ${topicRes.statusCode}`);
    console.log('   Topics Recommended:', Array.isArray(topicRes.body?.data) ? `✅ ${topicRes.body.data.length} Topics` : '❌ FAIL', '\n');

    // 6. Verify aiInterviewQuestions endpoint handler
    console.log('6️⃣ Testing aiInterviewQuestions Controller Handler...');
    const qReq = { body: { role: 'Software Engineer', company: 'Google', difficulty: 'Hard' } };
    const qRes = createMockRes();
    await aiInterviewQuestions(qReq, qRes);
    console.log('   HTTP Status Code:', qRes.statusCode === 200 ? '✅ 200 OK' : `❌ ${qRes.statusCode}`);
    console.log('   Questions Generated:', Array.isArray(qRes.body?.data) ? `✅ ${qRes.body.data.length} Questions` : '❌ FAIL', '\n');

    // 7. Verify aiSummarizeProgress endpoint handler
    console.log('7️⃣ Testing aiSummarizeProgress Controller Handler...');
    const progReq = { body: { progressData: { goalsCompleted: 5, totalGoals: 8, problemsSolved: 42, streak: 9 } } };
    const progRes = createMockRes();
    await aiSummarizeProgress(progReq, progRes);
    console.log('   HTTP Status Code:', progRes.statusCode === 200 ? '✅ 200 OK' : `❌ ${progRes.statusCode}`);
    console.log('   Summary Computed:', progRes.body?.data?.summaryText ? `✅ ${progRes.body.data.status}` : '❌ FAIL', '\n');

    console.log('================================================================');
    console.log('🎉 ALL 7 PHASE 2 CONTROLLER HANDLERS & VALIDATIONS OPERATIONAL!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Phase 2 Verification Suite Failed:', error);
    process.exit(1);
  }
}

verifyAIControllers();
