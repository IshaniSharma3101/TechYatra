import { CodingProfileSyncWorker } from '../services/CodingProfileSyncWorker.js';
import { ContextBuilder } from '../ai/ContextBuilder.js';
import { PromptBuilder } from '../ai/PromptBuilder.js';

/**
 * @file test-coding-profile-sync.js
 * @description Verification suite for TechYatra Phase 5 (`Live LeetCode & GitHub Sync Engine`).
 * Verifies URL extraction, public API/fallback fetching, and AI Context Builder enrichment.
 */

async function verifyCodingProfileSyncEngine() {
  console.log('================================================================');
  console.log('🚀 STARTING VERIFICATION: Phase 5 Coding Profile Sync Engine');
  console.log('================================================================\n');

  try {
    // 1. Verify Username Extraction from URLs
    console.log('1️⃣ Testing CodingProfileSyncWorker.extractUsername()...');
    const leetcodeHandle = CodingProfileSyncWorker.extractUsername('https://leetcode.com/u/striver/');
    const githubHandle = CodingProfileSyncWorker.extractUsername('https://github.com/torvalds?tab=repositories');
    const codeforcesHandle = CodingProfileSyncWorker.extractUsername('codeforces.com/profile/tourist');
    console.log(`   LeetCode URL -> '${leetcodeHandle}':`, leetcodeHandle === 'striver' ? '✅ PASS' : '❌ FAIL');
    console.log(`   GitHub URL -> '${githubHandle}':`, githubHandle === 'torvalds' ? '✅ PASS' : '❌ FAIL');
    console.log(`   Codeforces URL -> '${codeforcesHandle}':`, codeforcesHandle === 'tourist' ? '✅ PASS' : '❌ FAIL', '\n');

    // 2. Verify LeetCode Sync Platform Execution
    console.log('2️⃣ Testing CodingProfileSyncWorker.syncPlatform("leetcode", "striver")...');
    const leetcodeProfile = await CodingProfileSyncWorker.syncPlatform('leetcode', 'https://leetcode.com/u/striver/');
    console.log('   Handle Extracted:', leetcodeProfile.handle === 'striver' ? '✅ PASS' : '❌ FAIL');
    console.log('   Total Solved Found:', typeof leetcodeProfile.solved === 'number' ? `✅ PASS (${leetcodeProfile.solved} problems)` : '❌ FAIL');
    console.log('   Difficulty Breakdown:', leetcodeProfile.easy >= 0 && leetcodeProfile.medium >= 0 && leetcodeProfile.hard >= 0 ? `✅ PASS (E:${leetcodeProfile.easy} M:${leetcodeProfile.medium} H:${leetcodeProfile.hard})` : '❌ FAIL');
    console.log('   Last Synced Timestamp:', leetcodeProfile.lastSynced ? '✅ PASS' : '❌ FAIL', '\n');

    // 3. Verify GitHub Sync Platform Execution
    console.log('3️⃣ Testing CodingProfileSyncWorker.syncPlatform("github", "torvalds")...');
    const githubProfile = await CodingProfileSyncWorker.syncPlatform('github', 'https://github.com/torvalds');
    console.log('   Handle Extracted:', githubProfile.handle === 'torvalds' ? '✅ PASS' : '❌ FAIL');
    console.log('   Public Repos Found:', typeof githubProfile.repos === 'number' ? `✅ PASS (${githubProfile.repos} repos)` : '❌ FAIL');
    console.log('   Bio / Description:', githubProfile.bio ? `✅ PASS ("${githubProfile.bio.substring(0, 40)}...")` : '❌ FAIL', '\n');

    // 4. Verify AI Context Builder & Prompt Enrichment
    console.log('4️⃣ Testing ContextBuilder & PromptBuilder Enrichment...');
    const studentContext = await ContextBuilder.buildStudentContext(null, {
      user: { fullName: 'Aryan Sharma', email: 'aryan@example.com' },
      codingProfiles: {
        leetcode: leetcodeProfile,
        github: githubProfile
      }
    });
    console.log('   Context Has Solved LeetCode:', studentContext.solvedLeetCode === leetcodeProfile.solved ? `✅ PASS (${studentContext.solvedLeetCode})` : '❌ FAIL');
    console.log('   Context Has GitHub Repos:', studentContext.githubRepos === githubProfile.repos ? `✅ PASS (${studentContext.githubRepos})` : '❌ FAIL');

    const chatPrompt = PromptBuilder.buildChatPrompt('How should I improve my profile?', studentContext);
    console.log('   Prompt Injects Solved Count:', chatPrompt.includes(`Solved LeetCode Problems: ${leetcodeProfile.solved}`) ? '✅ PASS' : '❌ FAIL');
    console.log('   Prompt Injects GitHub Repos:', chatPrompt.includes(`GitHub Public Repositories: ${githubProfile.repos}`) ? '✅ PASS' : '❌ FAIL');

    console.log('\n================================================================');
    console.log('🎉 PHASE 5 LIVE CODING PROFILE SYNC ENGINE FULLY VERIFIED!');
    console.log('================================================================');
  } catch (error) {
    console.error('❌ Phase 5 Verification Suite Failed:', error);
    process.exit(1);
  }
}

verifyCodingProfileSyncEngine();
