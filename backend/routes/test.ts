import express from 'express';
import { generateTest, submitTest, getTests, getTestDetails } from '../controllers/testController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.post('/generate', authenticateToken, generateTest);
router.post('/submit', authenticateToken, submitTest);
router.get('/', authenticateToken, getTests);
router.get('/:testId', authenticateToken, getTestDetails);

export default router;
