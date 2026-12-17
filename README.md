# Hangman Game

A browser-based Hangman game built with plain HTML, CSS, and JavaScript. Guess the hidden word one letter at a time before the drawing of the hangman is complete.

## Features

- 38 tech-themed words, each with a hint (never the same word twice in a row)
- On-screen A–Z keyboard **and** physical keyboard support
- Hangman drawn on an HTML canvas, one body part per wrong guess (6 allowed)
- Incorrect-guess counter
- Win / game-over popup with the answer revealed
- "Play Again" button, or press Enter after a round ends
- Responsive layout for desktop and mobile
- Sharp canvas drawing on high-DPI (Retina) screens

## Technologies Used

- HTML5
- CSS3 (Flexbox, media queries)
- JavaScript (ES6+, Canvas API)

No frameworks, libraries, or build tools are required.

## How to Run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/kotharisaipriya7-oss/Hangman-Game.git
   cd Hangman-Game
   ```
2. Open `index.html` in any modern web browser (double-click it).

## Project Structure

```
Hangman-Game/
├── index.html     # Page structure
├── Hangman.css    # Styling and responsive layout
├── Hangman.js     # Game logic and canvas drawing
├── README.md
└── .gitignore
```

## How to Add Your Own Words

Open `Hangman.js` and add an entry to the `words` array at the top:

```js
{ word: "example", hint: "Your hint here" }
```

## Live Demo (GitHub Pages)

After pushing, go to **Settings → Pages**, set the source to the `main` branch and `/ (root)`, and save. The game will be playable at `https://kotharisaipriya7-oss.github.io/Hangman-Game/`.
