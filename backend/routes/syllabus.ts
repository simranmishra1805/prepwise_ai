import express from 'express';
import { generateSyllabus, getSyllabus, updateTopicStatus } from '../controllers/syllabusController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.post('/generate', authenticateToken, generateSyllabus);
router.get('/', authenticateToken, getSyllabus);
router.put('/topic-status', authenticateToken, updateTopicStatus);

export default router;
