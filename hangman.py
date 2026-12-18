"""
Hangman Game - console version (CodeAlpha Python Internship, Task 1)

Rules:
  - The computer picks a random word from a small list of 5 words.
  - The player guesses one letter at a time.
  - The player loses after 6 incorrect guesses.
"""

import random

WORDS = ["python", "intern", "coding", "laptop", "developer"]
MAX_INCORRECT = 6


def show_progress(word, guessed_letters):
    """Return the word with unguessed letters hidden, e.g. 'p _ t _ o n'."""
    return " ".join(letter if letter in guessed_letters else "_" for letter in word)


def get_guess(guessed_letters):
    """Ask until the player enters a single new letter, then return it."""
    while True:
        guess = input("Guess a letter: ").strip().lower()

        if len(guess) != 1 or not guess.isalpha():
            print("Please enter exactly one letter (a-z).")
        elif guess in guessed_letters:
            print(f"You already guessed '{guess}'. Try a different letter.")
        else:
            return guess


def play_hangman():
    word = random.choice(WORDS)
    guessed_letters = set()
    incorrect_guesses = 0

    print("=== HANGMAN ===")
    print(f"I'm thinking of a word with {len(word)} letters.")
    print(f"You can make up to {MAX_INCORRECT} incorrect guesses.\n")

    while incorrect_guesses < MAX_INCORRECT:
        print(show_progress(word, guessed_letters))
        print(f"Guessed letters: {' '.join(sorted(guessed_letters)) or 'none'}")
        print(f"Incorrect guesses left: {MAX_INCORRECT - incorrect_guesses}")

        guess = get_guess(guessed_letters)
        guessed_letters.add(guess)

        if guess in word:
            print(f"Good guess! '{guess}' is in the word.\n")
        else:
            incorrect_guesses += 1
            print(f"Sorry, '{guess}' is not in the word.\n")

        if all(letter in guessed_letters for letter in word):
            print(show_progress(word, guessed_letters))
            print(f"Congratulations, you won! The word was '{word}'.")
            return

    print(f"Game over! You ran out of guesses. The word was '{word}'.")


if __name__ == "__main__":
    try:
        play_hangman()
    except (KeyboardInterrupt, EOFError):
        print("\nGame exited. Goodbye!")
