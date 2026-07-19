import express from 'express';
import { getCodingProfiles, saveCodingProfiles } from '../controllers/codingProfileController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCodingProfiles)
  .post(protect, saveCodingProfiles);

export default router;
