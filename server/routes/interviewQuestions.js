import express from 'express';
import { generateQuestions } from '../controllers/interviewController.js';

const router = express.Router();

// POST /api/interview-questions
router.post('/', generateQuestions);

export default router;
