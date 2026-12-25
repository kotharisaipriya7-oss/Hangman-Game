// Words and hints
const words = [
    { word: "python", hint: "A popular programming language" },
    { word: "intern", hint: "A temporary job to gain experience" },
    { word: "coding", hint: "Writing instructions for computers" },
    { word: "laptop", hint: "A portable computer" },
    { word: "developer", hint: "Someone who builds software" }
];

const maxAttempts = 6;
const BASE_WIDTH = 240;
const BASE_HEIGHT = 280;

// HTML elements
const hangmanCanvas = document.getElementById("hangman-canvas");
const ctx = hangmanCanvas.getContext("2d");
const wordDisplay = document.querySelector(".word-display");
const keyboard = document.querySelector(".keyboard");
const hintText = document.querySelector(".hint-text b");
const guessesText = document.querySelector(".guesses-text b");

const gameModal = document.querySelector(".game-modal");
const modalTitle = document.querySelector(".game-modal h4");
const modalText = document.querySelector(".game-modal p");
const playAgainBtn = document.querySelector(".play-again");

// Game state
let secretWord = "";
let lastWord = "";
let attempts = 0;
let isGameOver = false;
let modalTimeoutId = null;

// Scale canvas cleanly for high-DPI displays
function syncCanvasResolution() {
    const dpr = window.devicePixelRatio || 1;
    hangmanCanvas.width = BASE_WIDTH * dpr;
    hangmanCanvas.height = BASE_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// Draw hangman stages (0 = gallows only, 1..6 = head, body, arms, legs)
function drawHangman(stage) {
    ctx.clearRect(0, 0, BASE_WIDTH, BASE_HEIGHT);
    ctx.strokeStyle = "#1f2328";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const paths = [
        // Stage 0: Gallows base, vertical post, top beam, rope
        () => {
            ctx.moveTo(30, 250);
            ctx.lineTo(150, 250);
            ctx.moveTo(110, 250);
            ctx.lineTo(110, 30);
            ctx.lineTo(55, 30);
            ctx.lineTo(55, 60);
        },
        // Stage 1: Head
        () => ctx.arc(55, 82, 22, 0, Math.PI * 2),
        // Stage 2: Body
        () => {
            ctx.moveTo(55, 104);
            ctx.lineTo(55, 170);
        },
        // Stage 3: Left arm
        () => {
            ctx.moveTo(55, 122);
            ctx.lineTo(25, 148);
        },
        // Stage 4: Right arm
        () => {
            ctx.moveTo(55, 122);
            ctx.lineTo(85, 148);
        },
        // Stage 5: Left leg
        () => {
            ctx.moveTo(55, 170);
            ctx.lineTo(28, 212);
        },
        // Stage 6: Right leg
        () => {
            ctx.moveTo(55, 170);
            ctx.lineTo(82, 212);
        }
    ];

    for (let i = 0; i <= Math.min(stage, paths.length - 1); i++) {
        ctx.beginPath();
        paths[i]();
        ctx.stroke();
    }
}

// Pick a word without repeating the immediately previous word
function pickNextWord() {
    if (words.length <= 1) return words[0];
    const pool = words.filter(item => item.word.toLowerCase() !== lastWord);
    return pool[Math.floor(Math.random() * pool.length)];
}

// Create on-screen keyboard
function createKeyboard() {
    keyboard.innerHTML = "";
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
        const button = document.createElement("button");
        button.type = "button";
        button.innerText = letter;
        button.dataset.letter = letter;
        button.setAttribute("aria-label", `Guess letter ${letter.toUpperCase()}`);

        button.addEventListener("click", () => handleGuess(letter, button));
        keyboard.appendChild(button);
    }
}

// Enable or disable all keyboard buttons
function setKeyboardDisabled(disabled) {
    keyboard.querySelectorAll("button").forEach(button => {
        button.disabled = disabled;
    });
}

// Update drawing and incorrect guesses counter
function updateAttempts() {
    guessesText.innerText = `${attempts} / ${maxAttempts}`;
    drawHangman(Math.min(attempts, maxAttempts));
}

// Start or restart game
function startGame() {
    clearTimeout(modalTimeoutId);
    modalTimeoutId = null;

    const chosen = pickNextWord();
    secretWord = chosen.word.toLowerCase();
    lastWord = secretWord;
    hintText.innerText = chosen.hint;

    attempts = 0;
    isGameOver = false;
    updateAttempts();
    setKeyboardDisabled(false);
    gameModal.classList.remove("show");

    wordDisplay.innerHTML = '<li class="letter"></li>'.repeat(secretWord.length);
}

// Handle guessed letters
function handleGuess(letter, button) {
    if (isGameOver || button.disabled) return;

    button.disabled = true;
    const boxes = wordDisplay.querySelectorAll(".letter");

    if (secretWord.includes(letter)) {
        [...secretWord].forEach((char, index) => {
            if (char === letter) {
                boxes[index].innerText = char;
                boxes[index].classList.add("guessed");
            }
        });
    } else {
        attempts++;
        updateAttempts();
    }

    const won = [...boxes].every(box => box.classList.contains("guessed"));

    if (won) {
        endGame(true);
    } else if (attempts >= maxAttempts) {
        endGame(false);
    }
}

// End game and show modal
function endGame(won) {
    isGameOver = true;
    setKeyboardDisabled(true);

    modalTitle.innerText = won ? "Congratulations!" : "Game Over!";
    modalText.innerHTML = won
        ? `You guessed the correct word: <b>${secretWord}</b>`
        : `The correct word was: <b>${secretWord}</b>`;

    clearTimeout(modalTimeoutId);
    modalTimeoutId = setTimeout(() => {
        gameModal.classList.add("show");
        playAgainBtn.focus();
    }, 500);
}

// Physical keyboard support (A-Z to guess, Enter to restart when modal is open)
document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const key = event.key.toLowerCase();

    if (isGameOver && key === "enter") {
        event.preventDefault(); // stops the focused Play Again button from also firing a click
        startGame();
        return;
    }

    if (/^[a-z]$/.test(key) && !isGameOver) {
        const button = keyboard.querySelector(`button[data-letter="${key}"]`);
        if (button && !button.disabled) {
            handleGuess(key, button);
        }
    }
});

// Keep canvas sharp if display scaling changes
window.addEventListener("resize", () => {
    syncCanvasResolution();
    drawHangman(Math.min(attempts, maxAttempts));
});

// Play Again button
playAgainBtn.addEventListener("click", startGame);

// Initialize game
syncCanvasResolution();
createKeyboard();
startGame();