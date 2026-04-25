# 🚦 PilaPal — AI Queue Chaos Resolver

A hackathon-ready full-stack app that uses **Gemini AI** to analyze Filipino queue situations and give you the best move.

---

## Stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Frontend | React + TypeScript (Vite)     |
| Backend  | NestJS                        |
| AI       | Google Gemini (`gemini-1.5-flash`) |

---

## Setup

### 1. Add your Gemini API key

Edit `backend/.env`:
```
GEMINI_API_KEY=your_actual_api_key_here
```

### 2. Run the Backend

```bash
cd backend
npm run start:dev
# Runs on http://localhost:3000
```

### 3. Run the Frontend

```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### 4. Open in browser

Go to → **http://localhost:5173**

---

## API Endpoint

```
POST http://localhost:3000/queue-resolver/resolve

Body:
{
  "situation": "Mahaba pila sa registrar. Need ko COR pero may class ako 1PM."
}
```

---

## Response Shape

```json
{
  "isComplete": true,
  "urgency": "High",
  "missingDetails": [],
  "followUpQuestions": [],
  "temporaryAdvice": "...",
  "bestMove": "...",
  "reason": "...",
  "script": "...",
  "checklist": ["..."],
  "fallbackPlan": ["..."],
  "optionalMessage": "..."
}
```
