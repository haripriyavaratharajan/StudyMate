import express from 'express';
import { getPlanner, generateAIPlan, toggleTask, getAnalyticsOverview } from '../controllers/plannerController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/plan', getPlanner);
router.post('/plan/generate', generateAIPlan);
router.put('/tasks/:taskId/toggle', toggleTask);
router.get('/analytics', getAnalyticsOverview);

export default router;
