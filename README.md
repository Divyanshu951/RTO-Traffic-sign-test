# 🚦 The Traffic Sign Quiz

A simple and interactive React-based quiz application to test your knowledge of traffic signs.

---

## 📌 Overview

**The Traffic Sign Quiz** is a timed multiple-choice quiz built with React.
Users answer traffic sign questions one at a time, earn points for correct answers, and see their progress in real-time.

---

## ✨ Features

- 🧠 20 Multiple Choice Questions
- ⏳ Countdown Timer for each question
- 📊 Live Score Tracking
- 📍 Question Progress Indicator (e.g., Question 11 / 20)
- 🏁 Finish Screen with Final Score
- 🔄 Next Button Navigation
- 🖼️ Support for Question Images

---

## 🖥️ Example Question Screen

```
Question: 11 / 20
Points: 1 / 20

WHAT DOES THIS SIGN MEAN?

- BARRIER AHEAD
- DANGEROUS DIP
- MEN AT WORK
- MAJOR ROAD AHEAD

Timer: 05:08
```

---

## 🛠️ Tech Stack

- React (Functional Components)
- useReducer for State Management
- useEffect for Timer Logic
- CSS for Styling

---

## 📁 Project Structure

```
src/
  components/
    App.js
    Question.js
    Options.js
    Timer.js
    NextButton.js
    FinishScreen.js
    Progress.js
    Loader.js
    Error.js
    ...
  data.js
  index.js
  index.css

public/
  images/
  questions.json
```

---

## 🧩 How It Works

1. The app loads question data.
2. Each question displays:
   - Question text
   - Image (if available)
   - Multiple answer options

3. A timer counts down per question.
4. When time runs out:
   - Automatically moves to the next question.

5. At the end:
   - Final score is displayed.

---

## 🚀 How to Run the Project

```bash
npm install
npm start
```

App runs on:

```
http://localhost:3000
```

---

## 🎯 Future Improvements

- Add difficulty levels
- Add sound effects
- Store high scores
- Randomize questions per session
- Add leaderboard

---

## 📜 License

This project is for educational purposes.

---

Built with focus on clean state management and scalable structure.
