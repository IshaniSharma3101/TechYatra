import express from 'express';
import { getCompanyProgress, saveCompanyProgress, updateSkillStatus } from '../controllers/companyController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCompanyProgress)
  .post(protect, saveCompanyProgress);

router.put('/skill', protect, updateSkillStatus);

export default router;
