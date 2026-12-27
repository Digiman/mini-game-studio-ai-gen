# 🧩 Neon Sudoku

A single-file HTML/JS Sudoku game with a built-in puzzle generator (solver + symmetry removal), notes/pencil marks, hints, undo, and best-time tracking per difficulty.

## Features

- **4 Difficulties** — Easy / Medium / Hard / Expert, each with more blank cells
- **Built-in Generator** — solves a random grid, then removes cells symmetrically while guaranteeing a unique solution
- **Notes / Pencil Marks** — toggle notes mode to jot down candidate numbers in a cell
- **Auto Notes** — fills every empty cell's notes with valid candidates (history is undoable as one batch; enables notes mode)
- **Copy / Paste Puzzle** — export the current puzzle+solution as an `NS1:<difficulty>:<81-digit puzzle>:<81-digit solution>` string to the clipboard, or paste one to load and play it
- **Error Highlighting** — wrong entries are highlighted in red; mistakes are counted
- **Timer** — tracks your solving time
- **Hint** — reveals the correct value for the selected cell
- **Undo** — step back through placements, erasures, hints, and Auto Notes batches
- **Keyboard + Number Pad** — place numbers with keys 1–9 or on-screen buttons
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper (select, place, error, erase, hint, win)
- **Persistent Best Times** — saved per difficulty in `localStorage`

## Controls

| Key / Action | Result |
|---|---|
| **1–9** | Place number in selected cell |
| **Del / Backspace** | Erase selected cell |
| **↑ ↓ ← →** | Move selection |
| **N** | Toggle notes mode |
| **A** | Auto Notes (fill candidates) |
| **H** | Reveal hint for selected cell |
| **Z** | Undo last action |
| **On-screen** | Number pad + Undo / Notes / Hint / Erase / Auto Notes / Copy / Paste |

## Scoring

Your time is recorded on completion. The best (fastest) time is saved per difficulty under `mg_sudoku_best_<difficulty>` and shown in the HUD (legacy `sudoku_best_<difficulty>` keys are read once and migrated).

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM (9×9 table grid)
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_sudoku_best_easy` / `mg_sudoku_best_medium` / `mg_sudoku_best_hard` / `mg_sudoku_best_expert`)

## File

```
games/sudoku.html
```

## Possible Enhancements

- "Guess" branching mode with conflict detection
- Shift+number to place a note directly
- Custom color themes for givens/errors
- Mistake limit mode / hardcore scoring
