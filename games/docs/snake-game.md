# 🐍 Neon Snake Game

A single-file HTML/JS retro snake game with neon visuals, power-ups, progressive speed ramping, and persistent high scores.

## Features

- **Classic Snake Mechanics** — 20×20 grid with wall wrapping
- **7 Power-Up Types**
  - ⚡ **Speed** — Snake moves 40% faster (5s duration)
  - ❄ **Slow** — Snake moves 50% slower (5s duration)
  - 💎 **Grow** — Instantly grows by 3 segments (+15 pts)
  - ✂ **Shrink** — Cuts snake back to 3 segments
  - 🛡 **Shield** — Absorbs one self-collision (6s duration)
  - 👻 **Ghost** — Pass through your own body for 6s
  - 🧲 **Magnet** — Pulls the food one cell toward the head every 5 ticks for 6s
- **Speed Ramping** — Base speed increases by 8ms per level (level up every 50 points, minimum 50ms)
- **Visual Themes** — Neon / Matrix / Magma canvas palettes via the Theme button, persisted in `mg_snake_theme`
- **Neon Visuals** — Theme-colored head/body, glow effects, animated title
- **High Score** — Saved to `localStorage` (`mg_snake_high`; legacy `neon_snake_high` migrated once)
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper
- **Pause Support** — Press Space or Esc to pause/resume (single timer loop; auto-pauses on tab hide)

## Controls

| Key | Action |
|---|---|
| **↑ ↓ ← →** or **W A S D** | Steer the snake |
| **Space** or **Esc** | Pause / Resume |
| Touch d-pad | Steer the snake |
| 🎨 Theme button | Cycle Neon → Matrix → Magma |

## Power-Ups

Power-ups appear randomly on the field (2% chance per tick, only when none present). They are color-coded and glow with unique auras:

| Power-Up | Color | Badge | Effect |
|---|---|---|---|
| Speed | 🔴 Orange | `⚡ Speed` | Speeds up the snake |
| Slow | 🔵 Blue | `❄ Slow` | Slows down the snake |
| Grow | 🟣 Pink | `💎 Grow` | Adds 3 segments instantly |
| Shrink | 🟢 Green | `✂ Shrink` | Trims to 3 segments |
| Shield | 🟡 Yellow | `🛡 Shield` | Blocks one collision |
| Ghost | 🟣 Purple | `👻 Ghost` | Pass through own body |
| Magnet | 🌸 Pink | `🧲 Magnet` | Pulls food toward the head |

Active power-ups are shown as badges below the HUD with remaining time.

## Scoring

- **Food**: 10 points per apple
- **Power-ups**: 15 points for Grow pickup
- **Level up**: Every 50 points (increases speed)

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_snake_high`, `mg_snake_theme`; legacy `neon_snake_high` read once and migrated)

## File

```
games/snake.html
```

## Possible Enhancements

- Bomb / food-multiplier power-up
- More visual themes
- Obstacles / maze walls
- Multiplayer on same keyboard