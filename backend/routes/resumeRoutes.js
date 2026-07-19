import express from 'express';
import { getResumeAnalysis, saveResumeAnalysis } from '../controllers/resumeController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getResumeAnalysis)
  .post(protect, saveResumeAnalysis);

export default router;
