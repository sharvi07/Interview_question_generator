import { fetchQuestionsFromAI } from '../services/aiService.js';

const VALID_TOPICS = [
  'C++', 'Java', 'Python', 'JavaScript', 'React',
  'DBMS', 'Operating Systems', 'Computer Networks', 'SQL'
];
const VALID_DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export async function generateQuestions(req, res) {
  const { topic, difficulty, count } = req.body || {};

  if (!topic || !VALID_TOPICS.includes(topic)) {
    return res.status(400).json({
      error: `Invalid or missing "topic". Must be one of: ${VALID_TOPICS.join(', ')}`
    });
  }

  if (!difficulty || !VALID_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({
      error: `Invalid or missing "difficulty". Must be one of: ${VALID_DIFFICULTIES.join(', ')}`
    });
  }

  const questionCount = Number.isInteger(count) && count > 0 && count <= 10 ? count : 5;

  try {
    const questions = await fetchQuestionsFromAI(topic, difficulty, questionCount);
    return res.status(200).json(questions);
  } catch (err) {
    console.error('AI generation failed:', err.message);
    return res.status(502).json({
      error: 'Failed to generate questions from the AI provider. Please try again.'
    });
  }
}
