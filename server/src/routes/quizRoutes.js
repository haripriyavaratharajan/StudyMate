import express from 'express';
import { generateQuiz, submitQuiz, getQuizzes } from '../controllers/quizController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/generate', generateQuiz);
router.post('/submit', submitQuiz);
router.get('/', getQuizzes);

export default router;
