import express from 'express';
import rateLimit from 'express-rate-limit';
import { getChatHistory, sendMentorMessage, clearChatHistory } from '../controllers/mentorController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

const mentorLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30,
  message: { success: false, message: 'Too many mentor messages sent, please slow down.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.route('/history')
  .get(protect, getChatHistory)
  .delete(protect, clearChatHistory);

router.post('/message', protect, mentorLimiter, sendMentorMessage);

export default router;
