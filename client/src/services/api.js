import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

export async function generateInterviewQuestions(topic, difficulty) {
  const response = await api.post('/interview-questions', { topic, difficulty });
  return response.data;
}

export default api;
