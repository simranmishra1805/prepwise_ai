import express from 'express';
import { startInterview, chatInterview, endInterview, getSessionHistory, getSessionDetails } from '../controllers/aiController';

const router = express.Router();

router.post('/start', startInterview);
router.post('/chat', chatInterview);
router.post('/end', endInterview);
router.get('/history/:userId', getSessionHistory);
router.get('/session/:sessionId', getSessionDetails);

export default router;
