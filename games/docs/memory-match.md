# 🃏 Memory Match

A single-file HTML/JS card-flip matching game with timer, move counter, and configurable grid sizes.

## Features

- **Flip & Match** — Click cards to reveal emoji, match pairs to clear the board
- **3 Grid Sizes** — 4×4 (8 pairs), 6×6 (18 pairs), 8×8 (32 pairs)
- **Timer** — Tracks your completion time
- **Move Counter** — Counts every flip attempt
- **Best Time per Size** — Fastest completion per grid size saved in `localStorage` (`mg_memory_match_best_4`, `mg_memory_match_best_6`, `mg_memory_match_best_8`) and shown in the HUD / win overlay
- **Win Celebration** — Overlay with final stats and new-best indicator when all pairs are matched
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper (flip, match, mismatch, win)
- **Animations** — Smooth card flips and matched-pair glow effects

## Controls

| Action | Result |
|---|---|
| **Click card** | Flip it to reveal the emoji |
| **🔄 New Game** | Restart with same grid size |
| **4×4 / 6×6 / 8×8** | Cycle through grid sizes |

## Tech

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM elements with CSS transitions
- **Dependencies**: None
- **Storage**: `localStorage` (`mg_memory_match_best_4`, `mg_memory_match_best_6`, `mg_memory_match_best_8`)

## File

```
games/memory-match.html
```

## Possible Enhancements

- Additional card back themes / emoji packs
- Daily seeded board
- Best-moves tracking alongside best time