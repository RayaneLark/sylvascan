import express from 'express';
import analysisController from '../controllers/analysis.controller.js';

const router = express.Router();

// POST /api/analysis - Analyze a website
router.post('/', analysisController.analyzeWebsite.bind(analysisController));

// GET /api/analysis/history - Retrieve history
router.get('/history', analysisController.getHistory.bind(analysisController));

export default router;