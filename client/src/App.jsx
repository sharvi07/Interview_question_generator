import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import TopicDropdown from './components/TopicDropdown.jsx';
import DifficultyDropdown from './components/DifficultyDropdown.jsx';
import GenerateButton from './components/GenerateButton.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import QuestionCard from './components/QuestionCard.jsx';
import { generateInterviewQuestions } from './services/api.js';

export default function App() {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasGenerated, setHasGenerated] = useState(false);

  const canGenerate = topic && difficulty && !loading;

  async function handleGenerate() {
    if (!topic || !difficulty) return;
    setLoading(true);
    setError('');
    try {
      const data = await generateInterviewQuestions(topic, difficulty);
      setQuestions(data);
      setHasGenerated(true);
    } catch (err) {
      const message =
        err?.response?.data?.error || 'Failed to generate questions. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row gap-4 sm:items-end">
          <div className="flex-1">
            <TopicDropdown value={topic} onChange={setTopic} />
          </div>
          <div className="flex-1">
            <DifficultyDropdown value={difficulty} onChange={setDifficulty} />
          </div>
          <GenerateButton
            onClick={handleGenerate}
            disabled={!canGenerate}
            label={hasGenerated ? 'Generate New Set' : 'Generate Questions'}
          />
        </div>

        {loading && <LoadingSpinner />}

        {!loading && error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {!loading && !error && questions.length > 0 && (
          <div className="mt-6 flex flex-col gap-3">
            {questions.map((q, i) => (
              <QuestionCard key={i} index={i} question={q.question} hint={q.hint} />
            ))}
          </div>
        )}

        {!loading && !error && hasGenerated && questions.length === 0 && (
          <p className="mt-6 text-slate-500 text-sm">No questions returned. Try again.</p>
        )}
      </main>
    </div>
  );
}
