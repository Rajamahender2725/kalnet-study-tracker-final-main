# 🔥 KALNET AI Study Topic Explainer

A full-stack web app built with **Next.js**, **TypeScript**, and **Tailwind CSS** that helps students maintain daily study habits AND get AI-powered explanations for any topic.

## Live Demo
> https://your-project.vercel.app

---

## Features

- ✅ **Mark "I Studied Today"** — one click to log your study session
- 🔥 **Streak Counter** — resets if you miss a day
- 📊 **Total study days** and last studied date
- 📖 **Full study history** page (newest first)
- 🤖 **AI Topic Explainer** — powered by Claude AI (Anthropic)
- 🚫 Prevents duplicate entries for the same day

---

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | Next.js 14 (App Router) |
| Backend    | Next.js API Routes      |
| Language   | TypeScript              |
| Styling    | Tailwind CSS            |
| AI         | Anthropic Claude API    |
| Storage    | Browser localStorage    |
| Deployment | Vercel                  |

---

## Project Structure

```
app/
├── dashboard/        → Home page with streak stats & study button
├── explain/          → AI topic explainer page
├── history/          → Full study history list
├── api/
│   └── explain/      → POST - Get AI explanation for a topic
lib/
└── streakLogic.ts    → Pure streak calculation functions
```

---

## How Streak Logic Works

1. When you click **"I Studied Today"**, today's date is saved in localStorage.
2. Streak = consecutive days studied going backwards from today.
3. If there's a gap of more than 1 day, the streak resets to 0.
4. You cannot mark the same day twice.

**Example:**
```
10 March → Studied ✅  
11 March → Studied ✅  
12 March → Studied ✅  
Streak = 3

13 March → Missed ❌  
14 March → Studied ✅  
Streak resets to = 1
```

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Rajamahender2725/kalnet-streak-tracker.git
cd kalnet-streak-tracker
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your Anthropic API key
Create a `.env.local` file:
```
ANTHROPIC_API_KEY=your_api_key_here
```
Get your API key at: https://console.anthropic.com

### 4. Run development server
```bash
npm run dev
```
Open http://localhost:3000

---

## Deployment on Vercel

1. Push code to GitHub
2. Go to https://vercel.com → Import repository
3. Add environment variable: `ANTHROPIC_API_KEY = your_key`
4. Click **Deploy**

---

## API Reference

### `POST /api/explain`
Get AI explanation for a study topic.

**Request:**
```json
{ "topic": "Photosynthesis" }
```

**Response:**
```json
{ "explanation": "Photosynthesis is the process by which..." }
```
