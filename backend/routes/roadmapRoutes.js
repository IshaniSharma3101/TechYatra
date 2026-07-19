import express from 'express';
import { getRoadmap, saveRoadmap, updatePhaseProgress } from '../controllers/roadmapController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getRoadmap)
  .post(protect, saveRoadmap);

router.put('/phase', protect, updatePhaseProgress);

export default router;
