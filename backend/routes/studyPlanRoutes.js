import express from 'express';
import { getStudyPlan, saveStudyPlan, toggleTaskCompletion } from '../controllers/studyPlanController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getStudyPlan)
  .post(protect, saveStudyPlan);

router.put('/task', protect, toggleTaskCompletion);

export default router;
