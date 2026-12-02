# AI Interview Question Generator

An AI-powered web app that generates interview questions (with hints) for a chosen topic and difficulty level.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Axios
- **Backend:** Node.js, Express
- **AI:** OpenAI API (`gpt-4o-mini`), configured in `server/services/aiService.js`

## Project Structure

```
Interview_question_generator/
├── client/    # React (Vite) frontend, runs on port 5173
└── server/    # Express backend, runs on port 5000
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- An OpenAI API key with billing credit (platform.openai.com)

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
```

Open `server/.env` and set your key on one line, with no quotes or spaces:

```
OPENAI_API_KEY=your-openai-key-here
```

Then start the server:

```bash
npm run dev
```

The backend runs on http://localhost:5000.

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies `/api` requests to the backend through `vite.config.js`.

## How It Works

1. Pick a **topic** and a **difficulty**, then click **Generate New Set**.
2. The frontend sends a request to `POST /api/interview-questions`.
3. The backend validates the topic and difficulty against a fixed list, builds a prompt, and calls OpenAI.
4. The response is parsed into a list of questions with hints, which the UI displays. Click **Show Hint** on a question to reveal its hint.

##Live mode vs. demo mode
Live mode (default when a key is set): With a valid OPENAI_API_KEY in server/.env, every click on Generate New Set calls OpenAI and returns fresh, real interview questions with hints for the selected topic and difficulty.
Demo mode (fallback only): If OPENAI_API_KEY is missing, the backend returns clearly labeled placeholder questions (for example, "[DEMO MODE - no API key set] Sample Intermediate Python question #1") instead of failing. This lets you work on the frontend without a key.


## Security Notes

- **Never commit your API key.** Keep it only in `server/.env`, which must be listed in `.gitignore`. `.env.example` is tracked by git, so never put a real key in it.
- If a key is ever exposed, revoke it in the OpenAI dashboard and create a new one.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Still see "[DEMO MODE]" after adding a key | Check that the key is in `server/.env` (not `.env.example`), that the file is saved, and restart the backend. The server reads `.env` only at startup. |
| `EADDRINUSE` on port 5000 | An old backend is still running. Run `lsof -ti :5000 \| xargs kill -9`, then start the backend again. On macOS, also check that AirPlay Receiver isn't using port 5000. |
| Quota or billing error from OpenAI | Add credit under Billing in the OpenAI dashboard. |
| Blank page or network error in the browser | Make sure both the backend (port 5000) and frontend (port 5173) are running. |

## Known Limitations

- No retry or backoff on AI calls. A single failed call shows an error to the user.
- No rate limiting or authentication on `/api/interview-questions`.
- No structured-output or JSON mode. Responses are parsed best-effort by `extractJSON` in `aiService.js`, which extracts the content between the first `[` and the last `]`.
- Topic and difficulty are validated against a fixed list but are inserted directly into the prompt, so the app is not hardened against prompt injection in general.
- Switching to another provider (such as Gemini) requires changing the SDK call in `aiService.js`, not just the model name.

## Future Improvements

- Use OpenAI JSON or structured output mode for reliable parsing
- Add retries with backoff and rate limiting
- Add more topics and a custom topic input
- Let users save or export question sets
