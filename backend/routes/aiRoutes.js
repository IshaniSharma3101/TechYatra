import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import {
  aiChat,
  aiGenerateRoadmap,
  aiAnalyzeResume,
  aiRecommendTopics,
  aiInterviewQuestions,
  aiSummarizeProgress,
  aiGenerateStudyPlan,
  aiEvaluateAnswer,
} from '../controllers/aiController.js';

/**
 * @file aiRoutes.js
 * @description API Routes for TechYatra (`Phases 1-4, Study Planner & Mock Arena`).
 * Secures all endpoints with JWT authentication (`protect`) and delegates requests to `aiController.js`.
 */

const router = express.Router();

router.post('/chat', protect, aiChat);
router.post('/roadmap', protect, aiGenerateRoadmap);
router.post('/resume', protect, aiAnalyzeResume);
router.post('/topics', protect, aiRecommendTopics);
router.post('/questions', protect, aiInterviewQuestions);
router.post('/progress', protect, aiSummarizeProgress);
router.post('/study-plan', protect, aiGenerateStudyPlan);
router.post('/daily-missions', protect, aiGenerateStudyPlan);
router.post('/evaluate-answer', protect, aiEvaluateAnswer);

export default router;
