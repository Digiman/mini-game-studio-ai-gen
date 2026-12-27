# 💣 Minesweeper

Classic minesweeper with flood-fill reveal, flagging, and 3 difficulty levels.

## Features

- **Flood-Fill** — Clicking an empty cell reveals all connected empty cells (flagged cells are never auto-revealed by flood-fill)
- **Flagging** — Right-click to flag suspected mines
- **Chord Clicking** — Click a revealed number whose adjacent flag count matches it to reveal all remaining unflagged neighbors
- **3 Sizes** — 9×9 (10 mines), 12×12 (20 mines), 16×16 (40 mines)
- **Timer** — Tracks your completion time
- **Best Time per Size** — Fastest win per board size in `localStorage` (`mg_minesweeper_best_9`, `mg_minesweeper_best_12`, `mg_minesweeper_best_16`) shown in the HUD and win overlay
- **First-Click Safety** — The first click is always safe (mines placed after)
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper (reveal, flag, chord, win, lose)
- **Win/Lose Overlays** — Clear visual feedback with new-best indicator

## Controls

| Action | Result |
|---|---|
| **Left-click** | Reveal cell (or chord on a revealed number) |
| **Right-click** | Place/remove flag |
| **🔄 New Game** | Restart |
| **9×9 / 12×12 / 16×16** | Cycle difficulty |

## Tech

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM grid
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_minesweeper_best_9`, `mg_minesweeper_best_12`, `mg_minesweeper_best_16`)

## File

```
games/minesweeper.html
```

## Possible Enhancements

- No-guess mode
- Custom board size / mine count
- Best-moves or efficiency stats
- Long-press flagging for touch devices