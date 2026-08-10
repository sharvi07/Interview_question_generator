import { useState } from 'react';

export default function QuestionCard({ index, question, hint }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
      <p className="font-medium text-slate-900">
        {index + 1}. {question}
      </p>
      <button
        onClick={() => setShowHint((prev) => !prev)}
        className="mt-2 text-sm text-slate-600 hover:text-slate-900 underline underline-offset-2"
      >
        {showHint ? 'Hide Hint' : 'Show Hint'}
      </button>
      {showHint && (
        <p className="mt-2 text-sm text-slate-600 bg-slate-50 rounded-lg p-3">
          {hint}
        </p>
      )}
    </div>
  );
}
