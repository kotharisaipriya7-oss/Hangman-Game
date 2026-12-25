# CodeAlpha Tasks

This repository contains Python internship tasks completed for the **CodeAlpha Python Internship**.

## Task 1: Hangman Game

A classic Hangman word-guessing game implemented in two versions:

1. **Python console version** (`hangman.py`) — the main internship task submission, built to the task requirements.
2. **Web version** (`index.html`, `Hangman.css`, `Hangman.js`) — an additional browser-based version with an on-screen keyboard and a drawn hangman.

## Task 2: Stock Portfolio Tracker

A beginner-friendly stock portfolio tracker that lets users enter stock symbols and quantities, then calculates the total investment using predefined stock prices.

- **Technologies:** HTML, CSS, and JavaScript.
- **Project folder:** [Stock Portfolio Tracker](Stock-Portfolio-Tracker/)

## Task 3: Basic Chatbot

A simple rule-based chatbot that matches user messages with predefined responses. The browser version is built using HTML, CSS, and JavaScript, with a Python console version also included.

- **Technologies:** HTML, CSS, JavaScript, and Python.
- **Source code:** [Task-3-Basic-Chatbot](Task-3-Basic-Chatbot/)
- **Live demo:** [Try the Basic Chatbot](https://kotharisaipriya7-oss.github.io/codealpha_tasks/Task-3-Basic-Chatbot/)

## Links

- **GitHub repository:** [CodeAlpha Tasks](https://github.com/kotharisaipriya7-oss/codealpha_tasks)
- **Task 1 live demo:** [Play Hangman](https://kotharisaipriya7-oss.github.io/codealpha_tasks/)

## Python Console Version — Task 1

### Task Scope

- Uses a small list of 5 predefined words (no file or API).
- Allows up to 6 incorrect guesses.
- Uses basic console input and output (no graphics or audio).

### Features

- Randomly selects one word from: `python`, `intern`, `coding`, `laptop`, and `developer`.
- Displays word progress after each guess (for example, `p _ t _ o n`).
- Displays guessed letters and the number of incorrect guesses remaining.
- Validates input: accepts one letter at a time, converts uppercase input to lowercase, and rejects numbers and repeated letters. Repeated guesses do not reduce the remaining attempts.
- Displays a win or lose message and reveals the word.

### How to Run

1. Install [Python 3](https://www.python.org/downloads/) (version 3.8 or newer).
2. Clone this repository:

   ```bash
   git clone https://github.com/kotharisaipriya7-oss/codealpha_tasks.git
   cd codealpha_tasks
   ```

3. Run the console game:

   ```bash
   python hangman.py
   ```

   On some systems, use `python3 hangman.py`.

### Example

```text
=== HANGMAN ===
I'm thinking of a word with 6 letters.
You can make up to 6 incorrect guesses.

_ _ _ _ _ _
Guessed letters: none
Incorrect guesses left: 6
Guess a letter: p
Good guess! 'p' is in the word.
```

## Task 1 Web Version (Extra)

The browser version includes an on-screen keyboard, a hint for each word, a drawn hangman, and a **Play Again** button. It uses the same five words and the same limit of six incorrect guesses as the Python console version.

- **Technologies:** HTML5, CSS3, JavaScript, and the Canvas API.
- **How to run locally:** Open `index.html` in any modern web browser. No installation is required.
- **Live demo:** [Play Hangman](https://kotharisaipriya7-oss.github.io/codealpha_tasks/)

## About This Project

The idea and task requirements are based on the CodeAlpha internship. The code was developed with AI assistance (Claude) and then tested by me.
