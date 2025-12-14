# THINKNOW Quiz Application

## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Quiz Questions](#quiz-questions)
- [File Structure](#file-structure)
- [CSS Overview](#css-overview)
- [JavaScript Overview](#javascript-overview)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview
**THINKNOW Quiz** is a fully client-side interactive quiz application. Users can:

- Sign up and log in
- Attempt a timed multiple-choice quiz
- Review and edit answers before submission
- View their score with a detailed answer breakdown

The app uses `localStorage` to store users and sessions, and loads quiz questions from a JSON file for easy customization.

---

## Features
- **Authentication**
  - Sign-up with validation
  - Login with error handling
  - Success/error feedback messages
- **Quiz**
  - Timed questions (15 seconds per question)
  - One question per page
  - Next / Back navigation
  - Highlighted selected answers
  - Finish quiz and review answers
- **Review**
  - Edit answers directly from the review page
  - Clear display of answered and unanswered questions
- **Score**
  - Total points display
  - Detailed breakdown showing correct and wrong answers
  - Option to restart quiz
---

## Technologies Used
- **HTML5** – Structure of the app  
- **JavaScript** – Quiz logic, authentication, timer, DOM manipulation  
- **LocalStorage** – Storing user data and session  
- **JSON** - Quiz data storage and dynamic loading

---

## Project Structure

Quiz app/

├── index.html        # Main HTML structure

├── style.css         # Complete styling system

├── script.js         # Application logic

├── questions.json    # Quiz questions data

└── README.md         # Project documentation

## How to use 

1. Open the app in your browser.

2. Sign Up or Login.

3. Attempt the quiz:

- Timer counts down 15 seconds per question

- Navigate with Next / Back buttons

4. Finish the quiz and review answers.

5. Edit answers if needed.

6. Submit to view final score.

7. View answer breakdown and optionally restart the quiz.

## CSS Overview

- Gradient background for body

- Cards for auth, quiz, review, and score sections

- Modern button styles for actions, finish, breakdown, and restart

- Responsive layouts and spacing

- Review and breakdown styled for clarity with correct/wrong highlighting

- Timer and quiz progress visually prominent

- Classes like .ans-correct, .ans-wrong, .ans-notanswered for feedback

## JavaScript Overview

-renderApp() – Main function for switching between modes

-renderAuth(tab) – Renders login/signup forms

-renderQuiz() – Displays questions, answers, navigation buttons

-startTimer() / stopTimer() – Handles countdown per question

-renderReview() – Displays all answers with edit buttons

-renderScore() – Calculates and displays final score with breakdown

-localStorage used for persisting users and current session






   ```bash
   git clone https://github.com/your-username/thinknow-q
