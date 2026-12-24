# 🌸 StudyBuddy

A cozy pixel-themed AI study companion built as a **Chrome Side Panel Extension** to make studying more organized, interactive, and enjoyable.

StudyBuddy combines AI-powered learning tools, webpage analysis, document support, and productivity features in one place, so you can focus on learning without constantly switching between tabs.

---

## 📷 Preview

> Add screenshots or a short demo GIF here.

---

## ✨ Features

### AI Study Assistant

Generate study material from:

- PDF files
- Text notes
- Website URLs
- The webpage you're currently viewing

AI-powered tools include:

- Smart Summaries
- Study Notes
- Flashcards
- Quiz Generation
- Concept Explanations
- Current Webpage Analysis
- Markdown Rendering
- Clickable Learning Resources
- Copy to Clipboard
- Export as TXT
- Export as PDF

### Productivity

- Pomodoro Study Timer
- Study & Break Completion Sounds
- Clean, distraction-free workspace

### Design

- Cozy pastel pixel-inspired UI
- Simple and minimal interface
- Built directly into Chrome's side panel

---

## 🛠 Tech Stack

- React
- Vite
- JavaScript
- HTML & CSS
- Chrome Extensions API
- Groq API (Llama 3.3 70B)

---

## 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/IshiPathak/studybuddy.git
```

Move into the project

```bash
cd studybuddy
```

Install dependencies

```bash
npm install
```

Create a `server/.env` file (API key stays on the backend — never in the browser)

```env
GROQ_API_KEY=your_groq_api_key
```

Create a `.env.local` file in the project root (points the extension at the backend)

```env
VITE_API_URL=https://studybuddy-api-h7s7.onrender.com
```

Run the development server

```bash
npm run dev
```

Build the extension

```bash
npm run build
```

Then open **chrome://extensions**, enable **Developer Mode**, click **Load unpacked**, and select the generated `dist` folder.

---

## 📌 Features

- AI Chat Assistant
- Current Webpage Reader
- Website URL Reader
- PDF Support
- TXT Support
- Smart Summaries
- Study Notes
- Flashcards
- Quiz Generator
- Markdown Rendering
- Learning Resource Links
- Copy, TXT & PDF Export
- Pomodoro Timer

---

## 🌱 Possible Future Improvements

- Study Streaks
- Focus Music & Ambient Sounds
- Multiple Themes & Pets
- User Accounts & Cloud Sync
- AI Chat History
- YouTube Video Summaries
- Highlight & Explain Selected Text
- OCR Support for Images
- Spaced Repetition Flashcards

---

## 💖 Why I Built This

I wanted one place for everything I use while studying instead of constantly switching between different websites and tabs.

StudyBuddy brings together AI-powered learning tools, document support, webpage analysis, and a built-in Pomodoro timer inside a Chrome side panel, making studying more organized, interactive, and enjoyable.
