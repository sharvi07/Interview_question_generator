# AI-Powered Interview Question Generator

Full-stack app: React + Tailwind + Axios frontend, Express backend, OpenAI for question generation.

## Structure

```
AI-Interview-Generator/
  client/   React (Vite) frontend
  server/   Express backend
```

## Setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
# edit .env and add your OPENAI_API_KEY
npm run dev
```

Runs on `http://localhost:5000`. **Without an API key set, the backend runs in demo mode** and returns clearly-labeled placeholder questions instead of failing — useful for wiring up the frontend before you have a key.

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Runs on `http://localhost:5173` and proxies `/api` requests to the backend (see `vite.config.js`).

## Notes / things to check before you demo this

- **Model choice**: uses `gpt-4o-mini`. Swap in `services/aiService.js` if you want a different model or Gemini instead — the Gemini SDK call shape is different, so that's not a one-line swap.
- **No retry/backoff** on the AI call. A single transient failure surfaces as an error toast to the user. Fine for a demo, not production-grade.
- **No rate limiting or auth** on the `/api/interview-questions` endpoint — anyone who can reach the server can burn through your OpenAI quota. Add basic rate limiting before deploying this anywhere public.
- **JSON parsing from the model is best-effort** (`extractJSON` in `aiService.js` strips code fences and slices between `[` and `]`). It's not using OpenAI's structured-output/JSON-mode feature, which would be more robust — worth switching to `response_format: { type: "json_object" }` if you hit parsing failures in practice.
- Difficulty/topic validation is enforced server-side against a fixed list, so it can't be used to inject arbitrary prompt content via those two fields — but the topic/difficulty strings are still interpolated directly into the prompt, so this isn't hardened against prompt injection generally.
