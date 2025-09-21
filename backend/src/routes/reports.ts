import express from 'express';
import { generateReport } from '../controllers/reportController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.post('/generate-report', authenticateToken, generateReport);

export default router;