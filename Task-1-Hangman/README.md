# Task 1 – Hangman Game

A word-guessing game built as part of the CodeAlpha Python Internship.

## Versions

- **Python version:** A terminal game that selects a word and lets the player guess one letter at a time.
- **Web version:** A browser game with an on-screen and physical keyboard, hints, a hangman drawing, and a Play Again option.

## Technologies

- Python
- HTML
- CSS
- JavaScript

## Run the Python version

1. Install Python 3.
2. Open a terminal in this folder.
3. Run:

```bash
python hangman.py
```

## Run the web version

Open `index.html` in a web browser. Keep `Hangman.css` and `Hangman.js` in the same folder so the page can load its styling and game logic.

## Game rules

- Guess one letter at a time.
- Repeated guesses are disabled in the web version and rejected in the Python version.
- The player can make up to six incorrect guesses.
- Guess all the letters before the attempts run out to win.
