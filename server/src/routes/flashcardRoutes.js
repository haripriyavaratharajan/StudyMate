import express from 'express';
import { getFlashcards, generateFlashcards, reviewFlashcard } from '../controllers/flashcardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getFlashcards).post(generateFlashcards);
router.put('/:id/review', reviewFlashcard);

export default router;
