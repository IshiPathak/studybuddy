# 🌸 StudyBuddy

A cozy pixel-themed AI study companion that lives in Chrome’s side panel.

## ✨ Features

- AI chat that can use the webpage you’re on, a website link, or a PDF/TXT file
- Summaries, study notes, flashcards and quizzes
- Copy, TXT and PDF export
- Pomodoro timer with sounds and a study pet

## 💖 Why I Built This

I wanted one place for everything I use while studying, instead of constantly switching between websites and tabs.

## 🛠 Tech Stack

React, Vite, Chrome Extensions API (Manifest V3), Express, Groq API (GPT-OSS 120B)

## 🚀 Run It Yourself

```bash
git clone https://github.com/IshiPathak/studybuddy.git
cd studybuddy
npm install
npm install --prefix server
```

Create `server/.env`:

```env
GROQ_API_KEY=your_groq_api_key
```

Create `.env.local` in the project root:

```env
VITE_API_URL=http://localhost:3000
```

Start the server and keep it running:

```bash
cd server
npm start
```

In a second terminal, from the project root:

```bash
npm run build
```

Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and select the `dist` folder.

## 🌱 Future Ideas

- Study streaks, focus music, and more themes and pets
- Chat history and cloud sync
- YouTube summaries, image text reading and spaced repetition

## ⚠️ Limits

StudyBuddy runs on free plans, so the first reply can be slow, daily usage is limited and only the first part of long documents is read.

## 🔒 Privacy

See [PRIVACY.md](PRIVACY.md).