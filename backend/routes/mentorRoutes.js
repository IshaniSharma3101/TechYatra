import express from 'express';
import { getChatHistory, sendMentorMessage, clearChatHistory } from '../controllers/mentorController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/history')
  .get(protect, getChatHistory)
  .delete(protect, clearChatHistory);

router.post('/message', protect, sendMentorMessage);

export default router;
