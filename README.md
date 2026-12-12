# rock-paper-scissors

A console-based Rock Paper Scissors game built with vanilla JavaScript. Players compete against the computer over 5 rounds directly in the browser console.

## Live Demo
[View the live site here](https://priyanshu-wq-ux.github.io/rock-paper-scissors/)

## Features
- **5-Round Gameplay:** Tracks human and computer scores across five consecutive rounds and announces an overall winner.
- **Input Validation:** Handles case-insensitive inputs (e.g., `rock`, `ROCK`, `RocK`), trims whitespace, and re-prompts on invalid entries.
- **Graceful Exit:** Safely exits the game loop if the user cancels the browser prompt.

## How to Run
1. Clone or download this repository.
2. Open `index.html` in any web browser.
3. Open the browser's Developer Tools (`F12` or `Ctrl + Shift + I` / `Cmd + Option + I`) and switch to the **Console** tab to view round results and final scores.
4. Enter `rock`, `paper`, or `scissors` in the prompt dialog when asked.

## Project Structure
- `index.html` – Entry point that loads the game script.
- `script.js` – Contains the core game logic (`getComputerChoice`, `getHumanChoice`, `playRound`, and `playGame`).
