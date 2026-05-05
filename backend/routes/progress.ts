import express from 'express';
import { getProgress, getAnalytics, markTopicComplete, startTopic } from '../controllers/progressController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.get('/', authenticateToken, getProgress);
router.get('/analytics', authenticateToken, getAnalytics);
router.post('/topic-complete', authenticateToken, markTopicComplete);
router.post('/topic-start', authenticateToken, startTopic);

export default router;
