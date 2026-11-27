import express from 'express';
import { handleChat, getModels } from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', handleChat);
router.get('/models', getModels);

export default router;
