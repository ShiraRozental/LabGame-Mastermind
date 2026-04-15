# LabGame – Color Formula Challenge

**LabGame** is an interactive logic-based web game where the player acts as a scientist trying to discover a secret color formula. This project was developed during my first year of software engineering studies to practice complex UI logic, state management, and array manipulation.

## Features

* **Multiple Difficulty Levels**: Easy, Medium, and Hard, which dynamically adjust the pool of available colors for the formula.
* **Dynamic UI & Animations**: Interactive test-tube filling logic and CSS-based visual feedback.
* **Persistent Session**: Uses `localStorage` to maintain player data and game settings across different pages.
* **Visual Rewards**: Integrated `canvas-confetti` library to provide a rewarding "victory celebration" experience for the user.

## Core Logic (How it works)

The game engine is built on a robust comparison algorithm within `gameJS.js`:

* **Formula Generation**: At the start of each session, the system generates a random 4-color array from the available pool based on the chosen difficulty.
* **Array Comparison Algorithm**: When a user submits a guess, the engine performs a two-pass check:
    1. **Exact Match**: Identifies colors that match both the value and the specific index (Position & Color correct).
    2. **Partial Match**: Identifies remaining colors that exist in the formula but are currently in the wrong position.
* **Feedback Loop**: Results are translated into a visual feedback array (Green/Orange/Empty), which is then shuffled (Randomized) to ensure the player knows *what* they got right, but not the specific positions, maintaining the game's challenge.

## How to Play

1. Open `start.html` in a modern browser.
2. Enter your name and choose a difficulty level in the settings page.
3. Click the color tubes to populate your formula guess.
4. Click **"Check Formula"** to receive feedback and view your progress in the attempts table.
5. Solve the formula within 8 attempts to win!

## Main Files

* `gameJS.js` – Core game engine and array-matching logic.
* `LabGame.html` – Main game interface and DOM structure.
* `home.js` / `homePage.html` – Navigation, user input, and level selection.
* `start.html` – Animated entry point with logo swapping logic.

## How to Contribute

1. Fork the repository.
2. Create a new branch: `git checkout -b my-feature`.
3. Commit your changes: `git commit -am 'Add new feature'`.
4. Push to the branch: `git push origin my-feature`.
5. Open a Pull Request.

## License

MIT License – Feel free to use and learn from this code!