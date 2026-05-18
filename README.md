# CodePilot 🚀

> AI-powered code explainer — paste any code, get a beginner-friendly line-by-line breakdown.

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React + Vite, Tailwind CSS, Monaco Editor |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB + Mongoose (optional)       |
| AI       | OpenAI GPT-3.5-turbo                |

---

## Project Structure

```
CodePilot/
├── client/                  # React frontend
│   └── src/
│       ├── components/      # Navbar, CodeEditor, ExplanationPanel, LoadingSpinner
│       ├── pages/           # Home.jsx
│       ├── services/        # api.js (Axios calls)
│       ├── hooks/           # useExplain.js (state logic)
│       ├── constants.js     # Languages, default code
│       └── App.jsx
│
└── server/                  # Express backend
    ├── routes/              # explainRoutes.js
    ├── controllers/         # explainController.js
    ├── services/            # openaiService.js
    ├── models/              # Explanation.js (MongoDB schema)
    ├── utils/               # db.js (MongoDB connection)
    └── server.js
```

---

## Setup Instructions

### 1. Clone / open the project

```bash
cd CodePilot
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URI=mongodb://localhost:27017/codepilot
```

**Get your OpenAI API key:**
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Paste it as `OPENAI_API_KEY` in `.env`

**MongoDB (optional):**
- Install MongoDB locally: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (free cloud): https://www.mongodb.com/atlas
- The app works fine without MongoDB — explanations just won't be saved

### 3. Frontend Setup

```bash
cd client
npm install
```

`client/.env` is already configured:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the App

Open two terminals:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# App runs on http://localhost:5173
```

Open http://localhost:5173 in your browser.

---

## How It Works

### Frontend ↔ Backend Communication
- `src/services/api.js` uses **Axios** to send `POST /api/explain` with `{ language, code }`
- The custom hook `useExplain.js` manages loading/error/result state
- Components stay clean — they just call the hook

### Monaco Editor
- `@monaco-editor/react` renders a VS Code-like editor in the browser
- Supports syntax highlighting for JS, Python, Java, C++, TypeScript
- Configured with dark theme, line numbers, word wrap

### OpenAI Integration
- `server/services/openaiService.js` builds a prompt instructing GPT to explain code line-by-line in beginner-friendly language
- Uses `gpt-3.5-turbo` with `temperature: 0.4` for consistent, clear responses
- Returns markdown-formatted text

### Loading & Error States
- Button shows spinner and "Analyzing..." while waiting
- Button is disabled during loading to prevent duplicate requests
- Errors from the API are shown inline in the explanation panel
- `react-hot-toast` shows toast notifications for copy/clear actions

---

## API Reference

### `POST /api/explain`

**Request:**
```json
{
  "language": "javascript",
  "code": "const x = 5;"
}
```

**Response:**
```json
{
  "explanation": "## Line-by-line Explanation\n\n..."
}
```

**Error Response:**
```json
{
  "error": "Both 'language' and 'code' are required."
}
```

---

## MongoDB Schema (History Feature)

```js
{
  language: String,    // e.g. "javascript"
  code: String,        // the submitted code
  explanation: String, // AI response
  createdAt: Date,     // auto-generated
  updatedAt: Date      // auto-generated
}
```

Explanations are automatically saved when MongoDB is connected. The app works without it.
