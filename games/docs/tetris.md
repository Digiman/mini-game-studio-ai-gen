# ⧫ Neon Tetris

A single-file HTML/JS implementation of the classic block-stacking arcade game with neon visuals, ghost piece, hold mechanic, 7-bag shuffle, and progressive speed ramping.

## Features

- **Classic Tetris** — 10×20 grid with 7 tetrominoes (I, J, L, O, S, T, Z)
- **Rotation with SRS-Style Wall Kicks** — clockwise (↑/W), counter-clockwise (Z), and 180° (X) rotations with kick offset tables for walls/floors
- **Ghost Piece** — highlights where the current piece will land
- **Hold Mechanic** — store a piece for later (one use per lock)
- **Next Queue** — see the upcoming piece
- **7-Bag Shuffle** — guarantees a fair distribution of pieces across the bag
- **DAS / ARR Tuning** — adjustable Delayed Auto Shift (60–300ms) and Auto Repeat Rate (10–120ms) sliders, persisted in `localStorage` (`mg_tetris_das`, `mg_tetris_arr`)
- **Touch Swipes** — drag horizontally to move, drag down to soft drop, tap to rotate CW, quick swipe up to hard drop (in addition to on-screen buttons)
- **Scoring** — standard line-clear scoring (single/ double/ triple/ tetris) multiplied by level
- **Level Progression** — level up every 10 lines, each level increases fall speed
- **Hard & Soft Drop** — instant drop (with bonus points) and tunable soft drop
- **Line-Clear Particles & Screen Shake** — colored particle bursts and board shake on clears (particles reduced and shake disabled under `prefers-reduced-motion`; Tetris clears play the win SFX)
- **Pause Overlay** — visible PAUSED screen on the board
- **Persistent High Score** — saved to `localStorage` (`mg_tetris_high`; legacy `neon_tetris_high` migrated once)

## Controls

| Key | Action |
|---|---|
| **← →** or **A / D** | Move left / right (hold for DAS/ARR auto-shift) |
| **↑** or **W** | Rotate clockwise |
| **Z** | Rotate counter-clockwise |
| **X** | Rotate 180° |
| **↓** or **S** | Soft drop (fall faster) |
| **Space** | Hard drop (instant) |
| **C** | Hold / swap piece |
| **P** or **Esc** | Pause / resume |
| Touch buttons | ◀ ▶ move · ⟳ CW · ↺ CCW · ⇄ 180° · ⤓ soft drop · ⤓⤓ hard drop · ⏯ pause |
| Board swipe (touch) | Drag ←/→ move · drag ↓ soft drop · tap rotate CW · quick swipe ↑ hard drop |

## Scoring

| Action | Points |
|---|---|
| Single line | 100 × level |
| Double line | 300 × level |
| Triple line | 500 × level |
| Tetris (4 lines) | 800 × level |
| Hard drop | 2 × distance dropped |

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_tetris_high`, `mg_tetris_das`, `mg_tetris_arr`; legacy `neon_tetris_high` read once and migrated)

## File

```
games/tetris.html
```

## Possible Enhancements

- T-spin detection and bonus scoring
- Combo / back-to-back clear multipliers
- Configurable keybinds
- Custom board themes and tile palettes
