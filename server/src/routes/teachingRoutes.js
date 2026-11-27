import express from 'express';
import { startTeaching, respondToCheck, getTeachingSession } from '../controllers/teachingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/start', startTeaching);
router.post('/respond', respondToCheck);
router.get('/current', getTeachingSession);

export default router;
