# Hangman Game

Task 1 of the **CodeAlpha Python Internship**: a classic Hangman word-guessing game. The repository contains two versions:

1. **Python console version** (`hangman.py`): the task submission, built to the task scope.
2. **Web version** (`index.html`, `Hangman.css`, `Hangman.js`): an extra browser version of the same game with a drawn hangman.

## Links

- **GitHub repository:** [https://github.com/kotharisaipriya7-oss/Hangman-Game](https://github.com/kotharisaipriya7-oss/codealpha_tasks)
- **Live demo (web version):** [https://kotharisaipriya7-oss.github.io/Hangman-Game/](https://kotharisaipriya7-oss.github.io/codealpha_tasks/)

## Python Console Version

### Task scope
- A small list of 5 predefined words (no file or API)
- 6 incorrect guesses allowed
- Basic console input and output (no graphics or audio)

### Features
- Random word chosen from 5 words: `python`, `intern`, `coding`, `laptop`, `developer`
- Shows the word progress after each guess (e.g. `p _ t _ o n`)
- Shows guessed letters and the incorrect guesses left
- Input validation: accepts one letter at a time, ignores uppercase, rejects numbers and repeated letters (a repeated letter does not cost a guess)
- Win and lose messages that reveal the word

### How to run
1. Install [Python 3](https://www.python.org/downloads/) (3.8 or newer).
2. Download or clone this repository:
   ```bash
   git clone https://github.com/kotharisaipriya7-oss/Hangman-Game.git
   cd Hangman-Game
   ```
3. Run the game:
   ```bash
   python hangman.py
   ```
   (On some systems use `python3 hangman.py`.)

### Example
```
=== HANGMAN ===
I'm thinking of a word with 6 letters.
You can make up to 6 incorrect guesses.

_ _ _ _ _ _
Guessed letters: none
Incorrect guesses left: 6
Guess a letter: p
Good guess! 'p' is in the word.
```

## Web Version (extra)

A browser version of the same game with an on-screen keyboard, a hint for each word, a drawn hangman and a Play Again button. It uses the same 5 words and the same limit of 6 incorrect guesses as the Python version.

- **Technologies:** HTML5, CSS3, JavaScript (Canvas API)
- **How to run:** open `index.html` in any modern browser. No install needed.

## Project Structure


Hangman-Game/
├── hangman.py     # Python console version (Task 1)
├── index.html     # Web version: page structure
├── Hangman.css    # Web version: styling
├── Hangman.js     # Web version: game logic and drawing
├── README.md
└── .gitignore
```

## About This Project

The idea and task requirements are from the CodeAlpha internship. The code was written with AI assistance (Claude) and then tested by me.
