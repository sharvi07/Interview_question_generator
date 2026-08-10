import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function buildPrompt(topic, difficulty, count) {
  return `Generate ${count} interview questions on the topic "${topic}" for a ${difficulty}-level candidate.
For each question provide the question and a brief answer hint (1-2 sentences).
Return ONLY valid JSON, structured exactly as:
[{ "question": "...", "hint": "..." }]
No markdown formatting, no code fences, no extra commentary.`;
}

// Strips accidental code fences / stray text so JSON.parse doesn't choke
function extractJSON(text) {
  const cleaned = text.replace(/```json|```/g, '').trim();
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start === -1 || end === -1) {
    throw new Error('AI response did not contain a JSON array.');
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

function mockQuestions(topic, difficulty, count) {
  // Used automatically when no OPENAI_API_KEY is set, so the app is runnable/demoable out of the box.
  return Array.from({ length: count }, (_, i) => ({
    question: `[DEMO MODE - no API key set] Sample ${difficulty} ${topic} question #${i + 1}`,
    hint: 'Set OPENAI_API_KEY in server/.env to get real AI-generated questions.'
  }));
}

export async function fetchQuestionsFromAI(topic, difficulty, count) {
  if (!openai) {
    return mockQuestions(topic, difficulty, count);
  }

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are an assistant that outputs only valid JSON, nothing else.' },
      { role: 'user', content: buildPrompt(topic, difficulty, count) }
    ],
    temperature: 0.7
  });

  const raw = completion.choices[0]?.message?.content || '';
  const parsed = extractJSON(raw);

  if (!Array.isArray(parsed)) {
    throw new Error('Parsed AI response was not an array.');
  }

  return parsed
    .filter(q => q && typeof q.question === 'string' && typeof q.hint === 'string')
    .slice(0, count);
}
