# 🧩 Sokoban

Push-box puzzle game with 5 levels, undo support, move/push counters, best-move records, and keyboard controls.

## Features

- **5 Levels** — Increasing difficulty
- **Move & Push Counters** — Track every step and every box push
- **Best Moves per Level** — Saved in `localStorage` (`mg_sokoban_best_1` … `mg_sokoban_best_5`) and shown as ★ New Best on win
- **Level Select** — Jump directly to any of the 5 levels; completed levels are marked
- **Undo** — Step back through your moves (restores push count too)
- **Reset** — Restart the current level
- **Win Detection** — All boxes on goals = level complete
- **Sound Effects** — Inline Web Audio `sfx()` for moves and level completion
- **Keyboard Controls** — Arrow keys or WASD, plus touch d-pad on mobile

## Controls

| Key | Action |
|---|---|
| **↑ ↓ ← →** or **W A S D** | Move player |
| **Z** | Undo last move |
| **R** | Reset level |

| Button | Action |
|---|---|
| **↩ Undo** | Step back |
| **🔄 Reset** | Restart level |
| **◀ Prev / Next ▶** | Change level |
| **1–5** | Jump to a specific level |

## File

```
games/sokoban.html
```
